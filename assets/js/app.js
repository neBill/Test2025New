if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(
    () => console.log('service worker registered'),
    (err) => console.log('service worker not registered', err),
  );
}
