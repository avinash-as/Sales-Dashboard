/* Minimal service worker to prevent "Failed to fetch" errors.
   This project does not use service workers, but serving a valid
   sw.js file prevents the browser from throwing network errors
   when it checks for service worker updates. */
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});