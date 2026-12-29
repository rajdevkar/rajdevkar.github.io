// The study card at the top of the page, see RecallCard.astro.
interface Card { tag: string; before: string; answer: string; after: string; words: string[] }

const card = document.querySelector<HTMLElement>('.recall-card');
if (card) {
  const cards: Card[] = JSON.parse(card.dataset.cards!);
  const $ = <T extends Element = HTMLElement>(q: string) => card.querySelector<T>(q)!;
  const blank = $('.blank');
  const word = $('[data-blank]');
  const name = $('[data-blank-name]');
  const words = [...card.querySelectorAll<HTMLButtonElement>('.words button')];
  const reward = $('.reward');
  const next = $<HTMLButtonElement>('.reward button');
  const said = $('[role="status"]');
  let at = 0;
  let missed = false;
  let solved = false;
  let clear = 0;

  const empty = () => {
    blank.className = 'blank';
    word.textContent = 'Answer';
  };

  function show(i: number) {
    at = i;
    missed = solved = false;
    const c = cards[at];
    $('.tag').textContent = c.tag;
    $('[data-before]').textContent = c.before;
    $('[data-after]').textContent = c.after === '.' ? '.' : ` ${c.after}`;
    name.textContent = 'blank';
    empty();
    words.forEach((button, n) => {
      button.textContent = c.words[n];
      button.removeAttribute('aria-disabled');
    });
    reward.hidden = true;
    $('.hint').hidden = false;
  }

  function pick(button: HTMLButtonElement) {
    if (solved) return;
    clearTimeout(clear);
    const c = cards[at];
    const picked = button.textContent!;
    word.textContent = picked;
    if (picked !== c.answer) {
      // As in the app: the wrong word shows in red for a moment, then the blank is free again.
      missed = true;
      blank.className = 'blank wrong';
      said.textContent = `Not ${picked}. Try another word.`;
      clear = window.setTimeout(empty, 700);
      return;
    }
    solved = true;
    blank.className = 'blank right';
    name.textContent = c.answer;
    words.forEach((b) => b.setAttribute('aria-disabled', 'true'));
    $('.reward b').textContent = missed ? 'Solved after a wrong pick' : 'Correct';
    $('.reward span').textContent = missed ? '+2 XP · Back in 10 min' : '+10 XP';
    reward.classList.toggle('missed', missed);
    $('[data-icon]').setAttribute('d', missed ? 'M4 4v5h5M4.6 9A8 8 0 1 1 4 13' : 'M4 12.5l5 5L20 6.5');
    $('.hint').hidden = true;
    reward.hidden = false;
    said.textContent = `${$('.reward b').textContent}. ${$('.reward span').textContent}`;
  }

  words.forEach((button) => button.addEventListener('click', () => pick(button)));
  next.addEventListener('click', () => {
    show((at + 1) % cards.length);
    const c = cards[at];
    said.textContent = `${c.tag}. ${c.before} blank${c.after === '.' ? '.' : ` ${c.after}`}`;
    words[0].focus({ preventScroll: true }); // the Next button is gone now
  });
}
