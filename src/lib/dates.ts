// Used twice: when the site is built, so the page is right without script,
// and in the browser, so it stays right without a new build.
import { chartStart } from '../data/site.ts';

const DAY = 86_400_000;
const zone = 'Asia/Kolkata';

export const day = (iso: string) => new Date(`${iso}T00:00:00+05:30`);

/** Where a date sits on the chart, as a percentage of the time from the first job to now. */
export function place(iso: string, now = new Date()) {
  const start = day(chartStart).getTime();
  return ((day(iso).getTime() - start) / (now.getTime() - start)) * 100;
}
export const percent = (n: number) => `${n.toFixed(2)}%`;

function monthsSince(iso: string, now: Date) {
  const [y, m, d] = iso.split('-').map(Number);
  // India is 5½ hours ahead of UTC all year.
  const [ny, nm, nd] = new Date(now.getTime() + 19_800_000).toISOString().slice(0, 10).split('-').map(Number);
  return Math.max(0, (ny - y) * 12 + (nm - m) - (nd < d ? 1 : 0));
}

/** "5 years and 6 months" */
export function howLong(iso: string, now = new Date()) {
  const months = monthsSince(iso, now);
  const some = (n: number, word: string) => (n ? `${n}\u00a0${word}${n > 1 ? 's' : ''}` : '');
  return [some(Math.floor(months / 12), 'year'), some(months % 12, 'month')].filter(Boolean).join(' and ') || 'less than a month';
}

/** "six years", for the headline. */
export function yearsInWords(iso: string, now = new Date()) {
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
  const n = Math.floor(monthsSince(iso, now) / 12);
  return `${words[n] ?? n} year${n === 1 ? '' : 's'}`;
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

/** A year is written on the scale only while there is room for it before "Today". */
export const yearFits = (at: number) => at >= 0 && at < 91.5;
