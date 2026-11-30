// "For recruiters" page (/recruiters/). Keep every claim true and, where possible, linked.

export type Proof = {
  name: string; // project or role, shown in bold
  text: string;
  links?: { label: string; href: string }[];
};

export type Area = { title: string; items: Proof[] };

export type Quote = { text: string; name: string; role: string }; // exact words, with their permission

export const recruiters = {
  graduation: 'May 2027',
  degree: 'Computer Science, minor in Mathematics, Whitman College',
  lookingFor: 'Internships and full-time roles',
  start: 'January 2027',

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

  // TODO(Tigistu): add quotes from managers, professors or clients (their exact words, with permission).
  // The section stays hidden while this list is empty.
  quotes: [] as Quote[],
};
