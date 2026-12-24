// <time-since from="2020-12-21">…</time-since> counts up every second, like react-native-duration-counter.
import { daysSince } from '../lib/dates.ts';

class TimeSince extends HTMLElement {
  #timer = 0;
  connectedCallback() {
    const from = this.getAttribute('from')!;
    const daysOnly = this.getAttribute('format') === 'days';
    const tick = () => {
      const { days, clock } = daysSince(from);
      const text = daysOnly ? `${days} days` : `${days} days ${clock}`;
      if (this.textContent !== text) this.textContent = text;
    };
    tick();
    this.#timer = window.setInterval(tick, 1000);
  }
  disconnectedCallback() {
    clearInterval(this.#timer);
  }
}
customElements.define('time-since', TimeSince);
