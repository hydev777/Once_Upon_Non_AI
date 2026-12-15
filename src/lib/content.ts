import { getCollection, type CollectionEntry } from 'astro:content';
import { DAY, monthKey } from './timeline';
import type { Lang } from './i18n';

export type Milestone = CollectionEntry<'milestones'>;
export type Side = 'before' | 'after';

export async function getMilestones(lang: Lang = 'en'): Promise<Milestone[]> {
  const all = (await getCollection('milestones')).sort(
    (a, b) => a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id),
  );
  if (lang === 'en') return all;
  const es = new Map((await getCollection('milestonesEs')).map((e) => [e.id, e.data]));
  return all.map((m) => {
    const t = es.get(m.id);
    if (!t) return m; // untranslated: show the English text
    const d = m.data;
    return {
      ...m,
      data: { ...d, title: t.title, summary: t.summary, note: t.note ?? d.note, before: { ...d.before, ...t.before }, after: { ...d.after, ...t.after } },
    };
  });
}

export async function getMetrics(lang: Lang = 'en') {
  const es = lang === 'es';
  return (await getCollection('metrics')).map((m) => ({
    id: m.id,
    ...m.data,
    label: (es && m.data.label_es) || m.data.label,
    points: m.data.points
      .map((p) => ({ ...p, note: (es && p.note_es) || p.note }))
      .sort((a, b) => a.date.getTime() - b.date.getTime()),
  }));
}

/** The day shown on the wall calendar: the day before for "before", the day itself for "after". */
export const sideDay = (m: Milestone, side: Side) => (side === 'before' ? new Date(m.data.date.getTime() - DAY) : m.data.date);

/** The site's "today": the build time, so a weekly rebuild keeps the latest month current. */
export const NOW = new Date();
export const CURRENT_MONTH = monthKey(NOW);

