'use strict';
// Dedicated, scoped cache. Other Pages projects share this origin; never touch their caches.
const VERSION='4.1', PREFIX='ivan171-pokeduelo-app-', CACHE=PREFIX+VERSION;
const scope=new URL(self.registration.scope), index=new URL('index.html',scope).href;
const staticFiles=['manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'].map(f=>new URL(f,scope).href);
async function validHTML(response,version=null){
 if(!response||!response.ok||!response.headers.get('content-type')?.includes('text/html'))return false;
 const html=await response.clone().text();
 return html.includes('<meta name="pokeduelo-app" content="')&&(!version||html.includes('<meta name="pokeduelo-app" content="'+version+'">'))&&html.includes('id="engine-source"');
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(index,{cache:'reload'});if(!await validHTML(response,VERSION))throw Error('Release not ready');
 const cache=await caches.open(CACHE);await cache.put(index,response);
 try{await cache.addAll(staticFiles.map(url=>new Request(url,{cache:'reload'})))}catch(error){await caches.delete(CACHE);throw error}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
async function documentResponse(request){
 const cache=await caches.open(CACHE);
 try{const response=await fetch(request,{cache:'no-cache'});if(await validHTML(response)){
   // Standalone HTML contains every dependency; update fallback to the most recently verified release.
   try{await cache.put(index,response.clone())}catch{}
   return response;
 } const fallback=await cache.match(index);return fallback||response;
 }catch(error){const fallback=await cache.match(index);if(fallback)return fallback;throw error}
}
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);
 if(request.method!=='GET'||u.origin!==scope.origin)return;
 if(request.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(index).pathname)){event.respondWith(documentResponse(request));return}
 if(staticFiles.includes(u.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(u.href);if(hit)return hit;const response=await fetch(request);if(response.ok)try{await cache.put(u.href,response.clone())}catch{}return response})())}
});
