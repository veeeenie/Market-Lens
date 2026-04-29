const CACHE_NAME = 'mv-v2';
const ASSETS = ['/', '/index.html', '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;500;600&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(c => {
  if (c) return c;
  return fetch(e.request).then(r => { if (r.status === 200 && e.request.method === 'GET') { const cl = r.clone(); caches.open(CACHE_NAME).then(ca => ca.put(e.request, cl)); } return r; }).catch(() => { if (e.request.destination === 'document') return caches.match('/index.html'); });
})));
