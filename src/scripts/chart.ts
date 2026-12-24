// 1. Work out every bar from real dates and the current day.
// 2. While a bar is pointed at or focused, say its sentence in the headline and show its software.
// 3. Open one bar at a time, keep it where it was pressed, and keep the address in step.
import { howLong, percent, place, yearFits, yearsInWords } from '../lib/dates.ts';
import type { TimoDial } from './timo-dial.ts';

const chart = document.querySelector<HTMLElement>('.chart')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = chart) => [...from.querySelectorAll<T>(q)];

// 1. Positions -------------------------------------------------------------

function draw() {
  const now = new Date();
  for (const el of all('[data-from]')) {
    el.style.setProperty('--from', percent(place(el.dataset.from!, now)));
    if (el.dataset.to) el.style.setProperty('--to', percent(place(el.dataset.to, now)));
  }
  for (const el of all('[data-at]')) {
    const at = place(el.dataset.at!, now);
    el.style.setProperty('--at', percent(at));
    el.closest<HTMLElement>('.row')!.style.setProperty('--late', String(1 - at / 100));
  }
  years(now);
  for (const el of all('[data-since]', document)) el.textContent = howLong(el.dataset.since!, now);
  for (const el of all('[data-years]', document)) el.textContent = yearsInWords(el.dataset.years!, now);
}

// The years move closer together as time passes. Leave out one that would touch the year before it, or "Today".
function years(now = new Date()) {
  const today = chart.querySelector('.years .today')!.getBoundingClientRect();
  let edge = -Infinity;
  for (const el of all('.years [data-from]')) {
    el.hidden = !yearFits(place(el.dataset.from!, now));
    if (el.hidden) continue;
    const box = el.getBoundingClientRect();
    if (box.left < edge + 4 || (today.width && box.right > today.left - 4)) el.hidden = true;
    else edge = box.right;
  }
}
draw();
addEventListener('resize', () => years());
document.fonts.ready.then(() => years());
// A tab left open for days still ends at today.
document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });

// 2. The headline and the corner -------------------------------------------

const headline = document.querySelector<HTMLElement>('.headline')!;
const lines = all('.say span', headline);
const peek = chart.querySelector<HTMLElement>('.peek')!;
let back = 0;

function say(el: HTMLElement) {
  clearTimeout(back);
  const [first, second] = el.dataset.say!.split('|');
  lines[0].textContent = first;
  lines[1].textContent = second.replace('{since}', el.dataset.from ? howLong(el.dataset.from) : '');
  headline.classList.add('saying');
  const any = !chart.querySelector('.row[open]');
  let found = false;
  for (const p of all('[data-for]', peek)) found = p.classList.toggle('on', any && p.dataset.for === el.id) || found;
  peek.classList.toggle('on', found);
}
function hush() {
  clearTimeout(back);
  back = window.setTimeout(() => {
    headline.classList.remove('saying');
    peek.classList.remove('on');
  }, 120);
}
for (const el of all('[data-say]')) {
  const bar = el.querySelector<HTMLElement>('summary') ?? el;
  bar.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') say(el); });
  bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hush(); });
  bar.addEventListener('focus', () => { if (bar.matches(':focus-visible')) say(el); });
  bar.addEventListener('blur', hush);
}

// Two bars do what the software in them does. The timer in the Timo row is set and started there.
// The counter counts this visit. Opening the Timo bar shows the same timer larger, so the time
// carries over, running or not.
const mini = chart.querySelector<TimoDial>('.try timo-dial')!;
const large = chart.querySelector<TimoDial>('#timo timo-dial')!;
function handOver(from: TimoDial, to: TimoDial) {
  if (!from.running && from.total === to.total) return;
  const { running, total } = from;
  from.stop();
  to.stop();
  to.set(total);
  if (running) to.toggle();
}
chart.querySelector<HTMLDetailsElement>('#timo')!.addEventListener('toggle', (e) =>
  (e.target as HTMLDetailsElement).open ? handOver(mini, large) : handOver(large, mini));

const digits = chart.querySelector<HTMLElement>('.tick b')!;
const two = (n: number) => String(n).padStart(2, '0');
function tick() {
  const s = Math.max(0, Math.floor((Date.now() - performance.timeOrigin) / 1000)), h = Math.floor(s / 3600);
  const text = (h ? `${h}:` : '') + `${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  if (digits.textContent !== text) digits.textContent = text;
}
if (calm.matches) digits.parentElement!.hidden = true;
else {
  tick();
  setInterval(tick, 250);
}

// 3. Opening a bar ---------------------------------------------------------

const rows = all<HTMLDetailsElement>('.row');
const address = (hash: string) => history.replaceState(null, '', hash || location.pathname + location.search);

function shut(row: HTMLDetailsElement) {
  row.open = false;
  address('');
}

function open(row: HTMLDetailsElement) {
  const bar = row.querySelector('summary')!;
  const was = bar.getBoundingClientRect().top;
  // Another bar may close above this one. Do that at once, so this one does not move under the pointer.
  for (const other of rows) if (other !== row && other.open) {
    other.classList.add('at-once');
    other.open = false;
    requestAnimationFrame(() => requestAnimationFrame(() => other.classList.remove('at-once')));
  }
  scrollBy({ top: bar.getBoundingClientRect().top - was, behavior: 'instant' });
  peek.classList.remove('on');
  row.open = true;
  address(`#${row.id}`);

  // Bring the opened part into view, without pushing its bar off the top.
  const height = row.querySelector('.panel')!.scrollHeight;
  const box = bar.getBoundingClientRect();
  const need = Math.min(box.bottom + height + 24 - innerHeight, box.top - 12);
  if (need > 0) scrollBy({ top: need, behavior: calm.matches ? 'instant' : 'smooth' });
}

for (const row of rows) {
  const bar = row.querySelector('summary')!;
  bar.addEventListener('click', (e) => {
    e.preventDefault();
    if (row.open) shut(row);
    else open(row);
  });

  const close = Object.assign(document.createElement('button'), { type: 'button', className: 'close', textContent: 'Close' });
  close.setAttribute('aria-label', `Close ${bar.querySelector('.name')!.textContent}`);
  close.addEventListener('click', () => {
    shut(row);
    bar.focus({ preventScroll: true });
  });
  row.querySelector('.panel')!.append(close);
}

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const row = rows.find((r) => r.open);
  const box = row?.querySelector('summary')!.getBoundingClientRect();
  // Not when the reader has scrolled past the bar: that would throw them back up the page.
  if (!row || !box || box.bottom < 0 || box.top > innerHeight) return;
  shut(row);
  row.querySelector('summary')!.focus({ preventScroll: true });
});

function fromAddress() {
  const row = rows.find((r) => `#${r.id}` === location.hash);
  if (row && !row.open) open(row);
}
addEventListener('hashchange', fromAddress);
fromAddress();
