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
| Words about a project | its file in `src/components/`, and its panel in `src/components/Chart.astro` |
| Colours, sizes, layout | `src/styles/global.css` |
| The timer | `src/scripts/timo-dial.ts` |
| The picture shown when the site is shared | `scripts/share-card.html`, then save it as `public/og.png` |

The chart, the headline and the counters are worked out from the dates in `src/data/site.ts`, once at build time and again in the visitor's browser. They stay right without a new build.

When an app on Google Play gets an update, `npm run check:links` prints the new date. Put it in `src/data/site.ts`.

## Hosting

The site is static. `vercel.json` holds the build settings. The steps below are done by hand, once.

First launch, in the Vercel project `personal-website`:

1. Settings, Git: disconnect `rajdevkar/portfolio` and connect `rajdevkar/rajdevkar.github.io`.
2. Settings, Environments, Production, Branch Tracking: `master`.
3. Leave Root Directory empty.
4. Settings, Domains: make `rajdevkar.dev` redirect permanently to `www.rajdevkar.dev`.
5. Push to `master`, then open www.rajdevkar.dev.

After that, every push to `master` goes live and every pull request gets its own preview address.

`.github/workflows/check.yml` builds every pull request and looks for dead links and old dates once a week. It does not publish anything. GitHub turns the weekly check off after 60 days without a push. Turn it on again under Actions, Check, or run `npm run check:links`.

## Once a year

The chart gets denser as time passes. Look at it at 360, 412, 1024 and 1440 pixels wide. "Solution Technocity" is the first name to run out of room, late in 2027. Point at each bar too: the sentence in the headline must not reach the timer.

## Pictures

The four `ac-*.png` files are normal density and look soft on sharp screens. To replace them, take the same views at double density (2024 pixels wide, 2280 for the invoice strip) and keep the file names. The site makes every smaller size itself. Then change "late 2026" in the captions, in `AgencyCloud.astro` and `Chart.astro`.

## Fonts

[Archivo](https://fonts.google.com/specimen/Archivo) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), both under the SIL Open Font License, served from this site.
