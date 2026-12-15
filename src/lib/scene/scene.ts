// The evolving scene: one room, one desk, one person. A recipe changes the screen, clock, mood and props.
import type { Mood, SceneRecipe } from '../vocab';
import { C, SANS, bar, circle, esc, line, path, rect, robot, stroke, text } from './kit.ts';
import { renderScreen } from './screens.ts';

const mid = 'text-anchor="middle"';
const nested = (x: number, y: number, w: number, h: number, content: string) =>
  `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet">${content}</svg>`;

type Light = 'night' | 'dusk' | 'day';
const light = (h: number): Light => (h < 6 || h >= 20 ? 'night' : h < 8 || h >= 17 ? 'dusk' : 'day');

function windowView(t: Light) {
  const sky = { night: '#1c2541', dusk: '#f4a261', day: '#9fd3ec' }[t];
  const city = { night: '#0e1326', dusk: '#7a4b5a', day: '#6c8aa6' }[t];
  let s = `<svg x="40" y="36" width="170" height="130" viewBox="0 0 170 130">` + rect(0, 0, 170, 130, sky);
  if (t === 'night') {
    for (const [x, y] of [[20, 18], [52, 34], [88, 14], [70, 50], [24, 58], [150, 60]]) s += circle(x, y, 1.6, '#fff');
    s += circle(130, 30, 13, '#f1f1e6') + circle(137, 25, 12, sky);
  } else if (t === 'dusk') {
    s += rect(0, 60, 170, 70, '#f9c784') + circle(85, 96, 22, '#ffdd80');
  } else {
    s += circle(134, 30, 13, C.yellow) + `<ellipse cx="50" cy="32" rx="22" ry="8" fill="#fff"/><ellipse cx="64" cy="26" rx="14" ry="8" fill="#fff"/>`;
  }
  for (const [x, y, w] of [[0, 86, 26], [28, 70, 22], [52, 94, 30], [84, 78, 24], [110, 90, 28], [140, 68, 30]]) {
    s += rect(x, y, w, 130 - y, city);
    if (t === 'night') for (let wy = y + 8; wy < 124; wy += 12) s += rect(x + 5, wy, 4, 5, C.yellow, 1, 'opacity=".8"');
  }
  return s + `</svg>` + rect(40, 36, 170, 130, 'none', 6, `stroke="${C.ink}" stroke-width="5"`) +
    line(125, 36, 125, 166, C.ink, 4) + line(40, 101, 210, 101, C.ink, 4) + rect(32, 164, 186, 9, C.wood, 3);
}

function clock(h: number, m: number) {
  const cx = 734, cy = 72;
  let s = circle(cx, cy, 34, C.paper, `stroke="${C.ink}" stroke-width="5"`);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    s += line(cx + Math.sin(a) * 25, cy - Math.cos(a) * 25, cx + Math.sin(a) * 29, cy - Math.cos(a) * 29, C.ink, i % 3 ? 1.5 : 3);
  }
  const ha = ((h % 12) + m / 60) * (Math.PI / 6);
  const ma = m * (Math.PI / 30);
  return s + line(cx, cy, cx + Math.sin(ha) * 16, cy - Math.cos(ha) * 16, C.ink, 4.5) +
    line(cx, cy, cx + Math.sin(ma) * 24, cy - Math.cos(ma) * 24, C.ink, 3) + circle(cx, cy, 3, C.coral);
}

function calendar(day: Date) {
  const mon = day.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
  return rect(596, 28, 86, 94, C.paper, 6, `stroke="${C.ink}" stroke-width="3"`) + rect(597.5, 29.5, 83, 24, C.coral, 5) + rect(597.5, 44, 83, 10, C.coral) +
    text(639, 47, mon, 13, '#fff', `${mid} font-weight="800"`) +
    text(639, 92, String(day.getUTCDate()), 30, C.ink, `${mid} font-weight="800"`) +
    text(639, 113, String(day.getUTCFullYear()), 11, C.greyDark, `${mid} font-weight="700"`) +
    circle(616, 28, 4, C.ink) + circle(662, 28, 4, C.ink);
}

function newspaper(headline: string) {
  let s = `<g transform="rotate(-2 406 44)">` + rect(256, 8, 300, 68, '#fbfaf5', 2, `stroke="${C.greyDark}"`) +
    text(406, 21, 'THE DAILY BYTE', 7.5, C.greyDark, `${mid} letter-spacing="2"`) + line(266, 25, 546, 25, C.ink, 1) +
    text(406, 46, headline.toUpperCase(), 17, C.ink, `${mid} font-weight="800" font-family="Georgia, serif"`, 280);
  for (let i = 0; i < 4; i++) s += bar(268 + i * 70, 56, 60, C.grey, 3) + bar(268 + i * 70, 63, 52, C.grey, 3);
  return s + `</g>` + circle(406, 11, 4, C.coral);
}

