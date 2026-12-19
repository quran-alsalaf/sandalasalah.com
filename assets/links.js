/*
 * روابط تطبيقات «سند الأصالة» — المكان الوحيد الذي تُكتب فيه.
 * تستعملها صفحة التطبيق (أزرار المتاجر) ورابط الإعلان /quran (التحويل بحسب الجهاز).
 * بعد نشر التطبيق في متجر: اكتب رابطه بين علامتي التنصيص، ولا شيء غير ذلك.
 */
(function (root) {
  var APPS = {
    'quran-alsalaf': {
      name: 'قرآن السلف',
      web: 'https://quran-alsalaf.github.io/',
      android: '', // رابط جوجل بلاي بعد النشر: https://play.google.com/store/apps/details?id=com.quranalsalaf.app
      ios: '' // رابط آب ستور بعد النشر: https://apps.apple.com/app/id...
    }
  };

  // نوع الجهاز من بيانات المتصفح. الآيباد الحديث يعرّف نفسه «Macintosh»، ويُعرف بأنه يقبل اللمس.
  function detectPlatform(userAgent, maxTouchPoints) {
    var ua = String(userAgent || '');
    if (/android/i.test(ua)) return 'android';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
    if (/Macintosh/i.test(ua) && Number(maxTouchPoints) > 1) return 'ios';
    return 'web';
  }

  // الرابط الذي يُحوَّل إليه: متجر الجهاز إن كان التطبيق منشورًا فيه، وإلا النسخة في المتصفح.
  function pickTarget(app, platform) {
    if (!app) return '';
    return (platform !== 'web' && app[platform]) || app.web;
  }

  var api = { APPS: APPS, detectPlatform: detectPlatform, pickTarget: pickTarget };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SanadLinks = api;
})(typeof window !== 'undefined' ? window : this);
