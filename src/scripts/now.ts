// Keeps the parts that depend on today right, without a new build.
import { howLong, percent, place, years } from '../lib/dates.ts';

function dates() {
  document.querySelectorAll<HTMLElement>('.chart [data-from]').forEach((el) => {
    const from = place(el.dataset.from!);
    el.style.setProperty('--from', percent(from));
    if (el.dataset.to) el.style.setProperty('--to', percent(place(el.dataset.to)));
    if (el.closest('.years')) el.hidden = from > 100;
  });
  document.querySelectorAll<HTMLElement>('[data-since]').forEach((el) => (el.textContent = howLong(el.dataset.since!)));
  document.querySelectorAll<HTMLElement>('[data-years]').forEach((el) => (el.textContent = years(el.dataset.years!)));
}
dates();
document.addEventListener('visibilitychange', () => document.hidden || dates());

const opened = performance.timeOrigin;
const boxes = (['h', 'm', 's'] as const).map((k) => document.querySelector<HTMLElement>(`[data-count="${k}"]`));
const clock = document.querySelector<HTMLElement>('[data-clock]');
const local = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const two = (n: number) => String(n).padStart(2, '0');
const put = (el: HTMLElement | null, text: string) => el && el.textContent !== text && (el.textContent = text);

function tick() {
  const s = Math.max(0, Math.floor((Date.now() - opened) / 1000));
  [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].forEach((n, i) => put(boxes[i], two(n)));
  put(clock, `${local.format(new Date())}, India`);
}
if (boxes[0] || clock) {
  tick();
  setInterval(tick, 1000);
}
