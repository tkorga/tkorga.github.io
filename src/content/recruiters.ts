// "For recruiters" page (/recruiters/). Keep every claim true and, where possible, linked.

export type Proof = {
  name: string; // project or role, shown in bold
  text: string;
  links?: { label: string; href: string }[];
};

export type Area = { title: string; items: Proof[] };

export type Quote = { text: string; name: string; role: string }; // exact words, with their permission

export type SkillGroup = { label: string; items: string[] };

export type Faq = { q: string; a: string };

export const recruiters = {
  graduation: 'May 2027',
  degree: 'Computer Science, minor in Mathematics, Whitman College',
  gpa: '3.50/4.00',
  // Booking link; the "Book a call" link shows while this is set.
  bookCall: 'https://calendly.com/tigistukorga/30min',
  lookingFor: 'Internships and full-time roles',
  start: 'January 2027',
  // From the GitHub profile graph (public + private contributions). Fixed number: update it by hand.
  github: { contributions: 204, asOf: 'December 2026', profile: 'https://github.com/tkorga' },

  areas: [
    {
      title: 'Software engineering',
      items: [
        {
          name: 'ReliefLens',
          text: 'a public Python and Streamlit platform for exploring displacement across Ethiopia, released as v1.0.0 with 15 passing tests.',
          links: [
            { label: 'Live platform', href: 'https://relieflens.streamlit.app/' },
            { label: 'Source', href: 'https://github.com/tkorga/relieflens' },
          ],
        },
        {
          name: 'Footluma',
          text: 'a mobile-first Next.js and TypeScript platform with four role-based workspaces for players, coaches, academies and scouts (in development).',
        },
        {
          name: 'Tabitha’s Closet',
          text: 'a garment-tracking prototype for a United Way formalwear program, built on a 3-person team, meeting the client every week.',
        },
        {
          name: 'R.A.W. Platform (internship)',
          text: 'built user authentication and PostgreSQL data models in Node.js for a digital content marketplace.',
        },
      ],
    },
    {
      title: 'AI and machine learning',
      items: [
        {
          name: 'Handshake AI (AI Fellow)',
          text: 'evaluated 500+ AI model responses for accuracy, reasoning and instruction-following; designed 200+ test prompts and documented 300+ model errors.',
        },
        {
          name: 'King County House Price Estimator',
          text: 'linear, gradient-boosting and neural-network models trained on 21,596 home sales: $59,607 average error and R² 0.917 on held-out homes.',
          links: [
            { label: 'Live demo', href: 'https://kc-house-price-estimator.streamlit.app' },
            { label: 'Source', href: 'https://github.com/tkorga/kc-house-price-estimator' },
          ],
        },
        {
          name: 'YouTube Per-Video Sentiment Analysis',
          text: 'audience sentiment with Hugging Face models; defined the API contracts and client/server architecture on a 4-person team.',
        },
      ],
    },
    {
      title: 'Data analysis',
      items: [
        {
          name: 'ReliefLens data',
          text: 'joined 1,206 IOM displacement observations across 122 locations with reference data, with automated validation and data-quality views.',
        },
        {
          name: 'Wirfs-Brock Lab',
          text: 'analyzed 82 hours of audio with Python, Excel and Tableau.',
        },
        {
          name: 'Whitman College (internship)',
          text: 'streamlined content review workflows, cutting manual review time by about 25%.',
        },
      ],
    },
    {
      title: 'Research',
      items: [
        {
          name: 'Wirfs-Brock Lab (HCI)',
          text: 'studied how people organize and retrieve personal audio with 91 participants; designed the survey and interview protocols.',
        },
        {
          name: 'Senior comprehensive exam',
          text: 'Great Distinction on the Computer Science senior comprehensive exam at Whitman.',
        },
      ],
    },
  ] as Area[],

  skills: [
    { label: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS', 'Fortran'] },
    { label: 'Frameworks & ML', items: ['React', 'Next.js', 'Node.js', 'Flask', 'Streamlit', 'Tailwind CSS', 'scikit-learn', 'Hugging Face', 'Pandas'] },
    { label: 'Data & AI', items: ['Model evaluation', 'Prompt engineering', 'Tableau', 'Excel', 'User research'] },
    { label: 'Tools', items: ['Git', 'Docker', 'PostgreSQL', 'REST APIs', 'Jupyter', 'Pytest', 'Figma'] },
    { label: 'Platforms', items: ['macOS', 'Linux (Arch, EndeavourOS)', 'Windows'] },
  ] as SkillGroup[],

  // Only questions with answers Tigistu has given. Add more as they come.
  faq: [
    { q: 'When do you graduate?', a: 'May 2027, in Computer Science with a minor in Mathematics, from Whitman College (GPA 3.50/4.00).' },
    { q: 'When can you start?', a: 'As soon as January 2027.' },
    { q: 'Available for summer 2027?', a: 'Yes.' },
    {
      q: 'What kind of roles are you looking for?',
      a: 'Software engineering, AI/ML, data analyst and research positions.',
    },
    { q: 'Internship or full-time?', a: 'Both. I’m open to internships and full-time roles.' },
    { q: 'Open to relocating?', a: 'Yes, happy to relocate.' },
  ] as Faq[],

  // TODO(Tigistu): add quotes from managers, professors or clients (their exact words, with permission).
  // The section stays hidden while this list is empty.
  quotes: [] as Quote[],
};
