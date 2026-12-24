// Offline cache for the app shell. Bump VERSION on every release. Books and progress live in localStorage + the cloud, never here.
const VERSION = 'hamish-v48';
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'i18n.js', 'i18n-books.js', 'covers.js', 'config.js', 'vendor/supabase.js', 'vendor/jszip.min.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/app-midad.png', 'icons/app-miqat.png', 'icons/app-dayn.png', 'icons/app-hob.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
// Web Push from the shared server (same as the other apps)
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'هامش', { body: d.body || '', tag: d.tag || undefined, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { open: d.open || './' }, dir: 'auto' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.open) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(x => x.url.startsWith(self.registration.scope)); return c ? c.focus() : self.clients.openWindow(url); }));
});

// Daily reminder (installed app, browsers with Periodic Background Sync). The app writes its state to the 'hamish-state' cache.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'hamish-daily') return;
  e.waitUntil((async () => {
    const c = await caches.open('hamish-state'); const r = await c.match('state'); if (!r) return;
    const st = await r.json(); if (!st.t) return;
    const now = new Date(); const day = now.toISOString().slice(0, 10);
    const [h, m] = st.t.split(':').map(Number); if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
    if (st.read === day || st.last === day) return;
    st.last = day; await c.put('state', new Response(JSON.stringify(st)));
    await self.registration.showNotification('هامش', { body: '4 دقائق من كتابك اليوم تكفي', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'daily', dir: 'rtl', data: { open: './' } });
  })());
});
