importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyDghcq2K4-1w2NEcZZfvQ3avBNqv2LCIBI",
  authDomain: "prestige-customer-6eca4.firebaseapp.com",
  projectId: "prestige-customer-6eca4",
  storageBucket: "prestige-customer-6eca4.firebasestorage.app",
  messagingSenderId: "358158137765",
  appId: "1:358158137765:web:22cb4c29920fadd8c7d04c"
});
var messaging = firebase.messaging();
messaging.onBackgroundMessage(function (payload) {
  var n = payload.notification || {};
  var d = payload.data || {};
  self.registration.showNotification(n.title || d.title || 'برستيج', {
    body: n.body || d.body || '', icon: '/icon-192.png', badge: '/icon-192.png',
    dir: 'rtl', lang: 'ar', data: { job: d.job || '', branch: d.branch || '' }
  });
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var job = (event.notification.data && event.notification.data.job) || '';
  var branch = (event.notification.data && event.notification.data.branch) || '';
  var url = '/?open=rate' + (job ? '&job=' + encodeURIComponent(job) : '') + (branch ? '&branch=' + encodeURIComponent(branch) : '');
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(self.location.origin) === 0) { list[i].focus(); if (list[i].navigate) list[i].navigate(url); return; }
    }
    return self.clients.openWindow(url);
  }));
});
