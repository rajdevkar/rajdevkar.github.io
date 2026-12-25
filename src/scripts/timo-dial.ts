// <timo-dial minutes="25"></timo-dial>, a working copy of the control in Timo:
// scroll or drag the digits to set, tap to start or pause.
// Add `polite` where people scroll past it: a finger on the digits still scrolls the page, and
// the mouse wheel turns them only after a press on them. Add `autostart` to have it run on arrival.
// Whenever the time or the state changes it sends a `timo` event, see TimoState below.
// Style from outside with --timo-size, --timo-ink, --timo-pill, --timo-hint, --timo-hint-size.

export interface TimoState {
  time: string; // "24:59"
  running: boolean;
  done: boolean;
}

interface Wheel {
  el: HTMLElement;
  faces: HTMLElement[];
  pos: number; // where the digits are now
  target: number; // where they are going
  v: number;
}

const template = `
  <style>
    :host { display: inline-grid; justify-items: center; gap: 18px; --s: var(--timo-size, 80px); color: var(--timo-ink, #fff);
      font-family: 'Space Grotesk Variable', system-ui, sans-serif; -webkit-user-select: none; user-select: none; }
    .pill { display: flex; align-items: center; background: var(--timo-pill, #121212); border-radius: calc(var(--s) * .45);
      padding: calc(var(--s) * .16) calc(var(--s) * .42); cursor: grab; touch-action: none; -webkit-tap-highlight-color: transparent; }
    :host([polite]) .pill { touch-action: pan-y; }
    .pill.drag { cursor: grabbing; }
    .wheel { position: relative; width: calc(var(--s) * 1.28); height: calc(var(--s) * 1.12); overflow: hidden; outline: none; border-radius: 8px; }
    .wheel:focus-visible { box-shadow: inset 0 0 0 3px currentColor; }
    .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .wheel span { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 700; font-size: var(--s); line-height: 1;
      font-variant-numeric: tabular-nums; }
    .colon { display: grid; gap: calc(var(--s) * .24); padding: 0 calc(var(--s) * .16); }
    .running .colon { animation: tick 1.04s ease-in-out infinite alternate; }
    @keyframes tick { to { opacity: .3; } }
    @media (prefers-reduced-motion: reduce) { .running .colon { animation: none; } }
    .colon i { width: calc(var(--s) * .14); height: calc(var(--s) * .14); border-radius: 50%; background: currentColor; }
    @media (forced-colors: active) {
      .pill { border: 2px solid; }
      .colon i { forced-color-adjust: none; background: CanvasText; }
      .wheel:focus-visible { outline: 3px solid Highlight; }
    }
    button { font: 600 var(--timo-hint-size, 16px)/1.3 'Space Grotesk Variable', system-ui, sans-serif; color: var(--timo-hint, #9a9a9a);
      background: none; border: 0; min-height: 44px; padding: 0 16px; cursor: pointer; border-radius: 10px; }
    button:hover { color: var(--timo-ink, #fff); }
    button:focus-visible { outline: 3px solid var(--timo-ink, #fff); outline-offset: 2px; }
  </style>
  <div class="pill" role="group" aria-label="Timo timer">
    <div class="wheel" tabindex="0" role="spinbutton" aria-label="Minutes. Press Enter to start or pause" aria-valuemin="0" aria-valuemax="59"></div>
    <div class="colon" aria-hidden="true"><i></i><i></i></div>
    <div class="wheel" tabindex="0" role="spinbutton" aria-label="Seconds. Press Enter to start or pause" aria-valuemin="0" aria-valuemax="59"></div>
  </div>
  <button type="button"></button>
  <span class="vh" role="status"></span>`;

const wrap = (n: number) => ((Math.round(n) % 60) + 60) % 60;

export class TimoDial extends HTMLElement {
  running = false;
  #done = false;
  #pill!: HTMLElement;
  #button!: HTMLButtonElement;
  #status!: HTMLElement;
  #wheels: Wheel[] = [];
  #calm = matchMedia('(prefers-reduced-motion: reduce)');
  #touch = matchMedia('(pointer: coarse)');
  #ends = 0;
  #timer = 0;
  #wait = 0;
  #auto = true; // may still start on its own
  #asked = false; // someone started it, rather than `autostart`
  #frame = 0;
  // The wheel turns the digits only after the pointer has moved over them on purpose, not from
  // a small jitter. If the page scrolls and the dial ends up under a resting pointer, the page
  // keeps scrolling.
  #armed = false;
  #travel = 0;
  #pressed = false;
  #last = { x: NaN, y: NaN };
  #lastPageScroll = -1e4;

