// The words and pictures for the first page and the project pages.
// Dates and links come from site.ts.
import type { ImageMetadata } from 'astro';
import { work } from './site.ts';
import { longDate } from '../lib/dates.ts';
import dashboard from '../assets/work/ac-ios-dashboard.png';
import signin from '../assets/work/ac-ios-signin.png';
import leads from '../assets/work/ac-leads.png';
import tasks from '../assets/work/ac-tasks.png';
import attendance from '../assets/work/ac-attendance.png';
import subjects from '../assets/work/floret-subjects.png';
import progress from '../assets/work/floret-progress.png';
import batches from '../assets/work/transit-batches.png';
import welcome from '../assets/work/transit-welcome.png';
import recallFeed from '../assets/work/recall-feed.png';
import recallCreate from '../assets/work/recall-create.png';
import recallPuzzle from '../assets/work/recall-puzzle.png';
import recallToday from '../assets/work/recall-today.png';
import recallLibrary from '../assets/work/recall-library.png';
import recallQuiz from '../assets/work/recall-quiz.png';
import sparelingSet from '../assets/work/spareling-set.png';
import sparelingSwap from '../assets/work/spareling-swap.png';
import sparelingChat from '../assets/work/spareling-chat.png';
import sparelingFriend from '../assets/work/spareling-friend.png';
import sparelingCollections from '../assets/work/spareling-collections.png';
import sparelingMissing from '../assets/work/spareling-missing.png';

export interface Picture {
  src: ImageMetadata;
  alt: string;
  cut?: string; // how much of the top to leave out (the phone's status bar), as a share of the width
}

export interface Project {
  slug: 'agency-cloud' | 'floret' | 'trans-it' | 'recall' | 'spareling';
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
  when?: string; // for an app that is not out yet: where things stand
  points?: (Picture & { name: string; text: string })[]; // its three screens on the first page
  screens?: (Picture & { caption: string })[]; // more phone screens for the project page
  later?: { title: string; text: string; pictures: (Picture & { caption: string })[] };
}

