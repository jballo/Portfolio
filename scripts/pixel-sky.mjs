import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const W = 480, H = 300;
const out = process.argv[2] || 'public/sky';
fs.mkdirSync(out, { recursive: true });
let rs = Number(process.argv[3] || 11) >>> 0;
const rnd = () => { rs = (rs + 0x6d2b79f5) >>> 0; let t = rs; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

function png(file, rgba) {
  const raw = Buffer.alloc((W * 4 + 1) * H);
  for (let y = 0; y < H; y++) { raw[y * (W * 4 + 1)] = 0; rgba.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4); }
  const table = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = (buf) => { let c = -1; for (const b of buf) c = table[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 6;
  fs.writeFileSync(path.join(out, file), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]));
  console.log('wrote', file, fs.statSync(path.join(out, file)).size);
}
const put = (buf, x, y, c, a = 255) => { x = ((x % W) + W) % W; if (y < 0 || y >= H) return; const i = (y * W + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = a; };

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const BANDS = ['#070a1c', '#0a0f27', '#0e1533', '#131c40', '#19244d', '#202d5a', '#283667'].map(hex);
const sky = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const f = Math.pow(y / (H - 1), 1.15) * (BANDS.length - 1);
  const i = Math.min(BANDS.length - 2, Math.floor(f));
  let frac = f - i;
  frac = Math.min(1, Math.max(0, (frac - 0.25) / 0.5));
  put(sky, x, y, BANDS[frac > BAYER[(y & 3) * 4 + (x & 3)] ? i + 1 : i]);
}
const DIM = hex('#56628c'), MIDS = hex('#a6b0d6'), WHITE = hex('#ffffff'), WARM = hex('#ffd9a8'), COOL = hex('#bcd2ff');
for (let s = 0; s < 300; s++) {
  const x = Math.floor(rnd() * W), y = Math.floor(Math.pow(rnd(), 1.25) * H), m = rnd();
  put(sky, x, y, m < 0.55 ? DIM : m < 0.88 ? MIDS : m < 0.94 ? WARM : m < 0.97 ? COOL : WHITE);
}
for (let s = 0; s < 12; s++) {
  const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(Math.pow(rnd(), 1.4) * (H - 60));
  put(sky, x, y, WHITE); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(sky, x + dx, y + dy, MIDS);
}
png('sky.png', sky);

const G = new Float32Array(4096);
function field(seed) {
  for (let i = 0; i < G.length; i++) G[i] = rnd();
  const lat = (X, Y, per, o) => G[(((X % per) + per) % per) * 7 + Y * 131 + o * 977 + seed * 13 & 4095];
  const fade = (t) => t * t * (3 - 2 * t);
  const n = (x, y, per, o) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = fade(x - xi), v = fade(y - yi);
    const a = lat(xi, yi, per, o), b = lat(xi + 1, yi, per, o), c = lat(xi, yi + 1, per, o), d = lat(xi + 1, yi + 1, per, o);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x, y, cells, cellH) => {
    let s = 0, amp = 0.5, per = cells, fy = 1 / cellH;
    for (let o = 0; o < 4; o++) { s += amp * n((x / W) * per, y * fy, per, o); per *= 2; fy *= 2; amp *= 0.5; }
    return s / 0.9375;
  };
}
function clouds(file, seed, cells, cellH, cover, tones, snap) {
  const f = field(seed);
  const d = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.floor(x / snap) * snap, sy = Math.floor(y / snap) * snap;
    d[y * W + x] = f(sx, sy, cells, cellH) + cover(sy / (H - 1));
  }
  const on = (x, y) => y >= 0 && y < H && d[y * W + (((x % W) + W) % W)] > 0.62;
  const buf = Buffer.alloc(W * H * 4);
  const edge = 2 * snap;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!on(x, y)) continue;
    const top = !on(x, y - edge) || !on(x - snap, y - snap);
    const bottom = !on(x, y + edge);
    put(buf, x, y, top ? tones[0] : bottom ? tones[2] : tones[1]);
  }
  png(file, buf);
}
const band = (c, w, h) => (t) => h * Math.exp(-Math.pow((t - c) / w, 2));
clouds('clouds-far.png', 3, 5, 26, (t) => -0.16 + band(0.42, 0.2, 0.16)(t) + band(0.9, 0.16, 0.12)(t), ['#4a5584', '#333d68', '#252d52'].map(hex), 1);
clouds('clouds-near.png', 8, 3, 40, (t) => -0.2 + band(0.74, 0.18, 0.24)(t) + band(0.16, 0.12, 0.13)(t), ['#7683b6', '#4b5786', '#303a64'].map(hex), 2);
