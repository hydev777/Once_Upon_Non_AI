// The ~22 screen templates. Each draws into a 320x200 box and may show the recipe's `lines`.
import type { Screen } from '../vocab';
import { C, MONO, bar, check, circle, line, path, picture, rect, robot, stroke, text } from './kit.ts';

const W = 320;
const H = 200;
const mono = `font-family="${MONO}"`;
const bold = 'font-weight="700"';
const mid = 'text-anchor="middle"';
const end = 'text-anchor="end"';
const outline = `stroke="${C.grey}" stroke-width="1.5"`;

const bg = (fill: string) => rect(0, 0, W, H, fill);
const pick = (l: string[], i: number, d: string) => l[i] ?? d;
const trunc = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1)}…` : s);
const bubbleW = (s: string) => Math.min(250, s.length * 5 + 20);

function chrome(title: string, dark = false) {
  return (
    rect(0, 0, W, 16, dark ? '#2a2d3d' : '#e9ebf0') +
    circle(9, 8, 3, C.coral) + circle(19, 8, 3, C.yellow) + circle(29, 8, 3, C.green) +
    (title ? text(W / 2, 11.5, title, 8, dark ? '#aab0c0' : C.greyDark, mid, 200) : '')
  );
}

// [indent, width, colour] for decorative code rows.
const CODE: [number, number, string][] = [
  [0, 70, C.coral], [1, 110, C.sky], [2, 90, C.green], [2, 130, '#c3c7d4'], [1, 40, C.yellow], [0, 20, '#c3c7d4'],
  [0, 80, C.coral], [1, 120, C.sky], [2, 60, C.green], [1, 30, '#c3c7d4'], [0, 50, C.yellow], [0, 20, '#c3c7d4'],
];

function code(typed: string[], ghost: string[]) {
  let s = bg(C.screenDark) + rect(0, 0, W, 16, '#16171f') + rect(0, 0, 66, 16, C.screenDark) +
    text(8, 11, 'main.py', 8, '#c3c7d4', mono) + rect(0, 16, 22, 184, '#191a24');
  for (let i = 0; i < 12; i++) {
    const y = 30 + i * 14;
    s += text(16, y, String(i + 1), 7, '#5c6070', `${end} ${mono}`);
    const g = i - typed.length;
    if (i < typed.length) s += text(30, y, typed[i], 8.5, '#e6e6e6', mono, 280);
    else if (g < ghost.length) {
      if (g === 0) s += rect(26, y - 10, 236, ghost.length * 14 + 2, C.sky, 3, 'opacity=".12"') +
        rect(266, y - 9, 46, 12, C.blue, 3) + text(289, y, 'Tab ⇥', 7.5, '#fff', `${mid} ${bold}`);
      s += text(30, y, ghost[g], 8.5, '#7d8597', `${mono} font-style="italic"`, 230);
    } else {
      const [ind, w, c] = CODE[i];
      s += bar(30 + ind * 12, y - 6, w, c, 5);
    }
  }
  return s;
}

function terminal(rows: { t: string; c: string }[], title: string) {
  let s = bg('#0f1117') + chrome(title, true);
  rows.forEach((r, i) => (s += text(12, 34 + i * 16, r.t, 9, r.c, mono, 296)));
  const y = 34 + rows.length * 16;
  return s + text(12, y, '$', 9, '#e6e6e6', mono) + rect(22, y - 8, 6, 10, '#e6e6e6');
}

function chatBase(title: string) {
  return bg('#f7f7fb') + chrome(title) +
    rect(14, 170, 292, 22, C.paper, 11, outline) + bar(26, 179, 100, C.grey, 4) + circle(293, 181, 7, C.ink) +
    path('M290 178 l6 3 l-6 3z', '#fff');
}

function userBubble(s: string, y: number) {
  const w = bubbleW(s);
  return rect(306 - w, y, w, 20, C.blue, 10) + text(306 - w + 10, y + 13.5, s, 9, '#fff', '', w - 20);
}

const SCREENS: Record<Screen, (l: string[]) => string> = {
  off: () =>
    bg('#14151d') + path('M40 200 L150 0 L190 0 L80 200Z', '#fff', 'opacity=".05"') +
    circle(300, 186, 5, 'none', 'stroke="#3a3d4f" stroke-width="1.5"'),

  search: (l) => {
    let s = bg(C.paper) + chrome('Search') + rect(36, 24, 248, 20, C.paper, 10, outline) +
      text(50, 37.5, pick(l, 0, 'how to center a div'), 9, C.ink, '', 200) +
      circle(268, 33, 4, 'none', `stroke="${C.greyDark}" stroke-width="1.5"`) + line(271, 36, 275, 40, C.greyDark, 1.5);
    [150, 120, 170, 135, 110].forEach((w, i) => {
      const y = 54 + i * 26;
      s += bar(30, y, w, C.blue) + bar(30, y + 8, 70, C.green, 3) + bar(30, y + 14, 250, C.grey, 3) + bar(30, y + 19, 200, C.grey, 3);
    });
    return s + (l[1] ? text(306, 194, l[1], 7.5, C.greyDark, end, 280) : '');
  },

  stackoverflow: (l) => {
    let s = bg(C.paper) + rect(0, 0, W, 16, '#e9ebf0');
    for (let i = 0; i < 12; i++) s += rect(4 + i * 26, 4, 24, 12, i === 11 ? C.paper : '#d6d9e0', 3);
    s += rect(0, 16, W, 3, '#f48024') + text(46, 38, pick(l, 0, 'Why is my code not working?'), 11, C.ink, bold, 262);
    s += path('M22 32 l8 -8 l8 8z', C.greyDark) + text(30, 50, '-2', 11, C.ink, `${mid} ${bold}`) + path('M22 56 l8 8 l8 -8z', C.greyDark);
    s += rect(46, 46, 34, 10, '#e1ecf4', 2) + rect(84, 46, 40, 10, '#e1ecf4', 2);
    [240, 225, 250, 180].forEach((w, i) => (s += bar(46, 64 + i * 10, w, C.grey, 4)));
    s += rect(46, 110, 260, 66, '#f6f8fa', 4) + check(22, 128, C.green, 4);
    [230, 200, 240].forEach((w, i) => (s += bar(56, 120 + i * 10, w, C.grey, 4)));
    s += rect(56, 152, 150, 16, C.ink, 3) + bar(62, 158, 90, C.greyDark, 3);
    return s + text(306, 193, pick(l, 1, '12 tabs open'), 8, C.greyDark, end, 200);
  },

  docs: (l) => {
    let s = bg(C.paper) + chrome(pick(l, 1, 'Documentation')) + rect(0, 16, 78, 184, '#f1f3f6');
    for (let i = 0; i < 9; i++) s += bar(10, 28 + i * 16, i === 2 ? 52 : 36 + ((i * 7) % 22), i === 2 ? C.blue : C.grey, 4);
    s += text(92, 36, pick(l, 0, 'Getting started'), 12, C.ink, bold, 214);
    [210, 190, 205].forEach((w, i) => (s += bar(92, 46 + i * 9, w, C.grey, 4)));
    s += rect(92, 78, 214, 56, C.screenDark, 4);
    s += bar(100, 88, 60, C.coral, 4) + bar(112, 99, 90, C.yellow, 4) + bar(112, 110, 70, C.green, 4) + bar(100, 121, 40, C.sky, 4);
    [200, 180, 206, 150].forEach((w, i) => (s += bar(92, 146 + i * 10, w, C.grey, 4)));
    return s;
  },

  ide: (l) => code(l, []),

  autocomplete: (l) =>
    code([pick(l, 0, 'def total(items):')], l.length > 1 ? l.slice(1) : ['    return sum(i.price', '        for i in items)']),

  chat: (l) => {
    const a = pick(l, 1, 'Sure! The bug is on line 12…');
    let s = chatBase('Chat') + userBubble(pick(l, 0, 'Can you explain this error?'), 26);
    s += rect(14, 54, 220, 58, '#e6e8ef', 10) + text(24, 69, a, 9, C.ink, '', 200) +
      bar(24, 78, 170, '#c5c9d4', 4) + bar(24, 87, 150, '#c5c9d4', 4) + bar(24, 96, 120, '#c5c9d4', 4);
    return s + (l[2] ? userBubble(l[2], 122) : '');
  },

  'chat-image': (l) =>
    chatBase('Chat') + userBubble(pick(l, 0, 'Draw a cat astronaut'), 26) +
    rect(14, 54, 170, 112, '#e6e8ef', 10) + picture(22, 62, 154, 82, 2) +
    text(24, 158, pick(l, 1, 'Here you go!'), 9, C.ink, '', 150),

  voice: (l) => {
    let s = bg('#151a33') + circle(160, 80, 40, C.blue, 'opacity=".35"') + circle(160, 80, 27, C.sky);
    [6, 10, 18, 26, 34, 24, 14, 28, 38, 30, 18, 10, 22, 32, 20, 12, 8, 6].forEach((h, i) => (s += rect(50 + i * 12.5, 148 - h / 2, 6, h, C.sky, 3)));
    s += text(160, 188, pick(l, 0, 'Listening…'), 10, '#dfe6ff', mid, 280);
    return s + (l[1] ? text(160, 24, l[1], 9, '#aab4d8', mid, 280) : '');
  },

  terminal: (l) =>
    terminal(
      (l.length ? l : ['$ npm run build', 'error TS2345: Argument…', '$ git log --oneline']).map((t) => ({
        t, c: t.startsWith('$') ? '#e6e6e6' : /error|fail/i.test(t) ? C.coral : '#7ee787',
      })),
      'bash',
    ),

  'agent-terminal': (l) => {
    const rows = l.length ? l : ['Reading 14 files…', 'Editing src/app.ts', 'Tests: 12 passed'];
    let s = bg('#0f1117') + chrome('agent', true) + robot(12, 26, 14, C.green) + text(32, 36, '> fix the login bug', 9, '#e6e6e6', mono);
    rows.forEach((t, i) => {
      const y = 62 + i * 20;
      s += circle(18, y - 3, 3.5, i === rows.length - 1 ? C.green : C.sky) + text(28, y, t, 9, '#c9d1d9', mono, 280);
    });
    return s + rect(14, 150, 292, 8, '#2a2d3d', 4) + rect(14, 150, 210, 8, C.green, 4) + text(14, 178, 'working on its own…', 8, '#7d8590', mono);
  },

  'agents-grid': (l) => {
    const names = [pick(l, 0, 'fix auth'), pick(l, 1, 'write tests'), pick(l, 2, 'update docs'), 'refactor api', 'review PR', 'migrate db'];
    const colors = [C.green, C.blue, C.coral];
    const progress = [1, 0.7, 0.45, 0.9, 1, 0.3];
    let s = bg('#eef0f5') + chrome('Agents · 6 running');
    for (let i = 0; i < 6; i++) {
      const x = 8 + (i % 3) * 104;
      const y = 22 + Math.floor(i / 3) * 88;
      s += rect(x, y, 98, 82, C.paper, 6, outline) + robot(x + 6, y + 8, 11, colors[i % 3]) + text(x + 21, y + 16, names[i], 8, C.ink, 'font-weight="600"', 70);
      [70, 55, 62].forEach((w, j) => (s += bar(x + 8, y + 28 + j * 9, w, C.grey, 4)));
      s += rect(x + 8, y + 64, 82, 6, '#e3e6ee', 3) + rect(x + 8, y + 64, 82 * progress[i], 6, progress[i] === 1 ? C.green : C.blue, 3);
      if (progress[i] === 1) s += check(x + 78, y + 50, C.green, 2.5);
    }
    return s;
  },

  'browser-agent': (l) =>
    bg(C.paper) + chrome('') + rect(40, 3, 240, 11, C.paper, 5) + text(48, 11.5, pick(l, 0, 'airline.com/check-in'), 7.5, C.greyDark, '', 220) +
    rect(0, 16, W, 28, '#1f4e8c') + bar(14, 27, 70, '#fff', 6) +
    text(24, 62, 'Passenger', 8, C.greyDark) + rect(24, 66, 170, 18, C.paper, 4, outline) + bar(32, 73, 90, C.ink, 4) +
    text(24, 98, 'Seat', 8, C.greyDark) + rect(24, 102, 170, 18, C.paper, 4, outline) + bar(32, 109, 30, C.ink, 4) +
    rect(24, 134, 110, 24, C.coral, 6) + text(79, 150, 'Confirm', 10, '#fff', `${mid} ${bold}`) +
    rect(210, 56, 98, 104, '#f3f5f9', 6) + robot(218, 66, 14, C.green) + text(238, 76, 'Agent', 9, C.ink, bold) +
    text(218, 98, trunc(pick(l, 1, 'Filling the form'), 18), 7.5, C.ink, '', 84) +
    bar(218, 108, 70, C.grey, 4) + bar(218, 118, 56, C.grey, 4) + check(218, 136, C.green, 2.5) + bar(236, 138, 50, C.grey, 4) +
    circle(108, 148, 15, C.coral, 'opacity=".25"') +
    path('M104 140 l0 18 l5 -5 l4 8 l3 -1.5 l-4 -8 l7 0z', C.ink, 'stroke="#fff" stroke-width="1"'),

  report: (l) => {
    let s = bg('#e9ebf0') + rect(40, 8, 240, 192, C.paper, 2) +
      text(56, 30, pick(l, 0, 'Market research report'), 11, C.ink, bold, 210) + text(56, 43, pick(l, 1, '42 sources · 8 min'), 7.5, C.greyDark, '', 210);
    [[200, 1], [180, 0], [205, 2], [150, 0], [190, 3], [170, 0], [200, 4]].forEach(([w, cite], i) => {
      const y = 54 + i * 10;
      s += bar(56, y, w, C.grey, 4);
      if (cite) s += text(56 + w + 3, y + 5, `[${cite}]`, 6.5, C.blue);
    });
    s += text(56, 140, 'Sources', 8, C.ink, bold);
    for (let i = 0; i < 4; i++) s += text(56, 154 + i * 11, `${i + 1}`, 7, C.greyDark) + bar(66, 149 + i * 11, 150 - i * 18, C.sky, 4);
    return s;
  },

  spreadsheet: (l) => {
    let s = bg(C.paper) + chrome('Sheet') + rect(0, 16, W, 14, '#f6f7f9') + text(6, 26, 'fx', 7, C.greyDark, 'font-style="italic"') +
      text(22, 26, pick(l, 0, '=SUM(B2:B9)'), 7.5, C.ink, mono, 290) + rect(0, 30, W, 14, '#dff3ee') + rect(0, 30, 22, 170, '#f1f3f6');
    for (let x = 22; x < W; x += 50) s += line(x, 30, x, H, C.grey, 1);
    for (let y = 44; y < H; y += 14) s += line(0, y, W, y, C.grey, 1);
    for (let r = 0; r < 11; r++) {
      const y = 48 + r * 14;
      s += text(11, y + 7, String(r + 1), 6.5, C.greyDark, mid);
      for (let c = 0; c < 6; c++) if ((r + c) % 4 !== 3) s += bar(28 + c * 50, y + 3, c ? 22 + ((r * 7 + c * 5) % 18) : 34, c ? '#b9c0cc' : C.greyDark, 3);
    }
    s += rect(196, 92, 116, 96, C.paper, 4, `stroke="${C.greyDark}" stroke-width="1"`);
    [30, 44, 38, 58, 70].forEach((h, i) => (s += rect(208 + i * 20, 178 - h, 12, h, i === 4 ? C.green : C.blue, 2)));
    return s;
  },

  'image-gen': (l) => {
    let s = bg('#16171f') + picture(14, 12, 210, 140, 1);
    for (let i = 0; i < 4; i++) s += picture(232, 12 + i * 36, 74, 32, i);
    return s + rect(14, 162, 292, 28, '#262838', 14) + text(26, 180, '✦', 11, C.yellow) +
      text(42, 180, pick(l, 0, 'a cozy cabin at sunset'), 9, '#e6e6e6', '', 230) + circle(292, 176, 9, C.coral);
  },

  video: (l) => {
    let s = bg('#000') + `<svg x="0" y="0" width="${W}" height="172" viewBox="0 0 320 172">` + rect(0, 0, W, 172, '#1c2541') + circle(250, 40, 16, '#f1f1e6');
    [[10, 90, 40], [54, 60, 34], [92, 104, 46], [142, 74, 30], [176, 96, 44], [224, 66, 36], [264, 100, 50]].forEach(([x, y, w]) => {
      s += rect(x, y, w, 172 - y, '#0e1326');
      for (let wy = y + 8; wy < 160; wy += 14) s += rect(x + 6, wy, 5, 6, C.yellow, 1, 'opacity=".7"');
    });
    s += `</svg>` + circle(160, 86, 22, '#fff', 'opacity=".85"') + path('M153 74 l20 12 l-20 12z', C.ink);
    s += rect(10, 180, 300, 4, '#444', 2) + rect(10, 180, 120, 4, C.coral, 2) + circle(130, 182, 5, C.coral);
    return s + (l[0] ? rect(60, 140, 200, 18, '#000', 3, 'opacity=".6"') + text(160, 153, l[0], 9, '#fff', mid, 190) : '');
  },

  music: (l) => {
    let s = bg('#191a24') + text(14, 22, pick(l, 0, 'Song: Midnight Code'), 10, '#e6e6e6', bold, 290) +
      text(14, 35, pick(l, 1, 'AI vocals · 2:04'), 7.5, '#8b90a0', '', 290);
    [C.coral, C.sky, C.green].forEach((col, lane) => {
      const y = 46 + lane * 44;
      s += rect(10, y, 300, 38, '#222433', 6);
      for (let i = 0; i < 46; i++) {
        const h = 6 + ((i * 37 + lane * 11) % 26);
        s += rect(16 + i * 6.4, y + 19 - h / 2, 3.4, h, col, 1.5);
      }
    });
    return s + line(150, 44, 150, 180, C.yellow, 2) + text(270, 26, '♪ ♫', 14, C.yellow) + circle(160, 190, 7, '#e6e6e6') + path('M157 186 l7 4 l-7 4z', '#191a24');
  },

  'stock-chart': (l) => {
    // The line falls (red) when any text signals a drop; documented in CONTRIBUTING.md.
    const down = l.some((t) => /[-−↓]|\b(fall|falls|falling|fell|drop|drops|crash|plunge|plunges|down|sell-?off)\b/i.test(t));
    const col = down ? '#d64545' : '#1f9d55';
    const pts = down
      ? [[16, 80], [50, 84], [80, 76], [110, 90], [140, 86], [170, 96], [200, 92], [230, 150], [260, 168], [304, 176]]
      : [[16, 176], [50, 170], [80, 160], [110, 164], [140, 140], [170, 130], [200, 120], [230, 100], [260, 90], [304, 70]];
    let s = bg(C.paper) + text(16, 26, pick(l, 0, down ? 'NVDA' : 'AI INDEX'), 12, C.ink, bold, 200) +
      text(16, 48, pick(l, 1, down ? '-17%' : '+42%'), 18, col, bold, 200);
    for (let y = 70; y <= 180; y += 22) s += line(16, y, 304, y, '#eceef2', 1);
    const poly = pts.map((p) => p.join(',')).join(' ');
    return s + `<polygon points="16,184 ${poly} 304,184" fill="${col}" opacity=".12"/>` +
      `<polyline points="${poly}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>` + (l[2] ? text(304, 26, l[2], 8, C.greyDark, end, 150) : '');
  },

  science: (l) => {
    let s = bg('#13294b');
    const atoms: [number, number, string, number][] = [[70, 70, C.coral, 14], [110, 48, C.sky, 10], [114, 98, C.yellow, 12], [152, 74, C.green, 10], [60, 124, C.sky, 9], [148, 132, C.coral, 9]];
    [[0, 1], [0, 2], [1, 3], [2, 3], [0, 4], [2, 5]].forEach(([a, b]) => (s += line(atoms[a][0], atoms[a][1], atoms[b][0], atoms[b][1], '#dfe6ff', 3)));
    atoms.forEach(([x, y, c, r]) => (s += circle(x, y, r, c)));
    s += stroke('M20 176 q15 -20 30 0 t30 0 t30 0 t30 0 t30 0', C.coral, 4);
    return s + text(184, 60, pick(l, 0, '∫ ψ* Ĥ ψ dτ = E'), 11, '#dfe6ff', mono, 130) +
      text(184, 96, pick(l, 1, 'Σ 1/n² = π²/6'), 11, '#dfe6ff', mono, 130) + text(184, 132, pick(l, 2, '∎ QED'), 11, C.yellow, mono, 130);
  },

  inbox: (l) => {
    let s = bg(C.paper) + chrome('Mail') + rect(0, 16, 70, 184, '#f1f3f6') + rect(6, 24, 58, 14, '#dfe6f5', 4) +
      text(12, 34, 'Inbox', 8, C.ink, bold) + bar(10, 48, 40) + bar(10, 60, 34) + bar(10, 72, 44) +
      text(80, 32, pick(l, 0, 'Inbox (128)'), 10, C.ink, bold, 230);
    for (let i = 0; i < 7; i++) {
      const y = 40 + i * 22;
      s += line(76, y + 21, 314, y + 21, '#eceef2', 1) + (i < 3 ? circle(84, y + 8, 3, C.blue) : '') + bar(94, y + 4, 46, C.ink, 4);
      const subject = i === 0 ? l[1] : i === 1 ? l[2] : undefined;
      s += subject ? text(94, y + 18, subject, 7.5, C.greyDark, '', 200) : bar(94, y + 13, 120 + ((i * 23) % 60), C.grey, 4);
      s += bar(286, y + 4, 22, C.grey, 4);
    }
    return s;
  },

  'code-review': (l) => {
    let s = bg(C.paper) + chrome('Pull request') + text(12, 32, pick(l, 0, '#128 Fix login timeout'), 10, C.ink, bold, 230) +
      rect(262, 22, 46, 14, C.green, 7) + text(285, 32, 'Open', 8, '#fff', `${mid} ${bold}`);
    ['ctx', 'del', 'del', 'add', 'add', 'add', 'ctx', 'add'].forEach((k, i) => {
      const y = 42 + i * 12;
      if (k !== 'ctx') s += rect(0, y, W, 12, k === 'del' ? '#ffebe9' : '#e6ffec');
      s += text(8, y + 9, k === 'del' ? '−' : k === 'add' ? '+' : ' ', 9, k === 'del' ? '#cf222e' : '#1a7f37', mono) +
        bar(22 + (i % 3) * 10, y + 4, 90 + ((i * 31) % 110), k === 'ctx' ? C.grey : '#b9c0cc', 4);
    });
    return s + rect(130, 142, 180, 50, '#f6f8fa', 6, outline) + robot(138, 150, 12, C.green) +
      text(156, 159, 'AI review', 8, C.ink, bold) + text(138, 180, pick(l, 1, 'Possible null check here'), 7.5, C.ink, '', 164);
  },
};

export const renderScreen = (screen: Screen, lines: string[] = []) => SCREENS[screen](lines);
