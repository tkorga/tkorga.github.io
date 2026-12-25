// Projects. Every fact here comes from Tigistu's résumé, profile.js or a project README.
// Flagships get the full treatment; the rest are listed under "More projects".

export type Link = { label: string; href: string };

export type Flagship = {
  slug: string;
  index: string;
  title: string;
  kicker: string; // field, shown small above the title
  status: string;
  period: string;
  lede: string; // one sentence that says what it is
  problem: string;
  approach: string;
  impact: string;
  outcomes: string[]; // verified facts only
  stack: string[];
  links: Link[];
  preview:
    { kind: 'image'; src: string; alt: string; width: number; height: number };
  note?: string;
};

export const flagships: Flagship[] = [
  {
    slug: 'relieflens',
    index: '01',
    title: 'ReliefLens',
    kicker: 'Humanitarian data',
    status: 'Released · v1.0.0',
    period: '2026',
    lede: 'A public platform for exploring historical displacement across Ethiopia.',
    problem: 'Ethiopia’s displacement records sit in spreadsheets that are hard to read outside the field.',
    approach:
      'Joined IOM DTM observations with administrative reference data and built map, trend, coverage and data-quality views in Python and Streamlit, with automated validation.',
    impact: 'Anyone can explore the record in a browser. IOM gave written permission to publish it as a public educational dashboard.',
    outcomes: ['1,206 observations, 2017–2024', '122 administrative locations', '15 passing tests', 'Publicly deployed'],
    stack: ['Python', 'Streamlit', 'Pandas', 'PyDeck', 'Pytest'],
    links: [
      { label: 'Live platform', href: 'https://relieflens.streamlit.app/' },
      { label: 'Source', href: 'https://github.com/tkorga/relieflens' },
      { label: 'Release notes', href: 'https://github.com/tkorga/relieflens/releases/tag/v1.0.0' },
    ],
    preview: {
      kind: 'image',
      src: '/img/relieflens-dashboard.jpg',
      alt: 'ReliefLens administrative location map: a dark map of Ethiopia dotted with region and zone markers, beside filters showing 122 administrative locations, above a table of location records',
      width: 1600,
      height: 900,
    },
    note: 'Historical data. Not a real-time monitoring system or an official IOM product.',
  },
  {
    slug: 'footluma',
    index: '02',
    title: 'Footluma',
    kicker: 'Sports technology',
    status: 'In development',
    period: '2026',
    lede: 'Talent exists everywhere. Opportunity doesn’t.',
    problem: 'Players in Ethiopia without a formal academy or highlight videos leave no record a coach or scout can find.',
    approach:
      'A mobile-first platform built around a digital football passport, with separate workspaces for players, coaches, academies and scouts.',
    impact: 'A fair first look for overlooked players. I came up through Ethiopian football academies myself.',
    outcomes: ['Frontend MVP working', 'Four role-based workspaces', 'Search by position and region'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [],
    preview: {
      kind: 'image',
      src: '/img/footluma-home.jpg',
      alt: 'Footluma home page with the headline: Talent exists everywhere. Opportunity doesn’t.',
      width: 1440,
      height: 900,
    },
    note: 'Early stage. Players and academies in the demo are fictional.',
  },
  {
    slug: 'kc-house-estimator',
    index: '03',
    title: 'King County House Price Estimator',
    kicker: 'Machine learning',
    status: 'Live demo',
    period: '2026',
    lede: 'An interactive estimate of a Seattle-area home’s sale price, with an honest range around it.',
    problem: 'Price models often give one confident number with no sign of how wrong it might be.',
    approach:
      'Trained linear, gradient-boosting and neural-network models on 21,596 King County sales, added distance-to-downtown features, and averaged the two best. The demo validates inputs and flags homes unlike the training data.',
    impact: 'Anyone can try it in a browser and see the estimate, a likely range, and where the two models disagree.',
    outcomes: [
      '$59,607 average error on 3,235 held-out homes',
      'R² 0.917',
      '$10.4k better than the linear baseline',
      'Publicly deployed',
    ],
    stack: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    links: [
      { label: 'Live demo', href: 'https://kc-house-price-estimator.streamlit.app' },
      { label: 'Source', href: 'https://github.com/tkorga/kc-house-price-estimator' },
    ],
    preview: {
      kind: 'image',
      src: '/img/kc-house-estimator.jpg',
      alt: 'King County house price estimator: a form for living area, zip code, bedrooms, bathrooms, grade and year built, above an estimated sale price of $600,004 with a likely range of $509,907 to $709,594',
      width: 1600,
      height: 922,
    },
    note: 'Trained on 2014–15 sales. Not an appraisal.',
  },
  {
    slug: 'the-unwritten',
    index: '04',
    title: 'the unwritten.',
    kicker: 'International students',
    status: 'Live',
    period: '2026',
    lede: 'A free site where international students find scholarships worldwide and U.S. internships, research programs and fellowships they can actually apply to.',
    problem: 'International students lose time on postings they can’t take, and the work rules for their visa are spread across government pages.',
    approach:
      'A multi-page static site built by a small Node generator, with no framework. Every listing shows whether international students can apply, the deadline and the official source it was checked against. A Python pipeline collects new scholarships, and a daily GitHub Action opens a pull request with passed deadlines and link checks for review.',
    impact: 'Written from my own experience as an international student from Ethiopia, so the next student starts with the rules and the right places to look.',
    outcomes: [
      '145 scholarships in 30 countries, 79 checked against official pages',
      '119 U.S. internships, research programs and fellowships with eligibility labels',
      '48 employers with USCIS H-1B approval counts',
      'CPT checklist, OPT date calculator and sponsorship guide',
    ],
    stack: ['JavaScript', 'Node.js', 'Python', 'GitHub Actions', 'GitHub Pages'],
    links: [
      { label: 'Visit the site', href: 'https://tkorga.github.io/the-unwritten/' },
      { label: 'Source', href: 'https://github.com/tkorga/the-unwritten' },
    ],
    preview: {
      kind: 'image',
      src: '/img/the-unwritten.jpg',
      alt: 'the unwritten. careers home page: the headline “Your next chapter is still unwritten.” with a search box, a Closing soon list of confirmed deadlines, and counts for scholarships, internships, research programs, fellowships and employers',
      width: 1600,
      height: 900,
    },
    note: 'General guidance, not legal advice.',
  },
];

export type ArchiveItem = {
  title: string;
  field: string;
  period: string;
  status: string;
  summary: string;
  detail?: string;
  href?: string;
};

export const archive: ArchiveItem[] = [
  {
    title: 'Curry Three-Point Clustering',
    field: 'Machine learning · Class project',
    period: 'Dec 2026',
    status: 'Complete',
    summary: 'Clustered 33,024 NBA three-point attempts into four shot types with K-Means, Ward and DBSCAN.',
    detail: 'Stephen Curry takes about three times the league share of off-the-dribble threes and made 46.8% of them.',
    href: 'https://github.com/tkorga/curry-three-point-clustering',
  },
  {
    title: 'Tabitha’s Closet',
    field: 'Community technology',
    period: 'Aug 2026 –',
    status: 'Live',
    summary: 'A live website for a nonprofit formalwear program.',
    detail: 'Built the inventory system and backend on a 3-person team; met the client in person every week.',
    // TODO(Tigistu): add the live URL here as href once you have it.
  },
  {
    title: 'Personal Audio Archives',
    field: 'HCI research · Wirfs-Brock Lab',
    period: 'Dec 2024 – Jun 2025',
    status: 'Research',
    summary: 'How people organize, search and retrieve personal audio collections.',
    detail: 'User research with 91 participants; 82 hours of audio analyzed.',
  },
  {
    title: 'YouTube Per-Video Sentiment Analysis',
    field: 'AI product · Whitman Innovation Lab',
    period: 'Aug 2026 –',
    status: 'In progress',
    summary: 'Audience sentiment for each video, scored with Hugging Face models.',
    detail: 'Co-wrote the requirements and design documents; led roadmap planning on a 4-person team.',
  },
];
