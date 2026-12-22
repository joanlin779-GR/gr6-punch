// GR6 打卡 App：收手机通知（老板 2026-12-22）。只管通知，不存网页，所以不会让画面变旧。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch (x){}
  // iPhone 规定每次收到都一定要显示，不然会取消登记
  e.waitUntil(self.registration.showNotification(m.title || 'GR6 Punch Card', {body: m.body || '', icon: 'icon-512.png', badge: 'icon-180.png', data: {go: m.go || ''}}));
});
// 按了通知 → 打开 App 去那一页
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || '';
  e.waitUntil((async () => {
    const list = (await self.clients.matchAll({type: 'window', includeUncontrolled: true})).filter(c => !c.url.includes('/payroll/'));
    if (list.length){ list[0].postMessage({go}); return list[0].focus(); }
    return self.clients.openWindow('./' + (go ? '?go=' + go : ''));
  })());
});