const secondMonitor = () =>
  rect(116, 312, 20, 56, C.ink) + rect(90, 364, 72, 10, C.ink, 4) + rect(36, 196, 180, 118, C.ink, 8) +
  nested(44, 204, 164, 102, renderScreen('docs'));

function face(mood: Mood) {
  const eye = (x: number) => circle(x, 252, 4, C.ink);
  switch (mood) {
    case 'focused':
      return eye(640) + eye(664) + line(632, 240, 646, 243, C.ink, 3) + line(658, 243, 672, 240, C.ink, 3) + line(644, 276, 656, 276, C.ink, 3);
    case 'tired':
      return stroke('M633 252 Q640 257 647 252', C.ink) + stroke('M657 252 Q664 257 671 252', C.ink) +
        line(633, 249, 647, 249, C.ink, 2) + line(657, 249, 671, 249, C.ink, 2) +
        stroke('M634 262 Q640 265 646 262', C.skinShade, 2) + stroke('M658 262 Q664 265 670 262', C.skinShade, 2) +
        stroke('M643 279 Q650 275 657 279', C.ink) + text(708, 210, 'z', 15, C.greyDark, 'font-weight="700"') + text(722, 194, 'z', 20, C.greyDark, 'font-weight="700"');
    case 'relaxed':
      return stroke('M633 254 Q640 246 647 254', C.ink) + stroke('M657 254 Q664 246 671 254', C.ink) +
        stroke('M640 272 Q650 283 660 272', C.ink) + circle(630, 266, 6, C.coral, 'opacity=".35"') + circle(674, 266, 6, C.coral, 'opacity=".35"');
    case 'amazed':
      return circle(640, 250, 7, '#fff', `stroke="${C.ink}" stroke-width="2"`) + circle(640, 250, 3.5, C.ink) +
        circle(664, 250, 7, '#fff', `stroke="${C.ink}" stroke-width="2"`) + circle(664, 250, 3.5, C.ink) +
        stroke('M631 236 Q640 229 648 236', C.ink) + stroke('M656 236 Q664 229 673 236', C.ink) +
        `<ellipse cx="651" cy="278" rx="6" ry="8" fill="${C.ink}"/>` +
        path('M606 214 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z', C.yellow) + path('M714 222 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z', C.yellow);
    case 'worried':
      return eye(640) + eye(664) + line(632, 243, 646, 238, C.ink, 3) + line(658, 238, 672, 243, C.ink, 3) +
        stroke('M641 280 Q645 275 649 280 Q653 285 657 280', C.ink) + path('M702 226 q6 10 0 14 q-6 -4 0 -14z', C.sky);
  }
}

function person(mood: Mood, props: Set<string>) {
  const tilt = { tired: -10, worried: 4, focused: -3, relaxed: 0, amazed: 0 }[mood];
  let s = rect(598, 256, 128, 150, '#3b3f55', 24) +
    path('M596 400 L606 324 Q660 292 714 324 L724 400Z', C.coral) + rect(650, 284, 20, 22, C.skinShade) +
    stroke('M636 306 Q660 324 684 306', '#c4583d', 5);
  if (props.has('medal')) s += line(646, 302, 656, 334, C.blue, 5) + line(676, 302, 666, 334, C.blue, 5) +
    circle(661, 342, 12, C.yellow, 'stroke="#c99a2e" stroke-width="2"') + text(661, 347, '★', 13, '#c99a2e', mid);
  s += `<g transform="rotate(${tilt} 660 292)">` + circle(700, 258, 8, C.skin) + circle(660, 250, 42, C.skin) +
    path('M618 250 Q614 204 662 202 Q708 202 704 254 Q698 232 684 228 Q664 236 640 224 Q626 232 618 250Z', C.hair) + face(mood);
  if (props.has('headphones')) s += stroke('M614 254 Q610 194 662 194 Q714 194 708 254', C.ink, 7) + rect(604, 240, 16, 30, C.ink, 7) + rect(700, 240, 16, 30, C.ink, 7);
  return s + `</g>`;
}

const desk = () => rect(24, 390, 752, 110, C.woodDark) + rect(10, 376, 780, 16, C.wood, 5) +
  line(40, 430, 300, 430, '#8a5a34', 2) + rect(150, 410, 40, 6, '#8a5a34', 3);

function keyboard() {
  let s = rect(364, 366, 170, 12, '#d5d8de', 4);
  for (let i = 0; i < 13; i++) s += rect(370 + i * 12.6, 369, 9, 3, '#b5b9c4', 1) + rect(370 + i * 12.6, 373.5, 9, 2.5, '#b5b9c4', 1);
  return s;
}

const monitor = (content: string) =>
  rect(386, 322, 28, 46, C.ink) + rect(346, 362, 108, 12, C.ink, 5) + rect(236, 112, 328, 212, C.ink, 12) + nested(246, 122, 308, 192, content);

