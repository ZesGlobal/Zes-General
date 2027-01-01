const { chromium } = require('playwright'), path = require('path');
const nama = process.argv[2] || 'sampel', keluar = { sampel: 'Misi-30-Hari-Ramadan-sampel-7-hari.pdf', checklist: 'Checklist-Ramadan-30-hari.pdf' }[nama];
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, nama + '.html')); await p.evaluate(() => document.fonts.ready);
  // amaran jika kandungan terkeluar dari halaman
  console.log(await p.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((s, i) => {
    const r = s.getBoundingClientRect(), lim = r.bottom - 12 * 96 / 25.4, out = [];
    s.querySelectorAll(':scope > :not(.penuh):not(footer):not(.kulitb):not(.sijilb), .isi > *').forEach(e => { const q = e.getBoundingClientRect(); if (q.bottom > lim + 1 || q.right > r.right + 1) out.push(`ms ${i + 1}: ${e.className || e.tagName} terkeluar`); });
    const t = s.querySelector('.isi'); if (t && t.scrollHeight > t.clientHeight + 1) out.push(`ms ${i + 1}: teka-teki melebihi ruang ${t.scrollHeight}/${t.clientHeight}`);
    return out; })));
  await p.pdf({ path: path.join(__dirname, keluar), preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
