import type { Metadata, Viewport } from 'next';
import { site, socials } from '@/config/site';
import { ContactProvider } from '@/components/ContactModal';
import DotField from '@/components/DotField';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
// Self-hosted fonts (no request to Google at build or run time). Latin subset, only the weights used.
import '@fontsource/gelasio/latin-400.css';
import '@fontsource/gelasio/latin-400-italic.css';
import '@fontsource/gelasio/latin-600.css';
import '@fontsource/hanken-grotesk/latin-400.css';
import '@fontsource/hanken-grotesk/latin-500.css';
import '@fontsource/hanken-grotesk/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './globals.css';

const description = site.description;

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.name, template: `%s · ${site.name}` },
  description,
  authors: [{ name: site.name }],
  openGraph: {
    type: 'profile',
    title: site.name,
    description,
    images: [{ url: '/img/profile.jpg', width: 480, height: 480, alt: `Portrait of ${site.name}` }],
  },
  twitter: { card: 'summary', title: site.name, description },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f2ec' },
    { media: '(prefers-color-scheme: dark)', color: '#161513' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // lets the safe-area insets in globals.css apply on notched phones
};

// Runs before the page paints: saved choice first, otherwise the system setting. Prevents a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  description,
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.school },
  sameAs: socials.filter((s) => s.href.startsWith('http')).map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ContactProvider>
          <a
            href="#main"
            className="sr-only z-[60] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Loader />
          <DotField />
          <Nav />
          <main id="main" className="relative z-10">
            {children}
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
        </ContactProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