const phone = (content: string) =>
  path('M368 374 L400 318 L432 374Z', C.ink) + rect(272, 192, 256, 136, C.ink, 22) + rect(284, 202, 232, 116, '#000', 6) +
  nested(286, 204, 228, 112, content) + circle(279, 260, 3, '#555');

const ROBOT_COLORS = [C.green, C.blue, C.coral, C.yellow, '#9b7bd4', C.sky];
function robots(count: number) {
  let s = '';
  for (let i = 0; i < count; i++) s += robot(252 + i * 50, 85, 26, ROBOT_COLORS[i], true);
  return s;
}

const PROP_ART: Record<string, () => string> = {
  plant: () => path('M28 336 L72 336 L66 378 L34 378Z', '#c8694a') +
    `<ellipse cx="38" cy="308" rx="9" ry="26" fill="${C.green}" transform="rotate(-24 38 308)"/>` +
    `<ellipse cx="62" cy="306" rx="9" ry="26" fill="#21867a" transform="rotate(24 62 306)"/>` +
    `<ellipse cx="50" cy="298" rx="9" ry="32" fill="${C.green}"/>`,
  books: () => rect(84, 352, 84, 13, C.blue, 2) + rect(88, 339, 78, 13, C.green, 2) + rect(82, 326, 86, 13, C.coral, 2) +
    line(96, 330, 96, 335, '#fff', 2) + line(100, 343, 100, 348, '#fff', 2) + line(98, 356, 98, 361, '#fff', 2) + rect(84, 365, 84, 13, C.yellow, 2),
  coffee: () => stroke('M208 352 q12 0 12 10 q0 10 -12 10', C.ink, 4) + rect(178, 344, 30, 34, C.paper, 5, `stroke="${C.ink}" stroke-width="3"`) +
    rect(182, 348, 22, 6, '#6f4e37', 2) + stroke('M186 336 q-4 -6 0 -12', C.greyDark, 2) + stroke('M196 334 q-4 -6 0 -12', C.greyDark, 2),
  phone: () => `<g transform="rotate(-8 242 358)">` + rect(229, 334, 26, 46, C.ink, 5) + rect(232, 339, 20, 36, C.blue, 2) + `</g>`,
  pizza: () => rect(262, 364, 80, 14, '#d9a066', 2, 'stroke="#b07b45" stroke-width="1.5"') + path('M274 364 L318 350 L320 364Z', C.yellow) +
    circle(296, 360, 2.5, '#c0392b') + circle(308, 357, 2.5, '#c0392b'),
  money: () => rect(738, 360, 44, 9, '#7fb77e', 2) + rect(733, 351, 44, 9, '#8fc98e', 2) + rect(739, 342, 44, 9, '#7fb77e', 2) +
    text(761, 350, '$', 8, '#2d6a2f', `${mid} font-weight="800"`) + circle(726, 370, 7, C.yellow, 'stroke="#c99a2e" stroke-width="1.5"'),
  'sticky-notes': () => `<g transform="rotate(6 556 132)">` + rect(540, 116, 32, 32, C.yellow) + bar(545, 124, 20, '#b8932f', 3) + bar(545, 131, 14, '#b8932f', 3) + `</g>` +
    `<g transform="rotate(-8 250 302)">` + rect(236, 288, 28, 28, '#f7a6b8') + bar(240, 296, 18, '#c46a82', 3) + `</g>`,
};

/** A full standalone SVG document for one recipe. `day` drives the wall calendar. */
export function renderScene(s: SceneRecipe, day: Date, title = ''): string {
  const [h, m] = s.clock.split(':').map(Number);
  const props = new Set<string>(s.props ?? []);
  const screen = renderScreen(s.screen, s.lines);
  const onDesk = ['plant', 'books', 'coffee', 'phone', 'pizza', 'money'].filter((p) => props.has(p));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" font-family="${SANS}">` +
    (title ? `<title>${esc(title)}</title>` : '') +
    rect(0, 0, 800, 500, C.wall) + windowView(light(h)) + calendar(day) + clock(h, m) +
    (props.has('newspaper') ? newspaper(s.headline ?? 'AI changes everything') : '') +
    (props.has('second-monitor') ? secondMonitor() : '') +
    person(s.mood, props) + desk() +
    (s.device === 'phone' ? monitor(renderScreen('off')) + keyboard() + phone(screen) : monitor(screen) + keyboard()) +
    robots(s.robots ?? 0) + (props.has('sticky-notes') ? PROP_ART['sticky-notes']() : '') +
    onDesk.map((p) => PROP_ART[p]()).join('') +
    (s.device === 'phone'
      ? stroke('M616 332 Q570 330 532 300', C.coral, 22) + circle(528, 298, 11, C.skin)
      : stroke('M616 332 Q572 352 540 372', C.coral, 22) + circle(536, 373, 11, C.skin)) +
    `</svg>`;
}
