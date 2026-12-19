// اختبار رابط الإعلان /quran: كل جهاز يُحوَّل إلى المكان الصحيح.
// يعمل بـ: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { APPS, detectPlatform, pickTarget } = require('../assets/links.js');

const UA = {
  android: 'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  ipadOld: 'Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1',
  ipadNew: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
};

test('نوع الجهاز', () => {
  assert.equal(detectPlatform(UA.android, 5), 'android');
  assert.equal(detectPlatform(UA.iphone, 5), 'ios');
  assert.equal(detectPlatform(UA.ipadOld, 5), 'ios');
  assert.equal(detectPlatform(UA.ipadNew, 5), 'ios'); // الآيباد الحديث يعرّف نفسه ماك
  assert.equal(detectPlatform(UA.ipadNew, 0), 'web'); // الماك الحقيقي بلا لمس
  assert.equal(detectPlatform(UA.windows, 0), 'web');
  assert.equal(detectPlatform('', 0), 'web');
});

test('قبل النشر: كل الأجهزة إلى النسخة في المتصفح', () => {
  const app = { web: 'https://quran-alsalaf.github.io/', android: '', ios: '' };
  for (const p of ['android', 'ios', 'web']) assert.equal(pickTarget(app, p), app.web);
});

test('بعد النشر: كل جهاز إلى متجره، والكمبيوتر إلى المتصفح', () => {
  const app = { web: 'https://w.example/', android: 'https://play.example/', ios: 'https://apple.example/' };
  assert.equal(pickTarget(app, 'android'), app.android);
  assert.equal(pickTarget(app, 'ios'), app.ios);
  assert.equal(pickTarget(app, 'web'), app.web);
});

test('منشور في متجر واحد فقط: الآخر إلى المتصفح', () => {
  const app = { web: 'https://w.example/', android: 'https://play.example/', ios: '' };
  assert.equal(pickTarget(app, 'ios'), app.web);
});

test('«قرآن السلف» موجود ورابطه في المتصفح صحيح', () => {
  assert.equal(APPS['quran-alsalaf'].web, 'https://quran-alsalaf.github.io/');
});
