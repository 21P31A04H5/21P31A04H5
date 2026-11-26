const CACHE = 'rankmaster-static-v2';
const FILES = ['./', './index.html', './loader.js', './app.js.gz', './styles.css.gz', './syllabus.json.gz', './manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(cache => cache.put(req, copy)); return res;
  }).catch(() => caches.match('./index.html'))));
});