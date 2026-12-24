// Every fact on the site lives here. The chart, the headline, the counters and
// the sharing data are all worked out from these dates.
// Dates are YYYY-MM-DD, in Indian time.

export const person = {
  name: 'Raj Devkar',
  role: 'Senior Frontend Developer',
  employer: 'Publicis Groupe',
  intro: 'I build web and mobile apps with React and React Native.',
  place: 'Dombivli, near Mumbai',
  email: 'rajdevkar.6@gmail.com',
  github: 'https://github.com/rajdevkar',
  linkedin: 'https://www.linkedin.com/in/rajdevkar/',
};

// The left edge of the chart.
export const chartStart = '2018-03-01';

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
  ppOil: {
    name: 'P.P. Oil sales app',
    since: '2018-03-01',
    until: '2018-12-01',
  },
} as const;

export interface Job {
  id: string;
  company: string;
  role: string;
  from: string;
  until?: string; // the first day after the job ended; leave out for the current one
  when: string;
  say: string; // finishes the sentence the headline says while the bar is pointed at
  text: string;
}

// Oldest first, as on the chart. The list further down the page is the other way round.
export const jobs: Job[] = [
  {
    id: 'solution-technocity',
    company: 'Solution Technocity',
    role: 'Android Developer',
    from: '2018-03-01',
    until: '2018-12-01',
    when: '2018',
    say: 'from March to November 2018.',
    text: 'I wrote native Android apps in Java.',
  },
  {
    id: 'buildnboost',
    company: 'BuildNBoost',
    role: 'Frontend and React Native Developer',
    from: '2019-01-01',
    until: '2021-11-01',
    when: '2019 to 2021',
    say: 'from January 2019 to November 2021.',
    text: 'I built and shipped mobile apps for clients, including Trans-IT and Floret.',
  },
  {
    id: 'nilede',
    company: 'Nilede Technologies',
    role: 'Team Lead and Senior Full Stack Developer',
    from: '2021-11-01',
    until: '2025-03-01',
    when: '2021 to 2025',
    say: 'from November 2021 to February 2025.',
    text: 'I led a team of 3, built Agency Cloud with them, and worked on key features of a real estate CRM.',
  },
  {
    id: 'publicis',
    company: 'Publicis Groupe',
    role: 'Senior Frontend Developer',
    from: '2025-04-01',
    when: '2025 to now',
    say: 'since April 2025.',
    text: 'I build web and mobile apps with React, React Native and TypeScript, and mentor junior developers.',
  },
];

export const degree = {
  when: '2020',
  school: 'University of Mumbai',
  title: 'B.E. in Information Technology',
};
