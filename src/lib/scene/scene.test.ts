import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOODS, PROPS, SCREENS } from '../vocab.ts';
import { renderScene } from './scene.ts';

const day = new Date('2025-06-15T00:00:00Z');

function wellFormed(svg: string) {
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/undefined|NaN/.test(svg), 'no undefined/NaN leaked into the markup');
  assert.equal((svg.match(/<svg/g) ?? []).length, (svg.match(/<\/svg>/g) ?? []).length, 'nested <svg> balanced');
  assert.equal((svg.match(/<g[ >]/g) ?? []).length, (svg.match(/<\/g>/g) ?? []).length, '<g> balanced');
}

test('every screen, prop and mood renders', () => {
  for (const screen of SCREENS) wellFormed(renderScene({ screen, clock: '10:10', mood: 'focused' }, day));
  for (const screen of SCREENS) wellFormed(renderScene({ screen, clock: '10:10', mood: 'focused', lines: ['a', 'b', 'c'] }, day));
  for (const prop of PROPS) wellFormed(renderScene({ screen: 'chat', clock: '23:59', mood: 'relaxed', props: [prop], headline: 'Hi' }, day));
  for (const mood of MOODS) wellFormed(renderScene({ screen: 'ide', clock: '06:30', mood, robots: 6, device: 'phone' }, day));
});

test('user text is escaped and the calendar shows the given day', () => {
  const svg = renderScene({ screen: 'chat', clock: '00:00', mood: 'amazed', lines: ['<b>&"x"'] }, day, 'A & B');
  assert.ok(svg.includes('&lt;b&gt;&amp;&quot;x&quot;'));
  assert.ok(svg.includes('<title>A &amp; B</title>'));
  assert.ok(svg.includes('>JUN<') && svg.includes('>15<') && svg.includes('>2025<'));
});
