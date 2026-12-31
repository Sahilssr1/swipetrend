// PNG, PDF and site icons from the SVGs beside this file. Needs Playwright: node studio/logo/export.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const H = __dirname + '/', APP = path.join(H, '../../src/app/');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const read = n => fs.readFileSync(H + `swipetrend-${n}.svg`, 'utf8');
  const png = async (svg, w, h, out, bg) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>*{margin:0}body{background:${bg || 'transparent'};width:${w}px;height:${h}px;display:grid;place-items:center}svg{display:block;width:${bg ? '72%' : '100%'};height:auto;max-height:${bg ? '60%' : '100%'}}</style>${svg}`); await p.screenshot({ path: out, omitBackground: !bg }); };
  const size = s => { const [, , w, h] = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); return [w, h]; };
  for (const n of ['horizontal', 'horizontal-on-black', 'horizontal-white', 'stacked', 'stacked-on-black', 'stacked-white', 'symbol']) { const s = read(n), [w, h] = size(s), W = n.startsWith('h') ? 2400 : 1600; await png(s, W, Math.ceil(W * h / w), H + `swipetrend-${n}.png`); }
  for (const n of ['horizontal', 'horizontal-white', 'horizontal-black', 'stacked', 'stacked-white', 'symbol']) { const s = read(n), [w, h] = size(s), W = 400, HH = W * h / w; await p.setContent(`<style>@page{size:${W}mm ${HH}mm;margin:0}*{margin:0}svg{display:block;width:${W}mm;height:${HH - 0.2}mm}</style>${s}`); await p.pdf({ path: H + `swipetrend-${n}.pdf`, width: W + 'mm', height: HH + 'mm', printBackground: true }); }
  await png(read('symbol-white').replace('0 0 256 256', '20 40 216 176'), 1080, 1080, H + 'swipetrend-profile-picture.png', '#b3142b');
  await png(read('app-icon'), 512, 512, APP + 'icon.png'); await png(read('app-icon'), 180, 180, APP + 'apple-icon.png'); await b.close();
})();
