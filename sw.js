/* Thuis app shell: lets the installed app open without internet (Home itself comes from GitHub, with the last copy kept on the device). */
var C="thuis-shell-v5",SHELL=["./","./index.html","./manifest.webmanifest","./icon.png","./home-192.png","./home-512.png","./home-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp);});}return r;})
    .catch(function(){return caches.match(q,{ignoreSearch:true}).then(function(r){return r||caches.match("./index.html");});}));});
