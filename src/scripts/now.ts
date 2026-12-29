// The time in India, next to the address at the bottom of the page.
const clock = document.querySelector('[data-clock]');
const local = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const now = () => {
  const text = `${local.format(new Date())}, India`;
  if (clock && clock.textContent !== text) clock.textContent = text;
};
now();
setInterval(now, 1000);
