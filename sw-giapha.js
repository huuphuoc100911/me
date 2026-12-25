// Chỉ dùng để hiện thông báo nhắc ngày kỵ của gia phả. Không lưu tạm trang, nên trang luôn là bản mới.
const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:8791' : 'https://giapha-api.personal.io.vn';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => e.waitUntil((async () => {
  let n = {};
  try { n = await (await fetch(API + '/api/nhac', { signal: AbortSignal.timeout(10000) })).json(); } catch {}
  await self.registration.showNotification(n.title || 'Sắp tới ngày kỵ', {
    body: n.body || 'Bấm để mở gia phả xem ngày', icon: '/icons/giapha/sen-192.png', tag: 'giapha-nhac',
  });
})()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const [c] = await self.clients.matchAll({ type: 'window' });
    return c ? c.focus() : self.clients.openWindow('/');
  })());
});
