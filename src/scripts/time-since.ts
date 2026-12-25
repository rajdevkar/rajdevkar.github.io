// <time-since from="2020-12-21" before="for ">since 2020</time-since> counts up every second.
import { daysSince } from '../lib/dates.ts';

class TimeSince extends HTMLElement {
  #timer = 0;
  connectedCallback() {
    const from = this.getAttribute('from')!;
    const before = this.getAttribute('before') ?? '';
    // Each digit of the clock has a box of its own, so the line does not shake.
    const digits = [...'00:00:00'].map((c) => Object.assign(document.createElement(c === ':' ? 'span' : 'i'), { textContent: c }));
    const words = new Text();
    this.replaceChildren(words, ...digits);
    const tick = () => {
      const { days, clock } = daysSince(from);
      const text = `${before}${days} days `;
      if (words.data !== text) words.data = text;
      digits.forEach((el, i) => el.textContent !== clock[i] && (el.textContent = clock[i]));
    };
    tick();
    this.#timer = window.setInterval(tick, 1000);
  }
  disconnectedCallback() {
    clearInterval(this.#timer);
  }
}
customElements.define('time-since', TimeSince);
