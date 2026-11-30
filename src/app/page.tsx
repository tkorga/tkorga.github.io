import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import { Experience, JourneyAndBlog, Leadership } from '@/components/Story';
import Work from '@/components/Work';
import { getListedPosts } from '@/lib/blog';

export default function Home() {
  // up to three published articles; the featured upcoming essay fills in until there are three
  const posts = getListedPosts().slice(0, 3);
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <JourneyAndBlog posts={posts} />
      <Leadership />
      <Contact />
    </>
  );
}
