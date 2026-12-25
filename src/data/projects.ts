// The words and pictures for the project cards and the project pages.
// Dates and links come from site.ts.
import type { ImageMetadata } from 'astro';
import { work } from './site.ts';
import { longDate, monthYear } from '../lib/dates.ts';
import dashboard from '../assets/work/ac-ios-dashboard.png';
import signin from '../assets/work/ac-ios-signin.png';
import leads from '../assets/work/ac-leads.png';
import tasks from '../assets/work/ac-tasks.png';
import attendance from '../assets/work/ac-attendance.png';
import subjects from '../assets/work/floret-subjects.png';
import progress from '../assets/work/floret-progress.png';
import batches from '../assets/work/transit-batches.png';
import welcome from '../assets/work/transit-welcome.png';

export interface Picture {
  src: ImageMetadata;
  alt: string;
  cut?: string; // how much of the top to leave out (the phone's status bar), as a share of the width
}

export interface Project {
  slug: 'agency-cloud' | 'timo' | 'floret' | 'trans-it';
  name: string;
  kind: string;
  line: string;
  title: string; // for the browser tab and search results
  pictures: Picture[];
  link: { label: string; href: string };
  more?: { label: string; href: string };
  facts: [label: string, value: string][];
  role: string;
  story: string;
  parts: { name: string; text: string }[];
  later?: { title: string; text: string; pictures: (Picture & { caption: string })[] };
}

const { agencyCloud, timo, floret, transit } = work;

