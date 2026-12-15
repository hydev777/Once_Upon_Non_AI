import { getCollection, type CollectionEntry } from 'astro:content';
import { DAY, monthKey } from './timeline';

export type Milestone = CollectionEntry<'milestones'>;
export type Side = 'before' | 'after';

export async function getMilestones() {
  return (await getCollection('milestones')).sort(
    (a, b) => a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export async function getMetrics() {
  return (await getCollection('metrics')).map((m) => ({
    id: m.id,
    ...m.data,
    points: [...m.data.points].sort((a, b) => a.date.getTime() - b.date.getTime()),
  }));
}

/** The day shown on the wall calendar: the day before for "before", the day itself for "after". */
export const sideDay = (m: Milestone, side: Side) => (side === 'before' ? new Date(m.data.date.getTime() - DAY) : m.data.date);

/** The site's "today": the build time, so a weekly rebuild keeps the latest month current. */
export const NOW = new Date();
export const CURRENT_MONTH = monthKey(NOW);

export const CATEGORY_LABEL: Record<Milestone['data']['category'], string> = {
  assistant: 'Assistants',
  model: 'Models',
  coding: 'Coding',
  agent: 'Agents',
  media: 'Images, video & voice',
  'open-weights': 'Open weights',
  research: 'Research & science',
  industry: 'Industry & world',
};
