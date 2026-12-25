# rajdevkar.dev

My portfolio: four projects and two apps I am building, with a page each, and a timer that runs on the first page.

Built with [Astro](https://astro.build). Plain CSS, no framework, no tracking. The scripts run the timer, the clock, the counters, the phone menu and the copy button.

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
| Words and pictures for a project or an app | `src/data/projects.ts`, used by the cards and by `/work/<project>` |
| Words on the first page | the section's file in `src/components/` |
| Colours, sizes, layout | `src/styles/global.css` |
| The timer | `src/scripts/timo-dial.ts`, and `timo-surfaces.ts` for the widget and the Live Activity further down the page |
| The picture shown when the site is shared | `scripts/share-card.html`, then save it as `public/og.png` |

The chart, the lengths of time and the number of days are worked out from the dates in `src/data/site.ts`, once at build time and again in the visitor's browser. They stay right without a new build.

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

## Pictures

`ac-ios-*.png` are the App Store screenshots from October 2024. The dashboard is cropped so that no customer's name shows. Keep it that way.

`ac-leads.png`, `ac-tasks.png` and `ac-attendance.png` show the product in late 2026 with demo data. They are normal density and look a little soft on sharp screens. To replace them, take the same views 1560 pixels wide or more, with square corners, and keep the file names. Then change "late 2026" in `src/data/projects.ts`.

`recall-*.png` and `spareling-*.png` are the real screens of the two apps, December 2026, photographed in the iPhone simulator (750 × 1334) with made-up example content. Keep real people, test accounts and other companies' toys out of them.

When Recall or Spareling reaches a store:

1. In `src/data/site.ts`, give it `since`, `updated` and `store`.
2. In `src/data/projects.ts`, change its status, its "coming to" line, `role` and `link`. Then move it from `apps` into the `projects` list itself. If you only take it out of `apps`, its page disappears.
3. Give it a card in `src/components/Work.astro`. The grid in `global.css` is made for four cards.
4. Add it to `src/components/Running.astro`, and to the list and the sentence "Three of the apps" in `src/components/What.astro`.
5. Correct the words in `src/components/Apps.astro`, the description in `src/pages/index.astro` and the first line of this file.

## Fonts

[Mona Sans](https://github.com/github/mona-sans) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), both under the SIL Open Font License, served from this site.