  connectedCallback() {
    if (!this.shadowRoot) this.#build();
    addEventListener('scroll', this.#onPageScroll, { passive: true });
    addEventListener('pointermove', this.#onPointer, { passive: true });
    document.addEventListener('visibilitychange', this.#onSeen);
    this.#onSeen();
  }
  disconnectedCallback() {
    removeEventListener('scroll', this.#onPageScroll);
    removeEventListener('pointermove', this.#onPointer);
    document.removeEventListener('visibilitychange', this.#onSeen);
    clearTimeout(this.#wait);
    this.stop();
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
  }

  // The automatic start waits until the page is really looked at. A tab opened in the background stays at 25:00.
  #onSeen = () => {
    if (!this.#auto || document.hidden || !this.hasAttribute('autostart') || this.#calm.matches) return;
    this.#auto = false;
    this.#wait = window.setTimeout(() => (document.hidden ? (this.#auto = true) : this.#start()), 1600);
  };
  // Any use of the timer ends that.
  #touched() {
    clearTimeout(this.#wait);
    this.#auto = false;
    this.#status.textContent = '';
  }

  get total() {
    return wrap(this.#wheels[0].target) * 60 + wrap(this.#wheels[1].target);
  }

  /** Turn the digits to a number of seconds. */
  set(seconds: number) {
    this.#touched();
    this.#done = false;
    this.#status.textContent = '';
    this.#turnTo(seconds);
    this.#draw();
    this.#label();
  }

  /** Turn the minutes on or back, and say the new time. Nothing happens while it runs, or past either end. */
  add(minutes: number) {
    const to = wrap(this.#wheels[0].target) + minutes;
    if (this.running || to < 0 || to > 59) return;
    this.#nudge(this.#wheels[0], minutes);
    const seconds = this.total % 60;
    this.#status.textContent = `${to} minutes${seconds ? ` ${seconds} seconds` : ''}`;
  }

  /** Start or pause. At zero, go back to 25 minutes. */
  toggle() {
    this.#touched();
    if (this.running) {
      this.stop();
      this.#status.textContent = 'Paused';
      return;
    }
    if (this.#done || !this.total) return this.set(25 * 60);
    this.#asked = true;
    this.#start();
    this.#status.textContent = 'Started';
  }

  #start() {
    this.running = true;
    this.#pill.classList.add('running');
    this.#ends = Date.now() + this.total * 1000;
    this.#timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((this.#ends - Date.now()) / 1000));
      if (left !== this.total) {
        this.#turnTo(left);
        this.#tell();
      }
      if (!left) {
        this.#done = true;
        this.stop();
        if (this.#asked) this.#status.textContent = 'Time is up';
      }
    }, 100);
    this.#label();
  }

  stop() {
    clearInterval(this.#timer);
    this.running = false;
    if (!this.#button) return;
    this.#pill.classList.remove('running');
    this.#status.textContent = '';
    this.#draw();
    this.#label();
  }

  #onPageScroll = () => {
    this.#lastPageScroll = performance.now();
    this.#armed = false;
    this.#travel = 0;
  };
  #onPointer = (e: PointerEvent) => {
    if (!Number.isNaN(this.#last.x)) this.#travel += Math.abs(e.screenX - this.#last.x) + Math.abs(e.screenY - this.#last.y);
    this.#last = { x: e.screenX, y: e.screenY };
    const over = e.composedPath().includes(this.#pill);
    if (!over) this.#pressed = false;
    this.#armed = this.#travel >= 12 && over && (this.#pressed || !this.hasAttribute('polite'));
  };

  #build() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = template;
    this.#pill = root.querySelector<HTMLElement>('.pill')!;
    this.#button = root.querySelector('button')!;
    this.#status = root.querySelector<HTMLElement>('[role=status]')!;
    this.#wheels = [...root.querySelectorAll<HTMLElement>('.wheel')].map((el, i) => {
      const faces = [0, 1].map(() => el.appendChild(document.createElement('span')));
      faces.forEach((face) => face.setAttribute('aria-hidden', 'true'));
      const start = Number(this.getAttribute(i ? 'seconds' : 'minutes') ?? (i ? 0 : 25));
      return { el, faces, pos: start, target: start, v: 0 };
    });
    this.#listen();
    this.#draw();
    this.#label();
  }

  #listen() {
    for (const w of this.#wheels) {
      let left = 0;
      w.el.addEventListener('wheel', (e) => {
        // Leave pinch zoom and sideways swipes to the browser.
        if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (this.running || !this.#armed || performance.now() - this.#lastPageScroll < 250) return;
        e.preventDefault();
        left += e.deltaMode ? e.deltaY * 24 : e.deltaY;
        const step = Math.trunc(left / 24);
        if (step) {
          left -= step * 24;
          this.#nudge(w, step);
        }
      }, { passive: false });
      w.el.addEventListener('keydown', (e) => {
        const step = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key];
        if (step && this.running) return; // the keys scroll the page as usual
        if (step) this.#nudge(w, step);
        else if (e.key === 'Enter' || e.key === ' ') {
          if (!e.repeat) this.toggle();
        }
        else return;
        e.preventDefault();
      });
    }

    let grip: { w?: Wheel; x: number; y: number; last: number; t: number; v: number; moved: boolean; start: number; tapOnly: boolean } | null = null;
    this.#pill.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      const w = this.#wheels.find((x) => e.composedPath().includes(x.el));
      const tapOnly = this.hasAttribute('polite') && e.pointerType === 'touch';
      this.#pressed = true;
      this.#touched();
      grip = { w, x: e.clientX, y: e.clientY, last: e.clientY, t: performance.now(), v: 0, moved: false, start: w?.pos ?? 0, tapOnly };
      if (!tapOnly) this.#pill.setPointerCapture(e.pointerId);
    });
    this.#pill.addEventListener('pointermove', (e) => {
      if (!grip) return;
      if (Math.hypot(e.clientX - grip.x, e.clientY - grip.y) > 6) grip.moved = true;
      if (!grip.moved || !grip.w || grip.tapOnly || this.running) return;
      this.#pill.classList.add('drag');
      const h = grip.w.el.clientHeight, now = performance.now();
      grip.v = 0.7 * grip.v + 0.3 * ((grip.last - e.clientY) / h / Math.max(1, now - grip.t));
      grip.last = e.clientY;
      grip.t = now;
      grip.w.pos = grip.w.target = grip.start + (grip.y - e.clientY) / h;
      this.#done = false;
      this.#draw();
    });
    const drop = (e: PointerEvent) => {
      const g = grip;
      grip = null;
      this.#pill.classList.remove('drag');
      if (!g || e.type === 'pointercancel') {
        if (g?.w && !g.tapOnly && !this.running) this.#nudge(g.w, 0);
        return;
      }
      if (!g.moved) this.toggle();
      else if (g.w && !g.tapOnly && !this.running) {
        // Let go while moving and the digits roll on a little. After a rest they stay where they are.
        const still = this.#calm.matches || performance.now() - g.t > 80;
        g.w.target = Math.round(g.w.pos + (still ? 0 : g.v * 260));
        this.#spin();
        this.#label();
      }
    };
    this.#pill.addEventListener('pointerup', drop);
    this.#pill.addEventListener('pointercancel', drop);
    this.#button.addEventListener('click', () => this.toggle());
  }

  #nudge(w: Wheel, step: number) {
    if (this.running) return;
    this.#touched();
    this.#done = false;
    w.target = Math.round(w.target) + step;
    this.#spin();
    this.#label();
  }

  // Each pair of digits takes the shorter way round.
  #turnTo(seconds: number) {
    [Math.floor(seconds / 60) % 60, seconds % 60].forEach((n, i) => {
      const w = this.#wheels[i];
      let step = n - wrap(w.target);
      if (step > 30) step -= 60;
      if (step < -30) step += 60;
      w.target = Math.round(w.target) + step;
    });
    this.#spin();
  }

  #spin() {
    if (this.#calm.matches) {
      for (const w of this.#wheels) {
        w.pos = w.target;
        w.v = 0;
      }
      return this.#draw();
    }
    if (this.#frame) return;
    let then = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0, now - then) / 1000);
      then = now;
      let busy = false;
      for (const w of this.#wheels) {
        w.v += ((w.target - w.pos) * 260 - w.v * 27) * dt;
        w.pos += w.v * dt;
        if (Math.abs(w.target - w.pos) < 0.002 && Math.abs(w.v) < 0.02) {
          w.pos = w.target;
          w.v = 0;
        } else busy = true;
      }
      this.#draw();
      this.#frame = busy ? requestAnimationFrame(step) : 0;
    };
    this.#frame = requestAnimationFrame(step);
  }

  #draw() {
    for (const w of this.#wheels) {
      const base = Math.floor(w.pos), part = w.pos - base;
      w.faces.forEach((face, k) => {
        face.textContent = String(wrap(base + k)).padStart(2, '0');
        face.style.transform = `translateY(${(k - part) * 100}%)`;
      });
      // While it runs, a screen reader on the seconds would read every one of them out loud. It keeps the
      // value from the moment it arrived there, and hears Started, Paused and Time is up.
      const now = String(wrap(w.target));
      const loud = this.running && w === this.#wheels[1] && w.el.matches(':focus');
      if (!loud && w.el.getAttribute('aria-valuenow') !== now) w.el.setAttribute('aria-valuenow', now);
    }
  }

  #label() {
    for (const w of this.#wheels) w.el.setAttribute('aria-readonly', String(this.running));
    this.#button.textContent = this.running ? 'Tap to pause'
      : this.#done ? 'Done. Tap to set again'
      : !this.total ? 'Tap to set 25 minutes'
      : !this.hasAttribute('polite') ? 'Scroll to set, tap to start'
      : this.#touch.matches ? 'Tap to start'
      : 'Drag to set, tap to start';
    this.#tell();
  }

  #said = '';
  #tell() {
    const two = (n: number) => String(n).padStart(2, '0');
    const detail: TimoState = { time: `${two(Math.floor(this.total / 60))}:${two(this.total % 60)}`, running: this.running, done: this.#done };
    const all = JSON.stringify(detail);
    if (all === this.#said) return;
    this.#said = all;
    this.dispatchEvent(new CustomEvent('timo', { detail, bubbles: true }));
  }
}
customElements.define('timo-dial', TimoDial);
