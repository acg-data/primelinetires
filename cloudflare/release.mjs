// One-time version build for the live 2f180491 site. Never switches traffic.
// Run in an authenticated Workers Build from /cloudflare, after the normal build.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const {CLOUDFLARE_ACCOUNT_ID:account,CLOUDFLARE_API_TOKEN:token}=process.env;
assert(account && token,'Workers build credentials required');
const api=async route=>{
  const r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+account+'/workers/'+route,
    {headers:{Authorization:'Bearer '+token},redirect:'error'});
  if(!r.ok) throw Error('Worker version lookup failed '+r.status+' '+route.split('/')[0]);
  return (await r.json()).result;
};
const history=await api('scripts/primelinetires/deployments');
const active=history.deployments[0].versions;
assert(active.length===1 && active[0].percentage===100 && active[0].version_id.startsWith('2f180491-'),'Review changed deployment');
const original=await api('workers/primelinetires/versions/'+active[0].version_id+'?include=modules');
const bindings=original.bindings || Object.entries(original.env).map(([name,value])=>({name,...value}));
const db=bindings.find(b=>b.type==='d1' && b.name==='DB');
const rate=bindings.find(b=>b.type==='ratelimit' && b.name==='FORMS');
assert(db?.id && rate?.simple?.limit && rate.namespace_id,'Missing production bindings');
const entry=original.modules.find(m=>m.name===original.main_module);
const source=Buffer.from(entry.content_base64,'base64').toString();
assert(source.includes('env.DB.prepare') && source.includes('env.EMAIL.send') && source.includes('env.FORMS.limit'));
const begin=source.indexOf('async function notify('), end=source.indexOf('async function submit(',begin);
assert(begin>0 && end>begin);
async function notify(env, config, id, form, details) {
  const to=['justin@aryocg.com','sales@primelinetiresinc.com','jeissler7@gmail.com'];
  if(form==='landing-quote') to.push('vivian@aryocg.com','sdas@aryocg.com');
  const body=JSON.stringify({
    from:'Prime Line Tires <primelinetires@automator.aryocg.com>',to,
    ...(details.email ? {reply_to:details.email}:{}),
    subject:'Prime Line Tires | '+form.replace('-',' '),
    text:Object.entries(details).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n')+'\n\nReference '+id
  });
  let status='failed';
  for(let attempt=0;attempt<3;attempt++){
    try {
      const res=await fetch('https://api.resend.com/emails',{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(6000),
        headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'lead/'+id},body
      });
      if(res.ok && (await res.json()).id){status='accepted';break}
      if(res.status<500 && res.status!==429) break;
    }catch{}
    if(attempt<2) await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));
  }
  if(status==='failed') console.error('Form notification failed',id);
  await env.DB.prepare('UPDATE submissions SET notification = ? WHERE id = ?').bind(status,id).run();
}
const updated=(source.slice(0,begin)+notify.toString()+'\n'+source.slice(end))
  .replace('if (env.NOTIFICATION_CONFIG)', 'if (env.RESEND_API_KEY)')
  .replace('notify(env, env.NOTIFICATION_CONFIG,','notify(env, null,');
assert(!updated.includes('env.NOTIFICATION_CONFIG') && updated.includes('if (env.RESEND_API_KEY)'));
fs.writeFileSync('release-worker.mjs',updated);
execFileSync(process.execPath,['--check','release-worker.mjs']);
const root='release-site';
fs.mkdirSync(root,{recursive:true});
const origin='https://primelinetires.justin-b75.workers.dev';
async function copy(p,target=p,optional=false){
  assert(/^\/[\w./-]*$/.test(p) && !p.includes('..') && !p.startsWith('//'));
  let res=await fetch(origin+p,{redirect:'manual'});
  if(p==='/prime-line-tires-catalog.html' && res.status===307){
    const target=new URL(res.headers.get('location'),origin);
    assert(target.href===origin+'/prime-line-tires-catalog');
    res=await fetch(target,{redirect:'error'});
  }
  if(optional && res.status===404) return;
  assert(res.ok,'Could not fetch '+p+' '+res.status);
  const file=Buffer.from(await res.arrayBuffer());
  assert(file.length && (p==='/' || p.endsWith('.html') || !res.headers.get('content-type')?.includes('text/html')),'Unexpected type '+p);
  fs.mkdirSync(path.dirname(root+target),{recursive:true});
  fs.writeFileSync(root+target,file);
  return file.toString();
}
const html=await copy('/','/index.html');
assert(html.includes('/assets/index-CJOSknLB.js') && html.includes('/assets/index-BUlKcfN8.css'));
const js=await copy('/assets/index-CJOSknLB.js'), css=await copy('/assets/index-BUlKcfN8.css');
const files=[...new Set((html+js+css).match(/\/[\w.%+&/-]+\.(?:webp|svg|jpe?g|png|gif|ico|pdf|woff2|css|js)\b/g).filter(x=>!x.startsWith('//')))];
assert(files.length>=76);
for(let i=0;i<files.length;i+=5) await Promise.all(files.slice(i,i+5).map(p=>copy(p)));
for(const name of fs.readdirSync('../client/public',{recursive:true})) {
  const p='/'+name.replaceAll('\\','/');
  if(fs.statSync('../client/public'+p).isFile() && !files.includes(p) && !p.endsWith('.pdf')) await copy(p,p,true);
}
await copy('/brochure','/files/quick-brochure.pdf');
const cfg={name:'primelinetires',main:'release-worker.mjs',no_bundle:true,
  compatibility_date:original.compatibility_date,
  compatibility_flags:original.compatibility_flags||[],
  assets:{directory:'release-site',binding:'ASSETS',...original.assets.config},
  d1_databases:[{binding:'DB',database_name:'primelinetires-leads',database_id:db.id}],
  ratelimits:[{name:'FORMS',namespace_id:String(rate.namespace_id),simple:rate.simple}]
};
delete cfg.assets.base_path;
fs.writeFileSync('wrangler.json',JSON.stringify(cfg,null,2));
console.log('Preserved production routes, assets, D1 and rate limits. Resend runtime secret required.');
