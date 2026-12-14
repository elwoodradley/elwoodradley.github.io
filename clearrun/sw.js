// Clear Run has been retired. This worker replaces the old one, deletes its
// cache and unregisters itself, so nobody keeps a saved copy of the app.
// Safe to delete this file (and the folder) after a few months.

self.addEventListener("install", function () { self.skipWaiting(); });

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
  );
});
