// Render mocks/*.html to PNG at 2x with the preinstalled Playwright.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const dir = path.join(__dirname, '..', 'mocks'), out = path.join(__dirname, '..', 'screens', 'mock-raw');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
    const dash = f === 'dashboard.html';
    const p = await b.newPage({ viewport: dash ? { width: 1280, height: 800 } : { width: 393, height: 852 }, deviceScaleFactor: 2 });
    await p.goto('file://' + path.join(dir, f)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, f.replace('.html', '.png')) }); await p.close();
  }
  await b.close();
})();
