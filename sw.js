const CACHE_NAME = 'offline-cache-v1';

const urlsToCache = [
  '/',
  '/index.html',
  '/assets/js/app.js',
  '/assets/images/logo-192x192.png',
  '/assets/images/logo-512x512.png',
  '/assets/images/maskable_icon.png',
  '/favicon.png',
  '/sw.js',
  '/assets/css/main.css',
  '/assets/css/theme.css',
];

// Установка: кэшируем основные файлы
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)));
});

// Активация: очистка старых кэшей
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)));
    }),
  );
});

// Обработка запросов: сначала сеть, затем кэш
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
        return response;
      })
      .catch(() => caches.match(event.request)),
  );
});
