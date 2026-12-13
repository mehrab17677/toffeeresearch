// Convert exported PNGs to WebP without cropping or editing (TV home is only downscaled to 1920 wide).
// Usage: node convert.cjs <sharp module dir>
const sharp = require(process.argv[2] || 'sharp'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'screens');
(async () => {
  for (const sub of ['raw', 'mock-raw']) for (const f of fs.readdirSync(path.join(root, sub)).filter(f => f.endsWith('.png'))) {
    if (f === 'tv-global.png') continue; // exported empty
    let img = sharp(path.join(root, sub, f)); const m = await img.metadata();
    if (m.width > 1920) img = img.resize(1920);
    await img.webp({ quality: 90, effort: 5, smartSubsample: true }).toFile(path.join(root, f.replace('.png', '.webp')));
  }
})();
