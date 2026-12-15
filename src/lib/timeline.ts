// Pure date helpers. Everything is UTC so a 2022-11-30 milestone never slips into another month.
export const DAY = 86_400_000;

type Dated = { date: Date };

export const pad = (n: number) => String(n).padStart(2, '0');
export const monthKey = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
export const monthStart = (key: string) => new Date(`${key}-01T00:00:00Z`);

/** First instant of the following month: everything strictly before it "existed" in that month. */
export function monthEnd(key: string): Date {
  const d = monthStart(key);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
}

/** Every month key from start's month to end's month, inclusive. */
export function monthsBetween(start: Date, end: Date): string[] {
  const out: string[] = [];
  const last = monthKey(end);
  for (let key = monthKey(start); ; key = monthKey(monthEnd(key))) {
    out.push(key);
    if (key === last) return out;
  }
}

export const existedBy = <T extends Dated>(items: T[], key: string) => items.filter((m) => m.date < monthEnd(key));
export const comingAfter = <T extends Dated>(items: T[], key: string) => items.filter((m) => m.date >= monthEnd(key));
export const inMonth = <T extends Dated>(items: T[], key: string) => items.filter((m) => monthKey(m.date) === key);

export const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY);

/** Last point dated before `end`, or undefined. Points must be sorted ascending. */
export function lastValue<P extends { date: Date }>(points: P[], end: Date): P | undefined {
  let found: P | undefined;
  for (const p of points) if (p.date < end) found = p;
  return found;
}

/** Milestone counts per calendar quarter, including empty quarters, first to last. */
export function perQuarter(items: Dated[]): { key: string; year: number; count: number }[] {
  if (!items.length) return [];
  const q = (d: Date) => d.getUTCFullYear() * 4 + Math.floor(d.getUTCMonth() / 3);
  const times = items.map((m) => q(m.date));
  const counts = new Map<number, number>();
  for (const t of times) counts.set(t, (counts.get(t) ?? 0) + 1);
  const out = [];
  for (let t = Math.min(...times); t <= Math.max(...times); t++) {
    const year = Math.floor(t / 4);
    out.push({ key: `${year}-Q${(t % 4) + 1}`, year, count: counts.get(t) ?? 0 });
  }
  return out;
}

export const monthLabel = (key: string, locale = 'en-US') =>
  monthStart(key).toLocaleString(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const dateLabel = (d: Date, locale = 'en-US') =>
  d.toLocaleString(locale, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export type MetricFormat = 'count' | 'percent' | 'usd' | 'minutes' | 'tokens';

export function formatValue(format: MetricFormat, v: number): string {
  const compact = (n: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
  switch (format) {
    case 'count': return compact(v);
    case 'percent': return `${Number(v.toFixed(1))}%`;
    case 'usd': return `$${v < 1 ? v.toFixed(2) : Number(v.toFixed(2))}`;
    case 'tokens': return `${compact(v)} tokens`;
    case 'minutes':
      if (v < 1) return `${Math.round(v * 60)} s`;
      if (v < 60) return `${Math.round(v)} min`;
      return `${Number((v / 60).toFixed(v < 600 ? 1 : 0))} h`;
  }
}
