const CACHE = 'ergcoach-v17-github-pages-1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));
  self.skipWaiting();
});

self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e)=>{
  const url = new URL(e.request.url);
  if(url.origin !== self.location.origin) return; // APIs/CDNs use the network directly.

  // Navigation is network-first so installed PWAs pick up a newly deployed ErgCoach
  // instead of remaining pinned to an old cached index.html.
  if(e.request.mode === 'navigate'){
    e.respondWith(fetch(e.request).then(res=>{
      const copy=res.clone(); caches.open(CACHE).then(c=>c.put('./index.html',copy)).catch(()=>{}); return res;
    }).catch(()=>caches.match('./index.html')));
    return;
  }

  e.respondWith(caches.match(e.request).then(cached=>cached || fetch(e.request).then(res=>{
    const copy=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{}); return res;
  })));
});
