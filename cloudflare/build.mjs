// Workers Builds runs this file from /cloudflare with SKIP_DEPENDENCY_INSTALL=true.
import { execFileSync } from 'node:child_process';
import { readFileSync as read, writeFileSync as write, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const run = (cmd,...args) => execFileSync(cmd,args,{stdio:'inherit'});
const snapshot = '8b3d3fb89800f6f7dd4e7199669ddd2e25df4458';
const missing = new Set();
for (const file of readdirSync('client/src',{recursive:true})) {
  if (!/\.[jt]sx?$/.test(file)) continue;
  for (const [,name] of read('client/src/'+file,'utf8').matchAll(/["']@assets\/([^"'/]+\.(?:webp|png|jpg))["']/g)) {
    if (!existsSync('attached_assets/'+name)) missing.add('attached_assets/'+name);
  }
}
if (missing.size) {
  run('git','fetch','--depth=1','https://github.com/acg-data/primelinetires.git',snapshot);
  run('git','restore','--source='+snapshot,'--worktree','--',...missing);
}
run('npm','ci','--no-audit','--no-fund');
run('npm','run','check');
run('npm','run','build');
const out = 'dist/cloudflare/';

for (const file of readdirSync(out).filter(f=>f.endsWith('.pdf'))) {
  const data = read(out+file);
  if (data.subarray(0,5).toString()==='%PDF-') continue;
  const hash = data.toString().match(/oid sha256:([a-f0-9]{64})/)?.[1];
  if (!hash) throw Error('Invalid PDF '+file);
  const rev = execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
  const response = await fetch('https://media.githubusercontent.com/media/acg-data/primelinetires/'+rev+'/client/public/'+file);
  const pdf = Buffer.from(await response.arrayBuffer());
  if (!response.ok || createHash('sha256').update(pdf).digest('hex')!==hash) throw Error('Invalid LFS download '+file);
  write(out+file,pdf);
}

const html = read(out+'index.html','utf8');
if(!html.includes('GTM-56V62L2C') || !html.includes('AW-17907119918') ||
   !html.includes('https://primelinetiresinc.com/') || /replit/i.test(html))
  throw Error('Check tracking tags or canonical origin');
const bundle = readdirSync(out+'assets').filter(f=>f.endsWith('.js')).map(f=>read(out+'assets/'+f,'utf8')).join('');
for(const required of ['/landing','/save30','/api/ad-quote','/api/landing-quote','tel:3233425080','connect.universalads.com','1020315840983599']){
  if(!bundle.includes(required)) throw Error('Missing campaign dependency '+required);
}
if(!existsSync(out+'prime-line-tires-quick.pdf')) throw Error('Missing brochure');
