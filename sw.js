// Retires the old Cash Pot service worker so returning visitors get the new page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Caches are shared by every site on this github.io origin, so only remove ones this app created
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => /cash|pot/i.test(k)).map(k => caches.delete(k)));
  await self.registration.unregister();
  (await self.clients.matchAll({ type: 'window' })).forEach(c => c.navigate(c.url));
})()));
