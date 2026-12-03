/* ============================================================
   الإعدادات: ده الملف الوحيد اللي بتعدّله.
   كل القيم دي "عامة" ومعمولة إنها تبقى جوه صفحات الويب،
   مش زي مفتاح السيرفر (FCM_SA) اللي في Script Properties، ده عمره ما يتحط هنا.
   ============================================================ */
window.BF_CONFIG = {
  // لينك الأبلكيشن (نفس اللينك اللي في تطبيق الأندرويد)
  page: 'https://script.google.com/macros/s/AKfycbzlAEuRmGrMdhj1PxHzBRPqGodIU_8kxiu0Xt-vAe0fhfJtYqjGqYbj91qRTalDFTi3ow/exec?me=login',

  // من Firebase: Project settings ← General ← Your apps ← (تطبيق الويب </>) ← SDK setup and configuration ← Config
  firebase: {
    apiKey: 'AIzaSyBAqyCrIwk_KOD_gEKTYx16O4GEB9n7qpI',
    authDomain: 'al-manial-fp-complain.firebaseapp.com',
    projectId: 'al-manial-fp-complain',
    storageBucket: 'al-manial-fp-complain.firebasestorage.app',
    messagingSenderId: '690460213531',
    appId: '1:690460213531:web:5bc7f96f0e53c51dfa53be'
  },

  // من Firebase: Project settings ← Cloud Messaging ← Web Push certificates ← Key pair
  vapidKey: 'BLlm4esoV-oQFnQxLJfYUXHsWD_Ne0PsYcNKomND5bhGPj1EZa-wuEA61Ts_I-7Muy0QTv212v7kokApOwHtHBo'
};
