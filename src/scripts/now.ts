// Keeps the parts that depend on today right, without a new build.
import { forDays, howLong, percent, place, years } from '../lib/dates.ts';

const put = (el: Element | null, text: string) => el && el.textContent !== text && (el.textContent = text);
const each = (name: string, text: (iso: string) => string) =>
  document.querySelectorAll<HTMLElement>(`[data-${name}]`).forEach((el) => put(el, text(el.dataset[name]!)));

function dates() {
  document.querySelectorAll<HTMLElement>('.chart [data-from]').forEach((el) => {
    const from = place(el.dataset.from!);
    el.style.setProperty('--from', percent(from));
    if (el.dataset.to) el.style.setProperty('--to', percent(place(el.dataset.to)));
    if (el.closest('.years')) el.hidden = from > 100;
  });
  each('since', howLong);
  each('years', years);
  each('days', forDays);
}

const clock = document.querySelector('[data-clock]');
const local = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const now = () => put(clock, `${local.format(new Date())}, India`);

const all = () => {
  dates();
  now();
};
all();
setInterval(now, 1000);
setInterval(dates, 60_000);
document.addEventListener('visibilitychange', () => document.hidden || all());

// The counter: how long this page has been open. It can be stopped, because it moves on its own.
const [h, m, s, stop] = ['h', 'm', 's', 'stop'].map((k) => document.querySelector(`[data-count="${k}"]`));
if (h && stop) {
  const two = (n: number) => String(n).padStart(2, '0');
  const count = () => {
    const sec = Math.max(0, Math.floor((Date.now() - performance.timeOrigin) / 1000));
    put(h, two(Math.floor(sec / 3600)));
    put(m, two(Math.floor(sec / 60) % 60));
    put(s, two(sec % 60));
  };
  let timer = 0;
  const run = () => {
    count();
    timer = window.setInterval(count, 1000);
  };
  run();
  stop.addEventListener('click', () => {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    } else run();
    put(stop.firstElementChild, timer ? 'Stop' : 'Start');
  });
}
