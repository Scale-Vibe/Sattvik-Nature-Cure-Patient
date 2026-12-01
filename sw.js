importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyApGIRiL5B-xzSlUyrmtdQK5cFC1pNrbug",authDomain:"sattvic-fcm.firebaseapp.com",projectId:"sattvic-fcm",messagingSenderId:"645560806855",appId:"1:645560806855:web:327f946f7a212ad76cfde2"});
const m=firebase.messaging();
m.onBackgroundMessage(function(p){var d=p.data||{};self.registration.showNotification(d.title||'Sattvic Nature Cure',{body:d.body||'',icon:'sattvicpatient.png',badge:'sattvicpatient.png'})});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(l){return l.length?l[0].focus():clients.openWindow('./')}))});
self.addEventListener('install',function(){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(clients.claim())});
