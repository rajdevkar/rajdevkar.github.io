# rajdevkar.dev

My portfolio: Recall and Spareling, the two apps I am building, with a small working copy of each on the first page. The apps I built before are a list below them. Every app except P.P. Oil has its own page.

Built with [Astro](https://astro.build). Plain CSS, no framework, no tracking. The scripts run the two working copies, the clock and the phone menu.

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
| Words and pictures for an app | `src/data/projects.ts`, used by the first page and by `/work/<app>` |
| Words on the first page | the section's file in `src/components/` |
| Colours, sizes, layout | `src/styles/global.css` |
| The Recall card at the top | `src/components/RecallCard.astro` for its three questions, `src/scripts/recall-card.ts` for how it works |
| The Spareling checklist at the top | `src/components/SparelingSet.astro` for its toys, `src/scripts/spareling-set.ts` for how it works |
| The picture shown when the site is shared | `scripts/share-card.html`, then save it as `public/og.png` |

The two working copies follow the apps: Recall's words, points and colours, and Spareling's drawings and colours. When the apps change, change them here too.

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

`recall-*.png` and `spareling-*.png` are screenshots of the two apps running on their test servers, December 2026. They come from the iPhone 17 Pro simulator (1206 × 2622), with example cards and toys in them. To replace one, take the same view on the same phone and keep the file name. Keep real people, email addresses and other companies’ toys out of them, and the parts that only testers see: Recall’s blue feedback button and Spareling’s yellow DEV tab.

When Recall or Spareling reaches a store:

1. In `src/data/site.ts`, give it `store`, `since` and `updated`.
2. In `src/data/projects.ts`, change its status, its "coming to" line, `when`, `role`, `link` and `more`. Leave it in `apps`, so it keeps its section on the first page.
3. In `src/pages/work/[slug].astro`, `isNew` stands for "not out yet". Change it to look at `store`.
4. Correct the headline in `src/components/Hero.astro`, the description in `src/pages/index.astro` and the first line of this file, if they no longer fit.

## Fonts

[Mona Sans](https://github.com/github/mona-sans), [Inter](https://github.com/rsms/inter) and [Geist](https://github.com/vercel/geist-font), all under the SIL Open Font License, served from this site. Inter and Geist are the typefaces of Recall and Spareling and are used only for the two working copies.
