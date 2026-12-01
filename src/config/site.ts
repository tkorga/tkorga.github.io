// =====================================================================
//  Personal details and links, in one place.
//  Change a value here and every part of the site picks it up.
//  Leave a value as '' to hide it. Never guess: blank is better than wrong.
// =====================================================================

export const site = {
  // Public name everywhere on the site (no middle name).
  name: 'Tigistu Korga',

  greeting: 'Hello, world. I am',

  // The hero statement, in Tigistu's own words. Each string is one line.
  statement: [
    'Fifty miles for an internet connection.',
    'Thousands of miles for an education.',
    'Still connecting the dots.',
  ],

  // About introduction in the hero (the "About" link points here), in Tigistu's own words (Nov 28 2026).
  // One string per paragraph.
  about: [
    'Greetings! I’m Tigistu, a Whitman College senior on a full-stack development journey. My interest extends to both front-end and back-end aspects, always emphasizing clean and maintainable code while adhering to best practices.',
    'Within the tech landscape, my interests span ML/AI, databases, and operating systems, focusing on data optimization and scalability. I thrive on scaling systems and exploring optimization avenues. I am also passionate about applying my tech interests to healthcare.',
    'I bring a versatile skill set, with proficiency in C++, Python, Java, and Fortran. Operating seamlessly in macOS, Linux (EndeavourOS, Arch), and Windows, I’m adaptable to various platforms.',
    'Beyond coding, I’m immersed in the basketball and football world, fervently tracking the latest matches. Hailing from Wolaita, Ethiopia, my diverse cultural roots infuse creativity and open-mindedness into my perspective, empowering me to tackle challenges with flair and innovation.',
  ],

  // Search and link-preview description.
  description:
    'Tigistu Korga, Computer Science senior at Whitman College: ReliefLens, Footluma, AI model evaluation, HCI research and community leadership.',

  school: 'Whitman College',
  location: 'Walla Walla, Washington',

  // Public address, used for link previews and search metadata.
  // Change it here if the site moves to its own domain.
  url: 'https://tkorga.github.io',

  resume: {
    technical: '/files/Tigistu_Korga_Resume_Technical.pdf',
    business: '/files/Tigistu_Korga_Resume_Business.pdf',
  },
} as const;

// ---------------------------------------------------------------------
//  Contact form delivery (Formspree, https://formspree.io).
//  1. Create a free Formspree account with the email that should receive messages.
//  2. Create a form; copy its endpoint, which looks like https://formspree.io/f/abcdwxyz
//  3. Paste it below. The endpoint is meant to be public; it is not a secret key.
//  While this is '', the form says it isn't connected yet and shows the email address instead.
// ---------------------------------------------------------------------
export const contactForm = {
  endpoint: 'https://formspree.io/f/xzerlbyv',
};

export const email = 'korgat@whitman.edu';

// The four icons under the portrait, in this exact order.
// `href: ''` hides the icon. Email opens the contact form instead of a mail app.
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/tigistu/' },
  { id: 'email', label: 'Email', href: 'contact-form' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/tkorga' },
  // TODO(Tigistu): confirm. Taken from the Tjay World site (instagram.com/tigistu_2.0).
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/tigistu_2.0/' },
] as const;

export type SocialId = (typeof socials)[number]['id'];

// Top navigation, then the résumé (opens the PDF in a new tab).
// `section` items scroll on the home page (and jump back to it from other pages); `href` items are pages.
export const nav = [
  { id: 'about', label: 'About', section: 'about' },
  { id: 'blog', label: 'Blog', href: '/blog/' },
  { id: 'recruiters', label: 'For recruiters', href: '/recruiters/' },
] as const;

// Link preview image for LinkedIn, iMessage, Slack, etc. (public/img/share-banner.jpg, 1200×630).
export const shareImage = {
  url: '/img/share-banner.jpg',
  width: 1200,
  height: 630,
  alt: `${site.name}: Computer Science, Whitman College`,
};
