// Renders logo.svg to logo-800.png (YouTube profile picture). Original artwork, no external assets except IBM Plex Sans Arabic (OFL).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const font = path.resolve(__dirname, '../../www/fonts/ibm-plex-sans-arabic-latin-700-normal.woff2');
  const svg = fs.readFileSync(path.join(__dirname, 'logo.svg'), 'utf8');
  const html = `<style>@font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;src:url(file://${font})}body{margin:0}</style>${svg}`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(__dirname, 'logo-800.png') });
  // circle preview, as YouTube shows it
  await p.setContent(html.replace('<svg', '<svg style="border-radius:50%"').replace('body{margin:0}', 'body{margin:0;background:#fff}'));
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(__dirname, 'logo-preview-circle.png'), omitBackground: false });
  await b.close();
})();
