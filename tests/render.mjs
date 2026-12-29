// Node 22+   Render the real Worker without a game server or Cloudflare credentials.
import worker from '../cloudflare/worker.js';
import { readFileSync } from 'node:fs';
import {cases} from '../cloudflare/device-cases.js';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
const env={ASSETS:{fetch:async()=>new Response(html,{headers:{'Content-Type':'text/html'}})}};
globalThis.caches={default:{match:async()=>null}};
const render=async path=>{
  const response=await worker.fetch(new Request('https://maxpayne2.net'+path),env,{});
  assert.equal(response.status,200,path);
  return response.text();
};
const xml=await render('/sitemap.xml');
const urls=[...xml.matchAll(/<loc>https:\/\/maxpayne2.net(.*?)<\/loc>/g)].map(m=>m[1]);
const pages={};
for(const url of [...urls,'/embed','/?lite=1']) pages[url]=await render(url);
for(const path of urls){
  const pg=pages[path];
  assert.equal((pg.match(/<h1[ >]/g)||[]).length,1,path);
  assert.ok(pg.includes('rel="canonical" href="https://maxpayne2.net'+path+'"'),path);
  assert.ok(!pg.includes('content="noindex'),path);
  for(const m of pg.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  for(const m of pg.matchAll(/<a [^>]*href="([/#][^"]*)"/g)){
    const u=new URL(m[1],'https://maxpayne2.net'+path);
    if(u.pathname==='/sitemap.xml') continue;
    assert.ok(pages[u.pathname],m[1]);
    if(u.hash)assert.ok(pages[u.pathname].includes('id="'+u.hash.slice(1)+'"'),m[1]);
  }
}
for (const [path,pg] of Object.entries(pages)){
  assert.doesNotMatch(pg,/bvtpk\.com|dd133\.com|data-zone=|maxpayne2\.cc/i);
  if(!['/','/embed','/?lite=1'].includes(path))assert.ok(!pg.includes('player-template'));
}
assert.equal((pages['/missions/'].match(/<h3>/g)||[]).length,24);
assert.ok(pages['/'].includes('name="monetag"'));
assert.ok(pages['/embed'].includes('content="noindex"'));
console.log(JSON.stringify({pages,cases}));
