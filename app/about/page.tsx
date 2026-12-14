import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Droplets, Shield, Sparkles, Gem, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — Everyday Elegance, Made to Last',
  description: 'Learn about Lily Luxora — specializing in waterproof, anti-tarnish 18K PVD gold-plated stainless steel demi-fine jewellery.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Lily Luxora — Demi-Fine Luxury Jewellery',
    description: '18K PVD Gold-Plated, Stainless Steel, Waterproof & Anti-Tarnish Jewellery.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full max-w-5xl mx-auto px-4 md:px-12 pt-16 md:pt-24 pb-12 text-center">
        <span className="text-[#863D46] uppercase tracking-[0.26em] text-xs font-sans font-semibold mb-3 block">
          The Lily Luxora Story
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-normal leading-tight tracking-tight text-[#271D1E] mb-6">
          Rich. Distinctive. Regal.
        </h1>
        <p className="text-sm md:text-base font-sans text-[#5D4A4B] max-w-2xl mx-auto leading-relaxed">
          We founded Lily Luxora with a simple philosophy: fine jewellery aesthetics shouldn’t come with fragile upkeep, and everyday pieces shouldn’t tarnish after a few wears.
        </p>
        <div className="h-[1px] w-24 bg-[#B99A64]/70 mx-auto mt-8" />
      </section>

      {/* Brand Craftsmanship Section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6 text-[#5D4A4B] font-sans text-xs sm:text-sm leading-relaxed">
          <span className="text-[#863D46] text-xs uppercase tracking-[0.2em] font-semibold block">
            Craftsmanship &amp; Technology
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-normal text-[#271D1E] leading-snug">
            Why 18K PVD Gold-Plating Changes Everything
          </h2>
          <p>
            Traditional gold-plated jewellery fades quickly because conventional electroplating leaves a fragile surface film. At <strong className="text-[#271D1E] font-semibold">Lily Luxora</strong>, we utilize <strong className="text-[#271D1E] font-semibold">Physical Vapour Deposition (PVD)</strong> vacuum coating.
          </p>
          <p>
            During PVD coating, genuine 18-karat gold is bonded directly onto medical-grade 316L stainless steel, creating a scratch-resistant finish up to <strong className="text-[#271D1E] font-semibold">10 times stronger</strong> than standard plating.
          </p>
          <p>
            Shower with it, swim, apply perfume, and wear it daily — Lily Luxora keeps its warm regal radiance year after year.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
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

      {/* 4 Pillars Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-16 border-t border-[#B99A64]/40">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[#863D46] uppercase tracking-[0.2em] text-xs font-sans font-semibold block mb-2">
            Our Commitments
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-normal text-[#271D1E]">
            The Four Pillars of Lily Luxora
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-[#B99A64]/40 bg-white p-6 shadow-xs flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#E8D7CC]/75 flex items-center justify-center text-[#863D46] mb-1">
              <Droplets className="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 className="font-heading text-lg font-normal text-[#271D1E]">100% Waterproof</h3>
            <p className="font-sans text-xs text-[#5D4A4B] leading-relaxed">
              Engineered to accompany you everywhere. Safe in water, showers, oceans, and perfume.
            </p>
          </div>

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
              Surgical 316L stainless steel base. 100% nickel-free and lead-free for sensitive skin.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
