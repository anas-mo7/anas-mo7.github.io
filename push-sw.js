self.addEventListener('push', (e) => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'ركن قطتي ملاك', {
    body: d.body || '', icon: 'favicon.svg', dir: 'rtl', lang: 'ar', vibrate: [120, 60, 120]
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then((list) => {
    const open = list.find((c) => 'focus' in c);
    return open ? open.focus() : clients.openWindow('/');
  }));
});
