# rajdevkar.dev

My portfolio. One chart shows the software I have built and how long each piece has been running.

Built with [Astro](https://astro.build). Plain CSS, no framework, no tracking. The only script on the page draws the chart, runs the timers and copies the install line.

## Run it

Needs Node 24 (`nvm install` reads the version from `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # type check, then build to dist/
npm run preview      # look at the build
npm run check:links  # find dead links and out-of-date Google Play dates
```

## Change something

| To change | Edit |
| --- | --- |
| A date, link, job or contact detail | `src/data/site.ts` |
| Words about a project | its file in `src/components/` |
| Colours, sizes, layout | `src/styles/global.css` |
| The timer | `src/scripts/timo-dial.ts` |
| The picture shown when the site is shared | `scripts/share-card.html`, then save it as `public/og.png` |

The chart, the headline and the counters are worked out from the dates in `src/data/site.ts`, once at build time and again in the visitor's browser. They stay right without a new build.

When an app on Google Play gets an update, `npm run check:links` prints the new date. Put it in `src/data/site.ts`.

## Hosting

The site is static and hosted on Vercel, set up in `vercel.json`. `.github/workflows/check.yml` builds every pull request and looks for dead links once a week. It does not publish anything.

## Fonts

[Archivo](https://fonts.google.com/specimen/Archivo) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), both under the SIL Open Font License, served from this site.
