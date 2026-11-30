// Journey, experience, leadership and writing.
// Sources: profile.js and Tigistu's Nov 2026 résumés. Keep it true; blank beats a guess.

export type JourneyStop = { place: string; when: string; text: string };

export const journey: JourneyStop[] = [
  {
    place: 'Rural Ethiopia',
    when: 'Where it began',
    text: 'A curious student who liked working problems out, and was involved in my community through volunteering. I graduated high school as valedictorian while playing varsity and academy soccer.',
  },
  {
    place: 'My first phone',
    when: 'Final year of high school',
    text: 'I didn’t own a phone until my final year of high school. It was a reward for a high score on the national exam.',
  },
  {
    place: 'Fifty miles for an internet connection',
    when: 'Applying to college',
    text: 'With that phone, I traveled fifty miles to find an internet connection and apply to colleges abroad.',
  },
  {
    place: 'EducationUSA, Addis Ababa',
    when: 'Summer 2023',
    text: 'Then I helped others do the same, leading U.S. admissions workshops and mentoring 20+ Ethiopian students.',
  },
  {
    place: 'Whitman College',
    when: 'Walla Walla, Washington',
    text: 'A full-ride scholarship, and the first in my family to study abroad. Computer Science with a minor in Mathematics; Great Distinction on the Computer Science senior comprehensive exam.',
  },
  {
    place: 'Building today',
    when: '2026',
    text: 'Building ReliefLens and Footluma, evaluating AI models at Handshake AI, and leading the technical side of Google Developer Groups at Whitman.',
  },
];

import type { LogoId } from './logos';

// Org mark beside each entry: `logo` for a real logo (see logos.ts), otherwise `mark` initials.
// `featured: true` entries show first; the rest sit behind "See more".
export type OrgMark = { logo?: LogoId; mark: string };

export type Role = OrgMark & {
  title: string;
  org: string;
  when: string;
  kind: 'Engineering' | 'Research' | 'AI' | 'Product';
  points: string[];
  featured?: boolean;
};

export const experience: Role[] = [
  {
    title: 'AI Fellow',
    org: 'Handshake AI',
    logo: 'handshake',
    mark: 'H',
    featured: true,
    when: 'Jan 2026 – now',
    kind: 'AI',
    points: [
      'Evaluated 500+ AI model responses for accuracy, reasoning and instruction-following.',
      'Designed 200+ test prompts to expose failure modes, and documented 300+ model errors against a standard rubric.',
    ],
  },
  {
    title: 'YouTube Per-Video Sentiment Analysis, 4-person team',
    org: 'Whitman Innovation Lab',
    logo: 'youtube',
    mark: 'Y',
    featured: true,
    when: 'Aug 2026 – now',
    kind: 'Product',
    points: [
      'Co-authored the product requirements and software design documents; led roadmap planning on a 4-person team.',
      'Defined the API contracts and client/server architecture, and prototyped comment retrieval through the YouTube Data API.',
    ],
  },
  {
    title: 'Undergraduate Research Assistant',
    org: 'Wirfs-Brock Lab (HCI), Whitman College',
    mark: 'W',
    featured: true,
    when: 'Dec 2024 – Jun 2025',
    kind: 'Research',
    points: [
      'Studied how people organize and retrieve personal audio, with 91 participants.',
      'Designed survey and interview protocols; analyzed 82 hours of audio with Python, Excel and Tableau.',
    ],
  },
  {
    title: 'Communications & Technology Intern',
    org: 'Whitman College',
    mark: 'W',
    when: 'Jan – Dec 2025',
    kind: 'Engineering',
    points: ['Streamlined content review workflows, cutting manual review time by about 25%.'],
  },
  {
    title: 'Software Engineering Intern',
    org: 'R.A.W. Platform (startup, remote)',
    mark: 'R',
    when: 'Apr – Jun 2024',
    kind: 'Engineering',
    points: ['Built user authentication and PostgreSQL data models in Node.js for a digital content marketplace.'],
  },
];

export type Lead = OrgMark & { role: string; org: string; when: string; text: string; featured?: boolean };

export const leadership: Lead[] = [
  {
    role: 'Technical Lead',
    org: 'Google Developer Groups on Campus, Whitman',
    logo: 'google',
    mark: 'G',
    featured: true,
    when: 'Aug 2026 – now',
    text: 'Leads the technical side of the chapter.',
  },
  {
    role: 'Chair',
    org: 'Black Student Union, Whitman College',
    mark: 'B',
    featured: true,
    when: '',
    text: 'Chairs the Black Student Union.',
  },
  {
    role: 'Program Coordinator',
    org: 'EducationUSA, Addis Ababa',
    mark: 'E',
    when: 'Summer 2023',
    text: 'Led U.S. college admissions workshops and one-on-one mentoring for 20+ high-achieving Ethiopian students.',
  },
  {
    role: 'Fellow',
    org: 'ColorStack',
    mark: 'C',
    when: 'Jan 2024 – now',
    text: 'Part of a national network of computer science students and industry professionals.',
  },
  {
    role: 'Alumni Fellow',
    org: 'Aspire Leaders Program',
    mark: 'A',
    when: '',
    text: 'Completed the Aspire Leaders Program.',
  },
];
