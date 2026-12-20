// Mengunduh font Google ke folder www/fonts agar tampilan sama persis saat offline.
// Dijalankan di GitHub Actions (butuh internet). Jika gagal, aplikasi tetap memakai link online.
import fs from 'node:fs';

const file = 'www/index.html';
let html = fs.readFileSync(file, 'utf8');
const m = html.match(/<link[^>]+href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/);
if (!m) { console.log('Tidak ada link Google Fonts, dilewati.'); process.exit(0); }

const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
const res = await fetch(m[1].replace(/&amp;/g, '&'), { headers: { 'User-Agent': UA } });
if (!res.ok) throw new Error('CSS font gagal diunduh: ' + res.status);
let css = await res.text();

fs.mkdirSync('www/fonts', { recursive: true });
const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(x => x[1]))];
for (const [i, u] of urls.entries()) {
  const r = await fetch(u);
  if (!r.ok) throw new Error('Font gagal diunduh: ' + u);
  const name = `f${i}.woff2`;
  fs.writeFileSync('www/fonts/' + name, Buffer.from(await r.arrayBuffer()));
  css = css.split(u).join(name);
}
fs.writeFileSync('www/fonts/fonts.css', css);
html = html.replace(m[0], '<link rel="stylesheet" href="fonts/fonts.css">');
fs.writeFileSync(file, html);
console.log(`Selesai: ${urls.length} file font disimpan lokal.`);
