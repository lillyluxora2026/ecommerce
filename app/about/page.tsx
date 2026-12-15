import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, Sparkles, Gem, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Story — Where Art Meets Adornment',
  description:
    'Lily Luxora was founded by women brought together by a shared appreciation for art, history and jewellery — Inspired by Art. Defined by Elegance.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'Our Story — Lily Luxora',
    description:
      'Where Art Meets Adornment. Lily Luxora — Inspired by Art. Defined by Elegance.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full max-w-5xl mx-auto px-4 md:px-12 pt-16 md:pt-24 pb-10 text-center">
        <span className="text-[#863D46] uppercase tracking-[0.26em] text-xs font-sans font-semibold mb-3 block">
          The Lily Luxora Story
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-normal leading-tight tracking-tight text-[#271D1E] mb-5">
          Where Art Meets Adornment.
        </h1>
        <p className="text-sm md:text-base font-sans text-[#5D4A4B] max-w-[60ch] mx-auto leading-[1.6] [text-wrap:pretty]">
          Lily Luxora &mdash; Inspired by Art. Defined by Elegance.
        </p>
        <div className="h-[1px] w-24 bg-[#B99A64]/70 mx-auto mt-8" />
      </section>

      {/* Founders & Artistic Inspiration Section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-5 max-w-[65ch] text-[#5D4A4B] font-sans text-sm sm:text-[15px] leading-[1.7] [text-wrap:pretty]">
          <span className="text-[#863D46] text-xs uppercase tracking-[0.2em] font-semibold block">
            Our Journey
          </span>
          <p>
            Lily Luxora was founded by women brought together by a shared appreciation for art, history and jewellery. What began as a personal fascination with collecting art and jewellery gradually evolved into a creative venture of our own.
          </p>
          <p>
            Drawn to the richness of Renaissance paintings, the intricacy of Indian classical art and the timeless beauty of jewellery, we have always been fascinated by objects that carry a story, reflect craftsmanship and transcend fleeting trends.
          </p>
          <p>
            We envisioned a jewellery brand that brought together our appreciation for timeless aesthetics and the ease of contemporary living.
          </p>
          <p>
            Today, Lily Luxora brings together artistic influences, thoughtful design and modern craftsmanship to create jewellery that feels special yet effortless to wear.
          </p>
          <p>
            Our pieces are designed for those who appreciate the finer details, find beauty in the unconventional and believe that personal style is an art in itself.
          </p>
          <p className="border-l-2 border-[#B99A64] pl-4 font-heading text-base sm:text-lg text-[#561E26] leading-snug">
            Lily Luxora &mdash; Inspired by Art. Defined by Elegance.
          </p>

          <div className="pt-3 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-7 py-3 text-xs font-sans font-semibold uppercase tracking-[0.16em] transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore The Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/category"
              className="rounded-full border border-[#B99A64] hover:border-[#863D46] bg-white text-[#271D1E] px-7 py-3 text-xs font-sans font-semibold uppercase tracking-[0.16em] transition-all"
            >
              View Categories
            </Link>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#E8D7CC]/45 border border-[#B99A64]/45 shadow-sm">
          <Image
            src="https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113451.jpg.jpg"
            alt="Lily Luxora demi-fine jewellery"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* Craftsmanship & Anchored Material Details */}
      <section id="materials" className="max-w-6xl mx-auto px-4 md:px-12 py-12 border-t border-[#B99A64]/40">
        <div className="rounded-2xl border border-[#B99A64]/45 bg-[#E8D7CC]/55 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-3 max-w-[60ch]">
            <span className="text-[#863D46] uppercase tracking-[0.2em] text-xs font-sans font-semibold block">
              Craftsmanship &amp; Technology
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-normal text-[#271D1E]">
              18K PVD Gold-Plating 
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#5D4A4B] leading-[1.65] [text-wrap:pretty]">
            </p>
          </div>
          <div id="care" className="space-y-3 max-w-[60ch] md:border-l md:border-[#B99A64]/40 md:pl-8">
            <span className="text-[#863D46] uppercase tracking-[0.2em] text-xs font-sans font-semibold block">
              Jewellery Care
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-normal text-[#271D1E]">
              Made for Effortless Daily Wear
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#5D4A4B] leading-[1.65] [text-wrap:pretty]">
              Crafted for effortless everyday wear. Wipe gently with a soft dry cloth after wear and store in your Lily Luxora pouch to preserve its golden lustre for years.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pillars Grid */}
      <section id="pillars" className="max-w-6xl mx-auto px-4 md:px-12 py-16 border-t border-[#B99A64]/40">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[#863D46] uppercase tracking-[0.2em] text-xs font-sans font-semibold block mb-2">
            Our Commitments
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-normal text-[#271D1E]">
            The Three Pillars of Lily Luxora
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div className="rounded-2xl border border-[#B99A64]/40 bg-white p-6 shadow-xs flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#E8D7CC]/75 flex items-center justify-center text-[#863D46] mb-1">
              <Shield className="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 className="font-heading text-lg font-normal text-[#271D1E]">Anti-Tarnish</h3>
            <p className="font-sans text-xs text-[#5D4A4B] leading-relaxed">
              No fading or skin discoloration. Long-lasting golden lustre sealed at the molecular level.
            </p>
          </div>

          <div className="rounded-2xl border border-[#B99A64]/40 bg-white p-6 shadow-xs flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#E8D7CC]/75 flex items-center justify-center text-[#863D46] mb-1">
              <Sparkles className="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 className="font-heading text-lg font-normal text-[#271D1E]">18K PVD Gold</h3>
            <p className="font-sans text-xs text-[#5D4A4B] leading-relaxed">
              Genuine 18-karat gold finish deposited in high-vacuum chambers for authentic luxury.
            </p>
          </div>

          <div className="rounded-2xl border border-[#B99A64]/40 bg-white p-6 shadow-xs flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#E8D7CC]/75 flex items-center justify-center text-[#863D46] mb-1">
              <Gem className="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 className="font-heading text-lg font-normal text-[#271D1E]">Hypoallergenic</h3>
            <p className="font-sans text-xs text-[#5D4A4B] leading-relaxed">
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
