// The widget and the Live Activity show the timer on the same page, and the buttons work it.
import './timo-dial.ts';
import type { TimoDial, TimoState } from './timo-dial.ts';

const timer = document.querySelector<TimoDial>('#timer');
const all = (name: string) => document.querySelectorAll<HTMLElement>(`[data-timo="${name}"]`);
const steppers = document.querySelectorAll<HTMLButtonElement>('[data-timo-add]');
const write = (name: string, text: string) => all(name).forEach((el) => el.textContent !== text && (el.textContent = text));

let started = false; // since it was last set or ran out, as in the app: Ready, then Focus, then Paused

function show({ time, running, done }: TimoState) {
  if (running) started = true;
  else if (done) started = false;
  write('time', time);
  write('label', running ? 'Focus' : started ? 'Paused' : 'Ready');
  write('state', running ? 'running' : done ? 'done' : started ? 'paused' : 'ready');
  write('toggle', running ? 'Pause' : time === '00:00' ? 'Reset' : 'Play');
  steppers.forEach((b) => (b.disabled = running));
}

timer?.addEventListener('timo', (e) => show((e as CustomEvent<TimoState>).detail));
all('toggle').forEach((button) => button.addEventListener('click', () => timer?.toggle()));
steppers.forEach((button) => button.addEventListener('click', () => timer?.add(Number(button.dataset.timoAdd))));
