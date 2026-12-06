// Renders banner-2560x1440.jpg (YouTube banner). Original artwork. Safe area for all devices: center 1546x423.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const f = n => 'data:font/woff2;base64,' + fs.readFileSync(path.resolve(__dirname, '../../www/fonts/' + n)).toString('base64');
  const logo = fs.readFileSync(path.join(__dirname, 'logo.svg'), 'utf8').replace('width="800" height="800"', 'width="330" height="330" style="border-radius:50%"');
  const stars = Array.from({length: 70}, (_, i) => { const x = (i * 397) % 2560, y = (i * 211) % 1440, r = 1.5 + (i % 4);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6c453" opacity="${0.25 + (i % 5) * 0.12}"/>`; }).join('');
  const html = `<style>
  @font-face{font-family:P;font-weight:700;src:url(${f('ibm-plex-sans-arabic-latin-700-normal.woff2')})}
  @font-face{font-family:P;font-weight:400;src:url(${f('ibm-plex-sans-arabic-latin-400-normal.woff2')})}
  @font-face{font-family:P;font-weight:400;src:url(${f('ibm-plex-sans-arabic-arabic-400-normal.woff2')});unicode-range:U+0600-06FF,U+FE70-FEFF}
  @font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;src:url(${f('ibm-plex-sans-arabic-latin-700-normal.woff2')})}
  body{margin:0;width:2560px;height:1440px;background:radial-gradient(ellipse at 50% 45%,#1f4a86,#0b1e3a 70%);font-family:P,'IBM Plex Sans Arabic';position:relative;overflow:hidden}
  svg.s{position:absolute;inset:0}
  .safe{position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;gap:60px;justify-content:center}
  h1{margin:0;color:#f6c453;font-size:118px;line-height:1;letter-spacing:1px}
  .t{color:#fff;font-size:46px;margin-top:22px}
  .ar{color:#fff;opacity:.85;font-size:44px;margin-top:14px;direction:rtl;text-align:left}
  .pill{display:inline-block;margin-top:24px;background:#f6c453;color:#0b1e3a;font-weight:700;font-size:34px;padding:10px 28px;border-radius:40px}
  </style><svg class="s" width="2560" height="1440">${stars}</svg>
  <div class="safe">${logo}<div>
   <h1>Quran Tales &amp; Quiz</h1>
   <div class="t">Prophet stories from the Quran + a quiz</div>
   <div class="ar">قصص الأنبياء من القرآن + اختبار</div>
   <div class="pill">New story every week</div></div></div>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2560, height: 1440 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(__dirname, 'banner-2560x1440.jpg'), type: 'jpeg', quality: 90 });
  await b.close();
})();
