// The checklist at the top of the page, see SparelingSet.astro.
const set = document.querySelector<HTMLElement>('.spareling-set');
if (set) {
  const toys = [...set.querySelectorAll<HTMLButtonElement>('.toys button')];
  const put = (q: string, text: string) => (set.querySelector(q)!.textContent = text);
  toys.forEach((toy) =>
    toy.addEventListener('click', () => {
      toy.setAttribute('aria-pressed', String(toy.getAttribute('aria-pressed') !== 'true'));
      const have = toys.filter((t) => t.getAttribute('aria-pressed') === 'true').length;
      put('[data-count]', `${have}/${toys.length}`);
      put('[role="status"]', `${have} of ${toys.length} collected`);
      set.querySelector<HTMLElement>('.meter i')!.style.setProperty('--part', String(have / toys.length));
    }),
  );
}
