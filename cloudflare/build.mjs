// Cloudflare Pages: node cloudflare/build.mjs, output dist/public, SKIP_DEPENDENCY_INSTALL=true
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
// Keep lockfile integrity checks while avoiding Replit's private registry.
const lock = read('package-lock.json','utf8');
try {
  write('package-lock.json',lock.replaceAll('http://package-firewall.replit.internal/npm/','https://registry.npmjs.org/'));
  run('npm','ci','--no-audit','--no-fund');
} finally { write('package-lock.json',lock); }
run('node','node_modules/vite/bin/vite.js','build');
const out = 'dist/public/';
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
// Change web URLs only. Keep the company's email domain.
for (const file of readdirSync(out,{recursive:true}).filter(f=>/\.(html|js|xml|txt)$/.test(f))) {
  const source = read(out+file,'utf8');
  write(out+file,source.replaceAll('https://primelinetiresinc.com','https://primelinetires.com'));
}
write(out+'_headers','/*\n  X-Robots-Tag: noindex, nofollow\n');
write('cloudflare/wrangler.json', JSON.stringify({
  name:'primelinetires',main:'worker.js',compatibility_date:'2026-01-01',
  preview_urls:true,
  assets:{directory:'../dist/public',binding:'ASSETS',not_found_handling:'single-page-application',run_worker_first:true}
},null,2));

if (execFileSync('git',['log','-1','--format=%s'],{encoding:'utf8'}).trim()==='Stage Prime Line Resend version') {
 process.chdir('cloudflare');
 await import('./release.mjs');
}
