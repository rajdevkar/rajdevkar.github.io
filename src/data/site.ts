// Every date, link and job on the site lives here. The chart, the lengths of time
// and the sharing data are worked out from it. The words about each project are in projects.ts.
// About.astro and What.astro also name a few years and employers in their sentences.
// Dates are YYYY-MM-DD, in Indian time.

export const person = {
  name: 'Raj Devkar',
  role: 'Senior Frontend Developer',
  employer: 'Publicis Groupe',
  place: 'Dombivli, near Mumbai',
  email: 'rajdevkar.6@gmail.com',
  github: 'https://github.com/rajdevkar',
  linkedin: 'https://www.linkedin.com/in/rajdevkar/',
};

// The left edge of the chart.
export const chartStart = '2018-01-01';

export const work = {
  timo: {
    name: 'Timo',
    since: '2026-01-13', // first commit
    web: 'https://pomodoro-red-nine.vercel.app',
    code: 'https://github.com/rajdevkar/pomodoro',
  },
  counter: {
    name: 'react-native-duration-counter',
    since: '2024-11-05', // first version on npm
    code: 'https://github.com/rajdevkar/react-native-duration-counter',
    npm: 'https://www.npmjs.com/package/react-native-duration-counter',
    install: 'npm install react-native-duration-counter',
  },
  agencyCloud: {
    name: 'Agency Cloud',
    since: '2024-11-04', // App Store release
    web: 'https://agencyon.cloud/',
    store: 'https://apps.apple.com/in/app/agency-cloud/id6736517908',
  },
  floret: {
    name: 'Floret College of Designing',
    since: '2021-05-29', // Google Play release
    updated: '2026-09-28', // "Updated on" on Google Play. `npm run check:links` says when this is out of date.
    store: 'https://play.google.com/store/apps/details?id=com.floret',
  },
  transit: {
    name: 'Trans-IT Computer Institute',
    since: '2020-12-21',
    updated: '2026-09-07',
    store: 'https://play.google.com/store/apps/details?id=com.swapnealtechnologies.trans_it',
  },
  recall: {
    name: 'Recall', // not in a store yet, so it has no `since` and no bar in the chart
    web: 'https://recall.rajdevkar.dev',
  },
  spareling: {
    name: 'Spareling', // not in a store yet
    web: 'https://spareling.vercel.app',
  },
  ppOil: {
    name: 'P.P. Oil',
    // The months I worked on it. Whether the app is still used is not known, so the site does not say.
    since: '2018-03-01',
    until: '2018-12-01',
  },
} as const;

export interface Job {
  company: string;
  role: string;
  when: string;
  text: string;
  now?: true; // the current job
}

// Oldest first.
export const jobs: Job[] = [
  {
    company: 'Solution Technocity',
    role: 'Android Developer',
    when: '2018',
    text: 'I wrote native Android apps in Java.',
  },
  {
    company: 'BuildNBoost',
    role: 'Frontend and React Native Developer',
    when: '2019 to 2021',
    text: 'I built and shipped mobile apps for clients, including Trans-IT and Floret.',
  },
  {
    company: 'Nilede Technologies',
    role: 'Team Lead and Senior Full Stack Developer',
    when: '2021 to 2025',
    text: 'I led a team of 3, built Agency Cloud with them, and worked on key features of a real estate CRM.',
  },
  {
    company: 'Publicis Groupe',
    role: 'Senior Frontend Developer',
    when: '2025 to now',
    now: true,
    text: 'I build web and mobile apps with React, React Native and TypeScript, and mentor junior developers.',
  },
];

export const degree = {
  when: '2020',
  school: 'University of Mumbai',
  title: 'B.E. in Information Technology',
};
