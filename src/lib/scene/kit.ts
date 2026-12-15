// Shared palette and tiny SVG string helpers for the scene art.
export const C = {
  wall: '#f3ead9',
  ink: '#2b2d42',
  wood: '#c88b5a',
  woodDark: '#a06a3f',
  blue: '#3d6cb9',
  sky: '#8ab4f8',
  coral: '#e76f51',
  green: '#2a9d8f',
  yellow: '#f4c95d',
  paper: '#ffffff',
  grey: '#d5d8de',
  greyDark: '#8d93a1',
  screenDark: '#1f2130',
  skin: '#d39a72',
  skinShade: '#b97f58',
  hair: '#3a2a24',
} as const;

export const SANS = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const ENT: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENT[c]);

const n = (v: number) => Math.round(v * 10) / 10;
const opt = (extra: string) => (extra ? ` ${extra}` : '');

export const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${fill}"${opt(extra)}/>`;

export const circle = (cx: number, cy: number, r: number, fill: string, extra = '') =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${opt(extra)}/>`;

export const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, w = 2, extra = '') =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${opt(extra)}/>`;

export const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}"${opt(extra)}/>`;
export const stroke = (d: string, color: string, w = 3) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Text that is squeezed to `maxW` if it would overflow, so user-written lines never spill out. */
export function text(x: number, y: number, s: string, size: number, fill: string, extra = '', maxW = 0) {
  const est = s.length * size * (extra.includes('700') || extra.includes('800') ? 0.6 : 0.55);
  const fit = maxW && est > maxW ? ` textLength="${maxW}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}"${fit}${opt(extra)}>${esc(s)}</text>`;
}

/** A rounded grey bar standing in for a line of text. */
export const bar = (x: number, y: number, w: number, fill: string = C.grey, h = 5) => rect(x, y, w, h, fill, h / 2);

/** A small agent robot; (x, y) is the top-left of its head, s its width. */
export function robot(x: number, y: number, s: number, color: string = C.green, legs = false) {
  const h = s * 0.8;
  return (
    line(x + s / 2, y - s * 0.22, x + s / 2, y, C.ink, Math.max(1, s * 0.07)) +
    circle(x + s / 2, y - s * 0.26, s * 0.1, C.coral) +
    (legs ? rect(x + s * 0.2, y + h - 2, s * 0.16, s * 0.24, C.ink, 2) + rect(x + s * 0.64, y + h - 2, s * 0.16, s * 0.24, C.ink, 2) : '') +
    rect(x, y, s, h, color, s * 0.22) +
    rect(x + s * 0.14, y + h * 0.22, s * 0.72, h * 0.46, '#1f2130', s * 0.12) +
    circle(x + s * 0.36, y + h * 0.45, s * 0.08, '#9ef0e1') +
    circle(x + s * 0.64, y + h * 0.45, s * 0.08, '#9ef0e1')
  );
}

export const check = (x: number, y: number, color: string = C.green, w = 3) => stroke(`M${x} ${y} l4 4 l8 -9`, color, w);

/** A tiny landscape picture clipped to its box; v picks one of four colour moods. */
export function picture(x: number, y: number, w: number, h: number, v = 0) {
  const skies = ['#8ecae6', '#f4a261', '#c3b1e1', '#1c2541'];
  const suns = [C.yellow, '#ffe5a0', '#fff2b3', '#f1f1e6'];
  const hills = [[C.green, '#21867a'], ['#9c6644', '#7f5539'], ['#6a994e', '#386641'], ['#2d3a5e', '#1b2440']];
  return (
    `<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid slice">` +
    rect(0, 0, 100, 64, skies[v]) +
    circle(72, 20, 9, suns[v]) +
    `<ellipse cx="30" cy="22" rx="12" ry="4" fill="#fff" opacity=".7"/>` +
    `<ellipse cx="25" cy="70" rx="48" ry="26" fill="${hills[v][0]}"/>` +
    `<ellipse cx="82" cy="74" rx="40" ry="24" fill="${hills[v][1]}"/>` +
    `</svg>`
  );
}
