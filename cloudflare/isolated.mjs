// Exercise the real bundled app and Worker with isolated SQLite and mock email.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { tsImport } from 'tsx/esm/api';
import assert from 'node:assert/strict';
const { default: worker } = await tsImport('./worker.ts',import.meta.url);
const db = new DatabaseSync(':memory:');
db.exec(readFileSync('cloudflare/migrations/0001_forms.sql','utf8'));
const sent = [];
const pending = [];
const root = resolve('dist/cloudflare');
const env = {
 DB:{prepare: sql => ({bind: (...args) => ({run:()=>db.prepare(sql).run(...args)})})},
 FORMS:{limit:()=>({success:true})},
 RESEND_API_KEY:'test-only',
 ASSETS:{fetch:async req=>{
   const url=new URL(req.url);
   const p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
   if(!p.startsWith(root+sep)||!existsSync(p)||!statSync(p).isFile()) return new Response(null,{status:404});
   const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf'};
   return new Response(readFileSync(p),{headers:{'Content-Type':mime[extname(p)]||'application/octet-stream'}});
 }}
};
globalThis.fetch=async(url,init)=>{
 assert.equal(url,'https://api.resend.com/emails');
 assert.equal(init.headers.Authorization,'Bearer test-only');
 sent.push(JSON.parse(init.body));
 return Response.json({id:'mock'});
};
export async function dispatch(url,options={}) {
 const req = new Request(url, options);
 if(req.method==='GET'&&!new URL(url).pathname.startsWith('/api/')){
   const asset=await env.ASSETS.fetch(req);
   if(asset.ok)return asset;
 }
 return worker.fetch(req,env,{waitUntil:p=>pending.push(p)});
}
export async function intercept(route){
 const req=route.request(), data=req.postDataBuffer();
 const headers={...req.headers()};
 if(data)headers['content-length']=String(data.length);
 const res=await dispatch(req.url(),{method:req.method(),headers,body:data});
 await route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:Buffer.from(await res.arrayBuffer())});
}
export async function verify(){
 await Promise.all(pending);
 const rows=db.prepare('SELECT * FROM submissions').all();
 assert.equal(rows.length,7);
 assert.equal(sent.length,7);
 assert.equal(rows.filter(r=>r.qualified).length,1);
 assert.equal(sent.filter(m=>m.to.length===5).length,4);
 for(const row of rows){
   assert.equal(row.notification,'accepted');
   if(row.form==='ad-quote')assert.equal(JSON.parse(row.attribution).gclid,'sample');
   if(row.form==='landing-quote')assert.equal(JSON.parse(row.attribution).fbclid,'synthetic-id');
 }
 console.log('SQLite verified: 7 submissions, 1 qualified, 7 mocked notifications');
}