const all = {
  agencyCloud: {
    slug: 'agency-cloud',
    name: agencyCloud.name,
    kind: 'Web and iPhone app for small agencies',
    line: 'Invoices, bills, clients and cash flow in one place, so a small agency knows who owes it money.',
    title: 'Agency Cloud, web and iPhone app',
    pictures: [
      { src: dashboard, alt: 'Agency Cloud on iPhone in 2024. Cards show unpaid, open and overdue amounts for invoices and bills, above a cash flow chart.' },
      { src: signin, cut: '46%', alt: 'Agency Cloud sign-in screen on iPhone, with the blue Agency Cloud wordmark.' },
    ],
    link: { label: 'agencyon.cloud', href: agencyCloud.web },
    more: { label: 'App Store', href: agencyCloud.store },
    facts: [
      ['Built at', 'Nilede Technologies'],
      ['My part', 'Team lead, full stack'],
      ['Runs on', 'Web and iPhone'],
      ['On the App Store since', longDate(agencyCloud.since)],
    ],
    role: 'I led a team of 3 and worked on the web app, the API connections and the iOS app.',
    story: 'A small agency has invoices, bills and clients to keep track of. Agency Cloud keeps them together, on the web and on the phone. I worked on it at Nilede Technologies until early 2025.',
    parts: [
      { name: 'Dashboard', text: 'What clients owe, what the agency owes and what is overdue, with cash flow below.' },
      { name: 'Invoices and bills', text: 'Invoices are sorted into unpaid, draft and all. Each one opens to its items, dates and total.' },
      { name: 'Reports', text: 'Income by category for the period you choose.' },
    ],
    later: {
      title: 'The product today',
      text: 'It has grown since I left. These are its web screens in late 2026, with demo data.',
      pictures: [
        { src: leads, caption: 'Leads', alt: 'Agency Cloud leads board. Deals sit in New, Following up, Interested and Not interested columns, with a value on each.' },
        { src: tasks, caption: 'Tasks', alt: 'Agency Cloud project board for a campaign launch, with tasks in To do, In progress, Review and Done columns.' },
        { src: attendance, caption: 'Attendance', alt: 'Agency Cloud attendance for one day, with counts of present, late and absent people above a list of employees.' },
      ],
    },
  },
  floret: {
    slug: 'floret',
    name: floret.name,
    kind: 'Android app for a design college',
    line: 'Students and teachers follow the syllabus, attendance and submissions from their phones.',
    title: 'Floret College of Designing, Android app',
    pictures: [
      { src: subjects, cut: '10.1%', alt: 'Floret app, list of subjects in the first semester of the Diploma in Fashion Designing.' },
      { src: progress, cut: '10.1%', alt: 'Floret app, one topic of the syllabus, with submissions, notes and finished parts in green.' },
    ],
    link: { label: 'Google Play', href: floret.store },
    facts: [
      ['Built at', 'BuildNBoost'],
      ['Published by', 'Nilede Technologies'],
      ['On Google Play since', longDate(floret.since)],
      ['Last update', longDate(floret.updated)],
    ],
    role: 'I built the app with React Native at BuildNBoost.',
    story: 'The app holds the college’s syllabus, semester by semester, and shows progress topic by topic. It has been downloaded more than 1,000 times from Google Play. Nilede Technologies publishes and updates it now.',
    parts: [
      { name: 'Subjects by semester', text: 'Semesters sit across the top, with their subjects below.' },
      { name: 'Progress in colour', text: 'Finished parts of a topic turn green, so a teacher sees what is left at a glance.' },
      { name: 'Submissions and notes', text: 'Students hand in work and read notes inside the topic they belong to.' },
    ],
  },
  transit: {
    slug: 'trans-it',
    name: transit.name,
    kind: 'Android app for a training institute',
    line: 'Class times, courses and attendance for students and teachers.',
    title: 'Trans-IT Computer Institute, Android app',
    pictures: [
      { src: batches, cut: '8.2%', alt: 'Trans-IT app, batches listed by time of day under a red bar with Batches and Courses tabs.' },
      { src: welcome, cut: '8.2%', alt: 'Trans-IT welcome screen, with the institute’s logo above a drawing of students.' },
    ],
    link: { label: 'Google Play', href: transit.store },
    facts: [
      ['Built at', 'BuildNBoost'],
      ['Published by', 'Nilede Technologies'],
      ['On Google Play since', longDate(transit.since)],
      ['Last update', longDate(transit.updated)],
    ],
    role: 'I built the app with React Native at BuildNBoost.',
    story: 'Trans-IT teaches in batches, groups that meet at a fixed hour. The app keeps the batches, their courses and their attendance in one place. It is the oldest app here that you can still install, with more than 1,000 downloads from Google Play. Nilede Technologies publishes and updates it now.',
    parts: [
      { name: 'Two ways in', text: 'The first screen asks whether you are a student or a teacher.' },
      { name: 'Batches by time', text: 'Batches are listed by hour, and each one opens to its details.' },
      { name: 'Attendance and enquiries', text: 'Staff mark attendance and note new enquiries on the phone.' },
    ],
  },
  timo: {
    slug: 'timo',
    name: timo.name,
    kind: 'My own focus timer',
    line: 'A focus timer you set by scrolling the digits.',
    title: 'Timo, a focus timer for web and phone',
    pictures: [],
    link: { label: 'Open Timo', href: timo.web },
    more: { label: 'Code on GitHub', href: timo.code },
    facts: [
      ['Built by', 'Me, as a side project'],
      ['Made with', 'Expo and React Native'],
      ['Runs on', 'iOS, Android and web'],
      ['Started', monthYear(timo.since)],
    ],
    role: 'It is my own project. One codebase now runs on the web, iPhone and Android.',
    story: 'Scroll the digits to set the time, tap to start. In the app you can also hold to reset. The rest is one settings sheet. The phone versions are not in the app stores, but you can use Timo on the web, or try the timer above.',
    parts: [
      { name: 'It stays awake', text: 'The screen stays on while the timer runs, and your last setting is kept.' },
      { name: 'It tells you', text: 'A sound when time is up, and a notification too on the phone. There are four end sounds, or none.' },
      { name: 'Light or dark', text: 'The page is white with black digits, or the other way round.' },
    ],
  },
} satisfies Record<string, Project>;

export const { agencyCloud: agencyCloudProject, floret: floretProject, transit: transitProject, timo: timoProject } = all;
// In the order the pages lead to each other.
export const projects: Project[] = [all.agencyCloud, all.floret, all.transit, all.timo];
