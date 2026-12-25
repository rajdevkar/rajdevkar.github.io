// Used twice: when the site is built, so the page is right without script,
// and in the browser, so it stays right without a new build.
import { chartStart } from '../data/site.ts';

const DAY = 86_400_000;
const zone = 'Asia/Kolkata';

export const day = (iso: string) => new Date(`${iso}T00:00:00+05:30`);

/** Where a date sits on the chart, as a percentage of the time from its left edge to now. */
export function place(iso: string, now = new Date()) {
  const start = day(chartStart).getTime();
  return ((day(iso).getTime() - start) / (now.getTime() - start)) * 100;
}
export const percent = (n: number) => `${n.toFixed(2)}%`;

function monthsBetween(iso: string, end: Date) {
  const [y, m, d] = iso.split('-').map(Number);
  // India is 5½ hours ahead of UTC all year.
  const [ny, nm, nd] = new Date(end.getTime() + 19_800_000).toISOString().slice(0, 10).split('-').map(Number);
  return Math.max(0, (ny - y) * 12 + (nm - m) - (nd < d ? 1 : 0));
}

/** "5 years 6 months" */
export function howLong(iso: string, end = new Date()) {
  const months = monthsBetween(iso, end);
  const some = (n: number, word: string) => (n ? `${n}\u00a0${word}${n > 1 ? 's' : ''}` : '');
  return [some(Math.floor(months / 12), 'year'), some(months % 12, 'month')].filter(Boolean).join(' ') || 'under a month';
}

/** "2 years" */
export function years(iso: string, end = new Date()) {
  const n = Math.floor(monthsBetween(iso, end) / 12);
  return `${n}\u00a0year${n === 1 ? '' : 's'}`;
}

/** Whole days, and the clock time on top of them. */
export function daysSince(iso: string, now = Date.now()) {
  const ms = Math.max(0, now - day(iso).getTime());
  const s = Math.floor((ms % DAY) / 1000);
  const two = (n: number) => String(n).padStart(2, '0');
  return {
    days: Math.floor(ms / DAY).toLocaleString('en-IN'),
    clock: `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`,
  };
}

/** "21 December 2020", kept on one line. */
export const longDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: zone }).format(day(iso)).replaceAll(' ', '\u00a0');
export const monthYear = (iso: string, month: 'long' | 'short' = 'long') =>
  new Intl.DateTimeFormat('en-US', { month, year: 'numeric', timeZone: zone }).format(day(iso)).replaceAll(' ', '\u00a0');
