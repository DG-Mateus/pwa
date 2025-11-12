self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('fila-cache').then(cache =>
      cache.addAll(['/', '/styles/style.css', '/scripts/app.js'])
    )
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

self.addEventListener('push', e => {
  const data = e.data.json();
  self.registration.showNotification(data.title, { body: data.message });
});
