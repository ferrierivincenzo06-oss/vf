/* VF: tiene in memoria i file dell'app per aprirla veloce. I dati arrivano sempre da Supabase. */
const C = 'vf-v123';
const FILES = ['./', 'index.html', 'config.js', 'supabase.js', 'vf-backend.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // prima la rete (così vedi sempre l'ultima versione), se manca la rete uso la copia salvata
  e.respondWith(fetch(e.request.url, {cache:'no-store'}).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
