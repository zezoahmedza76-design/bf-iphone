/* بيستقبل الإشعارات حتى والأبلكيشن مقفول، وبيفتح الأبلكيشن لما الموظف يدوس على الإشعار. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { p = { notification: { body: e.data ? e.data.text() : '' } }; }
  const n = p.notification || {}, d = p.data || {};
  const title = n.title || d.title || 'Breadfast';
  const body = n.body || d.body || '';
  // الآيفون لازم يعرض إشعار مع كل رسالة، وإلا بيوقّف الإشعارات، فبنعرض دايمًا
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: 'bf-' + Date.now(),
    data: { url: self.registration.scope }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ bf: 'reload' }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
