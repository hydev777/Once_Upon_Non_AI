import { test } from 'node:test';
import assert from 'node:assert/strict';
import { langOf, switchPath, ui, url } from './i18n.ts';

test('English stays at the root and Spanish lives under /es/', () => {
  assert.equal(url('en', '/world/2026-12/'), '/world/2026-12/');
  assert.equal(url('es', '/world/2026-12/'), '/es/world/2026-12/');
  assert.equal(langOf(undefined), 'en');
  assert.equal(langOf('es'), 'es');
});

test('the language switch points at the same page in the other language', () => {
  assert.equal(switchPath('/', 'es'), '/es/');
  assert.equal(switchPath('/es/', 'en'), '/');
  assert.equal(switchPath('/es', 'en'), '/');
  assert.equal(switchPath('/milestones/2022-11-30-chatgpt/', 'es'), '/es/milestones/2022-11-30-chatgpt/');
  assert.equal(switchPath('/es/milestones/2022-11-30-chatgpt/', 'en'), '/milestones/2022-11-30-chatgpt/');
  assert.equal(switchPath('/es/scenes/', 'es'), '/es/scenes/');
  // a path that only starts with "es" is not Spanish
  assert.equal(switchPath('/escape/', 'en'), '/escape/');
});

test('Spanish has every interface string English has', () => {
  const keys = (o: object): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v).map((s) => `${k}.${s}`) : [k]));
  assert.deepEqual(keys(ui.es).sort(), keys(ui.en).sort());
});

test('Spanish plurals and dates', () => {
  assert.equal(ui.es.breaking(1), '1 cambio disruptivo');
  assert.equal(ui.es.breaking(22), '22 cambios disruptivos');
  assert.equal(ui.es.gap(0), 'el mismo día');
  assert.equal(ui.es.monthShort('dic'), 'Dic');
});
