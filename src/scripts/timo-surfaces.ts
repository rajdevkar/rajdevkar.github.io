// The widget and the Live Activity show the timer on the same page, and the button runs it.
import './timo-dial.ts';
import type { TimoDial, TimoState } from './timo-dial.ts';

const timer = document.querySelector<TimoDial>('#timer');
const all = (name: string) => document.querySelectorAll<HTMLElement>(`[data-timo="${name}"]`);
const write = (name: string, text: string) => all(name).forEach((el) => el.textContent !== text && (el.textContent = text));

function show({ time, running, done }: TimoState) {
  write('time', time);
  write('label', running ? 'Focus' : 'Paused');
  write('state', running ? 'running' : done ? 'done' : 'paused');
  write('toggle', running ? 'Pause' : 'Play');
}

timer?.addEventListener('timo', (e) => show((e as CustomEvent<TimoState>).detail));
all('toggle').forEach((button) => button.addEventListener('click', () => timer?.toggle()));
