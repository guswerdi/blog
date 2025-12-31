import Hero from '@/app/components/Hero';
import BentoGrid from '@/app/components/BentoGrid';
import TrendingNow from '@/app/components/TrendingNow';
import Marquee from '@/app/components/Marquee';
import EditorsNote from '@/app/components/EditorsNote';
import NewsletterFooter from '@/app/components/NewsletterFooter';
import { Reveal } from '@/app/components/Reveal';
import { getAllPosts } from '@/lib/markdown';



export default async function HomePage() {
  // Get posts from Markdown files
  let posts = getAllPosts();

  // DEMO MODE: Duplicate posts to fill the layout (Need 8 total: 5 Bento + 3 Trending)
  const allPosts = [...posts];
  // Since our mock data has exactly 8 posts, this filler logic isn't strictly necessary 
  // if we keep the mock data size, but keeping it for safety/consistency if mock needs expansion
  if (posts.length > 0 && posts.length < 8) {
    const filler = posts[0];
    for (let i = posts.length; i < 8; i++) {
      // Deep clone simple object for safety in loop
      allPosts.push({
        ...filler,
        title: `${filler.title} (Demo ${i + 1})`,
        slug: { current: `${filler.slug.current}-demo-${i}` },
        categories: filler.categories || ['Demo']
      });
    }
  }

  // Split posts: 5 for Bento, 3 for Trending
  const bentoPosts = allPosts.slice(0, 5);
  const trendingPosts = allPosts.slice(5, 8);

  console.log('bentoPosts:', bentoPosts);
  console.log('Is array?', Array.isArray(bentoPosts));


  return (
    <main className="bg-sand min-h-screen relative">
      <div className="noise-overlay" />
      <Hero />

      {/* Marquee Navigation Section */}
      <Reveal delay={0.1}>
        <Marquee />
      </Reveal>

      {/* Editor's Note Section */}
      <Reveal delay={0.2}>
        <EditorsNote />
      </Reveal>

      {/* Bento Grid Featured Section */}
      <section className="py-24 px-4 md:px-8 bg-jungle text-sand">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 px-2">
              <h2 className="text-5xl md:text-7xl font-playfair text-sand leading-none">
                Latest <br /> <span className="italic font-light text-terracotta">Stories</span>
              </h2>
              <p className="max-w-xs text-right text-sand/60 mt-4 md:mt-0">
                Discover the untold stories of the Island of Gods. Curated for the discerning traveler.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <BentoGrid posts={bentoPosts} />
          </Reveal>
        </div>
      </section>

      {/* Trending / Styles Section */}
      {trendingPosts.length > 0 && (
        <section className="py-24 px-4 md:px-8 bg-sand text-slate-800">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="flex items-end justify-between mb-16 border-b border-terracotta/30 pb-6">
                <h2 className="text-4xl md:text-6xl font-playfair leading-none">
                  Trending <span className="italic text-terracotta">Now</span>
                </h2>
                <a href="#" className="hidden md:block uppercase text-xs font-bold tracking-widest hover:text-terracotta transition-colors">View All</a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <TrendingNow posts={trendingPosts} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Quote / Transition Section */}
      <section className="py-32 bg-sand text-jungle text-center px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="max-w-4xl mx-auto">
              <p className="text-3xl md:text-5xl font-playfair leading-tight italic">
                "Bali is not just a place, it's a mood, an aspiration, a tropical state of mind."
              </p>
              <div className="w-16 h-[1px] bg-terracotta mx-auto mt-8" />
            </div>
          </Reveal>
        </div>
      </section>

      <NewsletterFooter />
    </main>
  );
}
