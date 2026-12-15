// Every drawn picture becomes a static .svg file at build time, so pages can lazy-load them with <img>.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getMilestones, sideDay } from '../../lib/content';
import { renderScene } from '../../lib/scene/scene';
import { MOODS, PROPS, SCREENS, type SceneRecipe } from '../../lib/vocab';

const DEMO_DAY = new Date('2025-06-15T00:00:00Z');

export const getStaticPaths = (async () => {
  const paths: { params: { name: string }; props: { svg: string } }[] = [];
  const add = (name: string, recipe: SceneRecipe, day: Date, title: string) =>
    paths.push({ params: { name }, props: { svg: renderScene(recipe, day, title) } });

  for (const m of await getMilestones()) {
    for (const side of ['before', 'after'] as const) {
      const s = m.data[side];
      if (s.scene) add(`${m.id}-${side}`, s.scene, sideDay(m, side), s.alt ?? m.data.title);
    }
  }
  // Demos for the /scenes gallery.
  for (const screen of SCREENS) add(`demo-screen-${screen}`, { screen, clock: '10:10', mood: 'focused' }, DEMO_DAY, screen);
  for (const prop of PROPS) add(`demo-prop-${prop}`, { screen: 'chat', clock: '18:30', mood: 'relaxed', props: [prop], headline: 'Your headline here' }, DEMO_DAY, prop);
  for (const mood of MOODS) add(`demo-mood-${mood}`, { screen: 'ide', clock: '02:14', mood }, DEMO_DAY, mood);
  add('demo-device-phone', { screen: 'voice', device: 'phone', clock: '21:00', mood: 'amazed' }, DEMO_DAY, 'device: phone');
  add('demo-robots', { screen: 'agents-grid', clock: '15:00', mood: 'relaxed', robots: 6 }, DEMO_DAY, 'robots: 6');
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
