// npm run check:links
// Opens every outside link on the site, and compares the "Updated on" dates on
// Google Play with src/data/site.ts. Exits with an error when a link is dead
// or a date is out of date, so the weekly check on GitHub sends an email about it.
import { person, work } from '../src/data/site.ts';

const links = new Set([
  ...Object.values(person).filter((v) => v.startsWith('https://')),
  ...Object.values(work).flatMap((w) => Object.values(w).filter((v) => typeof v === 'string' && v.startsWith('https://'))),
]);
const headers = { 'user-agent': 'Mozilla/5.0 (link check)', 'accept-language': 'en' };
const get = async (url) => {
  try {
    const res = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(20_000) });
    return { status: res.status, body: await res.text() };
  } catch (e) {
    return { status: 0, body: '', why: e.cause?.code ?? e.name };
  }
};

let dead = 0;
await Promise.all([...links].map(async (url) => {
  let r = await get(url);
  if (r.status === 0 || r.status >= 500) r = await get(url);
  const gone = r.status === 0 || r.status === 404 || r.status === 410;
  // LinkedIn and others turn scripts away. That says nothing about the page.
  const word = gone ? 'DEAD ' : r.status < 400 ? 'ok   ' : 'can’t tell';
  if (gone) dead++;
  console.log(word, r.status || r.why, url);

  const app = Object.values(work).find((w) => w.store === url && w.updated);
  const seen = r.body.match(/Updated on<\/div><div[^>]*>([^<]+)</)?.[1];
  if (app && seen) {
    const now = new Date(`${seen} UTC`).toISOString().slice(0, 10);
    if (now !== app.updated) {
      console.log(`      ${app.name}: Google Play says ${now}, src/data/site.ts says ${app.updated}. Change it there.`);
      process.exitCode = 1;
    }
  } else if (app && r.status === 200) {
    console.log(`      ${app.name}: could not read the date on Google Play. Check it by hand.`);
    process.exitCode = 1;
  }
}));
if (dead) {
  console.error(`\n${dead} dead link${dead > 1 ? 's' : ''}.`);
  process.exit(1);
}
