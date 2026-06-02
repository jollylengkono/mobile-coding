// One-shot generator for the site's pixel-art SVGs.
// Run with `node scripts/gen-art.mjs`. Output goes to public/images & public/.
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/', import.meta.url);
const IMG = new URL('../public/images/', import.meta.url);
mkdirSync(IMG, { recursive: true });

// --- pixel-grid helper ---------------------------------------------------
// Render a grid of strings ("." = empty) into crisp SVG <rect>s.
function gridToRects(grid, { cell = 8, ox = 0, oy = 0, colors }) {
  let out = '';
  grid.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.' || ch === ' ') return;
      const fill = colors[ch] || colors['1'] || '#000';
      out += `<rect x="${ox + x * cell}" y="${oy + y * cell}" width="${cell}" height="${cell}" fill="${fill}"/>`;
    });
  });
  return out;
}

function svg(w, h, body, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${
    bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''
  }${body}</svg>`;
}

// --- 5x7 pixel font for the wordmark ------------------------------------
const FONT = {
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
};

function word(text, { cell = 8, color = '#f80000', shadow = '#000' }) {
  const gap = 1; // empty columns between letters
  const lw = 5;
  let x = 0;
  let body = '';
  for (const ch of text) {
    const g = FONT[ch];
    if (g) {
      // drop shadow first
      body += gridToRects(g, { cell, ox: x * cell + cell, oy: cell, colors: { 1: shadow } });
      body += gridToRects(g, { cell, ox: x * cell, oy: 0, colors: { 1: color } });
    }
    x += lw + gap;
  }
  const w = x * cell + cell;
  const h = 7 * cell + cell;
  return { svg: svg(w, h, body), w, h };
}

// 1) Oracle wordmark ------------------------------------------------------
const logo = word('ORACLE', { cell: 12 });
writeFileSync(new URL('oracle-logo.svg', IMG), logo.svg);

// 2) Favicon: pixel "O" ---------------------------------------------------
const fav = svg(
  64,
  64,
  gridToRects(FONT.O, { cell: 8, ox: 12, oy: 8, colors: { 1: '#f80000' } }),
  '#0a0a12'
);
writeFileSync(new URL('favicon.svg', OUT), fav);

// 3) Database cylinder icon ----------------------------------------------
const db = [
  '..111111..',
  '.11111111.',
  '11.1111.11',
  '.11111111.',
  '1111111111',
  '1111111111',
  '11.1111.11',
  '1111111111',
  '1111111111',
  '11.1111.11',
  '.11111111.',
  '..111111..',
];
writeFileSync(
  new URL('db.svg', IMG),
  svg(80, 96, gridToRects(db, { cell: 8, colors: { 1: '#f80000' } }))
);

// 4) Cloud icon -----------------------------------------------------------
const cloud = [
  '..........',
  '...111....',
  '..11111.1.',
  '.111111111',
  '1111111111',
  '1111111111',
  '.11111111.',
  '..........',
];
writeFileSync(
  new URL('cloud.svg', IMG),
  svg(80, 64, gridToRects(cloud, { cell: 8, colors: { 1: '#e8e8f0' } }))
);

// 5) Server rack icon -----------------------------------------------------
const server = [
  '11111111',
  '12222231',
  '11111111',
  '12222231',
  '11111111',
  '12222231',
  '11111111',
];
writeFileSync(
  new URL('server.svg', IMG),
  svg(64, 56, gridToRects(server, { cell: 8, colors: { 1: '#9a9ab0', 2: '#1d1d2b', 3: '#39ff14' } }))
);

// 6) Java coffee cup icon -------------------------------------------------
const java = [
  '..2.2.2...',
  '...2.2....',
  '..2.2.2...',
  '1111111...',
  '111111111.',
  '1111111.11',
  '111111111.',
  '1111111...',
  '.11111....',
  '11111111..',
];
writeFileSync(
  new URL('java.svg', IMG),
  svg(80, 80, gridToRects(java, { cell: 8, colors: { 1: '#f80000', 2: '#9a9ab0' } }))
);

// 7) Data center scene ----------------------------------------------------
// 60x40 grid, cell 8 -> 480x320
const W = 60;
const H = 40;
const cols = {
  s: '#11111a', // sky
  S: '#1d1d2b', // server body
  l: '#39ff14', // green LED
  r: '#f80000', // red LED / oracle accent
  g: '#0a0a12', // ground
  w: '#2a2a3a', // wall lines
  d: '#e8e8f0', // light dot
};
let scene = '';
// sky
scene += `<rect x="0" y="0" width="${W * 8}" height="${H * 8}" fill="${cols.s}"/>`;
// floor
scene += `<rect x="0" y="${30 * 8}" width="${W * 8}" height="${10 * 8}" fill="${cols.g}"/>`;
// floor grid lines (perspective-ish)
for (let i = 0; i <= W; i += 6) {
  scene += `<rect x="${i * 8}" y="${30 * 8}" width="2" height="${10 * 8}" fill="${cols.w}"/>`;
}
for (let j = 30; j <= H; j += 3) {
  scene += `<rect x="0" y="${j * 8}" width="${W * 8}" height="2" fill="${cols.w}"/>`;
}
// twinkle stars
const stars = [[5, 4], [12, 8], [20, 3], [33, 6], [44, 5], [52, 9], [57, 3], [27, 10]];
for (const [x, y] of stars) {
  scene += `<rect x="${x * 8}" y="${y * 8}" width="8" height="8" fill="${cols.d}"/>`;
}
// a row of server racks
function rack(gx, gy, hRows) {
  let s = '';
  const wCols = 6;
  // body
  for (let yy = 0; yy < hRows; yy++) {
    for (let xx = 0; xx < wCols; xx++) {
      s += `<rect x="${(gx + xx) * 8}" y="${(gy + yy) * 8}" width="8" height="8" fill="${cols.S}"/>`;
    }
  }
  // LED rows
  for (let yy = 1; yy < hRows; yy += 2) {
    const led = (yy / 2) % 2 < 1 ? cols.l : cols.r;
    s += `<rect x="${(gx + 1) * 8}" y="${(gy + yy) * 8}" width="8" height="8" fill="${led}"/>`;
    s += `<rect x="${(gx + 3) * 8}" y="${(gy + yy) * 8}" width="8" height="8" fill="${
      led === cols.l ? cols.r : cols.l
    }"/>`;
  }
  // outline (red, Oracle accent on top)
  s += `<rect x="${gx * 8}" y="${gy * 8}" width="${wCols * 8}" height="8" fill="${cols.r}"/>`;
  return s;
}
scene += rack(6, 16, 14);
scene += rack(15, 13, 17);
scene += rack(24, 15, 15);
scene += rack(33, 12, 18);
scene += rack(42, 16, 14);
scene += rack(51, 14, 16);

writeFileSync(new URL('datacenter.svg', IMG), svg(W * 8, H * 8, scene, cols.s));

console.log('Generated pixel-art SVGs into public/ and public/images/');
