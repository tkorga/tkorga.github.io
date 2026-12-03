// "Latest" list in the hero. Newest first; add new items at the top.
// Keep each item true and dated (month + year). A link is optional.

export type NewsItem = {
  when: string; // e.g. 'Nov 2026'
  text: string;
  link?: { label: string; href: string }; // shown after the text
};

export const news: NewsItem[] = [
  {
    when: 'Dec 2026',
    text: 'Launched the unwritten., a free guide for international students on F-1 visas.',
    link: { label: 'Visit the site', href: 'https://tkorga.github.io/the-unwritten/' },
  },
  {
    when: 'Nov 2026',
    text: 'Launched the King County House Price Estimator, a home-price model that shows an honest range.',
    link: { label: 'Try the demo', href: 'https://kc-house-price-estimator.streamlit.app' },
  },
  {
    when: 'Nov 2026',
    text: 'Released ReliefLens v1.0.0, a public platform for exploring displacement across Ethiopia.',
    link: { label: 'Release notes', href: 'https://github.com/tkorga/relieflens/releases/tag/v1.0.0' },
  },
  {
    when: 'Aug 2026',
    text: 'Became Technical Lead of Google Developer Groups on Campus at Whitman.',
  },
  {
    when: 'Aug 2026',
    text: 'Started building a garment-tracking tool for Tabitha’s Closet on a 3-person team.',
  },
  {
    when: 'Jan 2026',
    text: 'Joined Handshake AI as an AI Fellow, evaluating AI model responses.',
  },
];
