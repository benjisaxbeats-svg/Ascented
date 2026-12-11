var C="ascent-v5",F=["/","/manifest.webmanifest","/icon-192.png","/icon-512.png","/apple-touch-icon.png"];
function clean(r){if(!r.redirected)return Promise.resolve(r);return r.blob().then(function(b){return new Response(b,{status:200,statusText:"OK",headers:r.headers})})}
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:"reload"})).then(clean).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){})}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var q=e.request;if(q.method!=="GET")return;
  var u=new URL(q.url);if(u.origin!==location.origin)return;
  if(q.mode==="navigate"){
    e.respondWith(fetch(q).then(clean).then(function(r){if(r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put("/",cp)})}return r}).catch(function(){return caches.match("/").then(function(h){return h||Response.error()})}));return}
  e.respondWith(fetch(q).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)})}return r}).catch(function(){return caches.match(q).then(function(h){return h||Response.error()})}))});
