/* Sattvic Nature Cure - Admin service worker.
   Native Web Push handler (same recipe as the working TTC app): the backend sends DATA-ONLY messages,
   this worker draws exactly one notification. Firebase keys live in the page, not here. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(clients.claim()); });

self.addEventListener('push', function (event) {
  var d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) {}
  var p = d.data || d.notification || d;
  event.waitUntil(self.registration.showNotification(p.title || 'Sattvic Nature Cure', {
    body: p.body || '',
    icon: 'sattvicadmin.png',
    badge: 'sattvicadmin.png',
    tag: p.tag || ('snc-' + Date.now()),
    renotify: true,
    data: { page: p.page || '' }
  }));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var page = (event.notification.data && event.notification.data.page) || '';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) {
          if (page) list[i].postMessage({ type: 'snc-open', page: page });
          return list[i].focus();
        }
      }
      return clients.openWindow(self.registration.scope + (page ? '?open=' + encodeURIComponent(page) : ''));
    })
  );
});
