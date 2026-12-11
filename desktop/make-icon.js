// 512px 아이콘 PNG를 외부 도구 없이 생성: 흰 바탕 위 검정 사각 프레임, 굵은 막대 그래프, 빨간 점
const fs = require('fs'), zlib = require('zlib');
const S = 512, px = Buffer.alloc(S * S * 4);
const set = (x, y, c) => { const i = (y * S + x) * 4; px[i] = c[0]; px[i+1] = c[1]; px[i+2] = c[2]; px[i+3] = c[3]; };
const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, c); };
const W = [255,255,255,255], K = [20,20,20,255], R = [226,35,26,255];
const grad = [[224,79,95],[238,138,42],[224,178,28],[54,168,109],[29,156,191],[74,110,224],[146,87,214]];
// 둥근 모서리 배경
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
  const r = 96, cx = Math.min(Math.max(x, r), S - r), cy = Math.min(Math.max(y, r), S - r);
  if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) set(x, y, W);
}
// 위쪽 일곱 색 띠
grad.forEach((c, i) => rect(64 + i * 55, 64, 64 + (i + 1) * 55, 92, [...c, 255]));
// 막대 그래프
const bars = [300, 220, 340, 180];
bars.forEach((h, i) => rect(96 + i * 84, 448 - h, 96 + i * 84 + 56, 448, i === 3 ? R : K));
rect(80, 448, 432, 460, K);
const ch = [];
const crc = b => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = ~0; for (const v of b) r = t[(r ^ v) & 255] ^ (r >>> 8); return (~r) >>> 0; };
const chunk = (type, data) => { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4); ihdr[8] = 8; ihdr[9] = 6;
const raw = Buffer.alloc(S * (S * 4 + 1)); for (let y = 0; y < S; y++) { raw[y * (S * 4 + 1)] = 0; px.copy(raw, y * (S * 4 + 1) + 1, y * S * 4, (y + 1) * S * 4); }
fs.writeFileSync('build/icon.png', Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log('icon ok');
