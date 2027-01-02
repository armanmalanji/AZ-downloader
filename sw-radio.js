const CACHE = 'radio-az-v1';
const FILES = [
  'radio.html',
  'manifest-radio.json',
  'icon-radio.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Streaming radio & widget jangan di-cache, selalu ambil dari internet
  if (e.request.url.includes('radioonline.id') || e.request.destination === 'audio') {
    return;
  }
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request).then(r => r || caches.match('radio.html')))
  );
});