const { agencyCloud, floret, transit, recall, spareling } = work;
const bar = '4.3%'; // the status bar of the simulator the app pictures come from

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
  recall: {
    slug: 'recall',
    name: recall.name,
    kind: 'A study app for spare minutes',
    line: 'Turn your notes or a photo of a page into study cards, then answer them one swipe at a time.',
    title: 'Recall, a study app you swipe through',
    pictures: [
      { src: recallFeed, cut: bar, alt: 'A biology card in Recall reads “The mitochondrion is the powerhouse of the cell”. The filled-in word is green, and a note says Correct, 10 XP.' },
      { src: recallCreate, cut: bar, alt: 'Three draft study items in Recall, a card, a quiz and a fact on cells and photosynthesis, ticked and ready above a blue button that says Create 3 items.' },
    ],
    link: { label: 'recall.rajdevkar.dev', href: recall.web },
    more: { label: 'Join the waitlist', href: `${recall.web}/#waitlist` },
    when: 'It is not out yet. Android comes first, and the waitlist is open.',
    points: [
      { src: recallCreate, cut: bar, name: 'Cards from your notes', text: 'Take a photo of a page or paste your notes. AI drafts the cards, and you check them before you keep them.', alt: 'Three draft study items in Recall, a card, a quiz and a fact, ticked and ready above a blue button that says Create 3 items.' },
      { src: recallToday, cut: bar, name: 'A few cards a day', text: 'The goal is five cards a day. A card you miss comes back after 10 minutes, then later each time you get it right.', alt: 'Recall’s sheet for today shows 3 of 5 cards done, a 4-day streak and a blue button to review 6 cards.' },
      { src: recallPuzzle, cut: bar, name: 'Puzzles', text: 'They have a feed of their own, with seven kinds, from small crosswords to word ladders.', alt: 'A biology crossword in Recall with PLANT solved in green, two letters of WATER filled in, and the list of clues below.' },
    ],
    facts: [
      ['Status', 'Not out yet'],
      ['Coming first to', 'Android'],
      ['Made with', 'React Native and Supabase'],
      ['Languages', 'English, Hindi and Marathi'],
    ],
    role: 'I’m building the app, its website and the database behind it.',
    story: 'Recall is for the few minutes you would spend scrolling anyway. One card fills the screen, you answer it, and you swipe on. A card you miss comes back after 10 minutes. Each time you get it right it stays away longer, up to 21 days.',
    parts: [
      { name: 'Cards from your notes', text: 'Take a photo of a page or paste your notes. AI drafts flashcards, facts and quizzes from them, and you check the drafts before you keep them.' },
      { name: 'Puzzles', text: 'They have a feed of their own, with seven kinds, from small crosswords to word ladders.' },
      { name: 'Without internet', text: 'The last cards you loaded still open. Your answers are sent when you are back online.' },
    ],
    screens: [
      { src: recallPuzzle, cut: bar, caption: 'A small crossword', alt: 'A biology crossword in Recall with PLANT solved in green, two letters of WATER filled in, and the list of clues below.' },
      { src: recallToday, cut: bar, caption: 'The goal for today', alt: 'Recall’s sheet for today shows 3 of 5 cards done, a 4-day streak, 8 saved cards and a blue button to review 6 cards.' },
      { src: recallLibrary, cut: bar, caption: 'Your own cards', alt: 'A grid of study cards in a Recall profile, with facts, quizzes and questions on biology, physics, space and geography.' },
      { src: recallQuiz, cut: bar, caption: 'A quiz, in the dark theme', alt: 'A chemistry quiz in Recall’s dark theme asks which gas zinc makes with dilute sulphuric acid. Hydrogen is marked correct in green.' },
    ],
  },
  spareling: {
    slug: 'spareling',
    name: spareling.name,
    kind: 'An app for toy collectors',
    line: 'Tick off the toys you have, see which ones are missing, and swap your spares with friends.',
    title: 'Spareling, an app for toy collectors',
    pictures: [
      { src: sparelingSet, cut: bar, alt: 'The checklist for a set of six toys in Spareling. Three are collected and in colour, three are missing and shown as grey shadows, and a note says one friend has a spare Grumble.' },
      { src: sparelingSwap, cut: bar, alt: 'The Propose a swap screen in Spareling. A Grumble is ticked under You get and a spare Winder under You give, above a Send Proposal button.' },
    ],
    link: { label: 'spareling.vercel.app', href: spareling.web },
    when: 'It is not out yet. It is coming to Google Play, free and without ads.',
    points: [
      { src: sparelingFriend, cut: bar, name: 'Find who has a spare', text: 'Add your friends and see who has a toy you are missing, and which of your spares they need.', alt: 'A friend’s collection in Spareling. A green note names a toy they could part with that you are missing, and one of yours that they are missing, above a grid of their toys.' },
      { src: sparelingSwap, cut: bar, name: 'Propose a swap', text: 'The app suggests which toys to trade. Both collections change only when you have both confirmed the hand-over.', alt: 'The Propose a swap screen in Spareling. A Grumble is ticked under You get and a spare Winder under You give, above a Send Proposal button.' },
      { src: sparelingChat, cut: bar, name: 'Talk it over', text: 'Chat and propose the swap in the same place. The messages are end-to-end encrypted.', alt: 'A chat in Spareling. A friend offers a spare Grumble, you offer your Winder, and a swap card shows both toys with Decline, Counter and Accept buttons.' },
    ],
    facts: [
      ['Status', 'Not out yet'],
      ['Coming to', 'Google Play'],
      ['Made with', 'React Native and Supabase'],
      ['Price', 'Free, without ads'],
    ],
    role: 'I’m building the app, its website and the admin panel for its toy catalogue.',
    story: 'Collectors end up with two of one toy and none of another. Spareling keeps track of both, and shows which friends have a spare of the toy you are missing.',
    parts: [
      { name: 'Checklists', text: 'Pick a set and tap the toys you have. The missing ones stay as grey shadows.' },
      { name: 'Swaps', text: 'The app suggests which toys to trade. Both collections change only when you have both confirmed the hand-over.' },
      { name: 'Chat', text: 'Talk it over and propose the swap in the same place. The messages are end-to-end encrypted.' },
      { name: 'Proof that it is yours', text: 'Write the code from the app on paper and take a photo of it with the toy. Once it is checked, friends see a verified mark.' },
    ],
    screens: [
      { src: sparelingChat, cut: bar, caption: 'Agreeing on a swap', alt: 'A chat in Spareling. A friend offers a spare Grumble, you offer your Winder, and a swap card shows both toys with Decline, Counter and Accept buttons.' },
      { src: sparelingFriend, cut: bar, caption: 'A friend’s collection', alt: 'A friend’s collection in Spareling. A green note names a toy they could part with that you are missing, and one of yours that they are missing, above a grid of their toys.' },
      { src: sparelingCollections, cut: bar, caption: 'All your sets', alt: 'The Collections screen in Spareling, with a search field and a card for one set: three toys side by side, a progress bar and 3 of 6 collected.' },
      { src: sparelingMissing, cut: bar, caption: 'A toy you are missing', alt: 'The sheet for a missing toy in Spareling, a grey shadow called Grumble, with a note that a friend has a spare and a button that says I have this.' },
    ],
  },
} satisfies Record<string, Project>;

export const { agencyCloud: agencyCloudProject, floret: floretProject, transit: transitProject, recall: recallProject, spareling: sparelingProject } = all;
// The apps I am building now. They are not out yet.
export const apps: Project[] = [all.recall, all.spareling];
// In the order the pages lead to each other.
export const projects: Project[] = [...apps, all.agencyCloud, all.floret, all.transit];
