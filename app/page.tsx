import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import Image from 'next/image';
import {
  Droplets,
  Shield,
  Sparkles,
  Gem,
  ArrowRight,
  Star,
} from 'lucide-react';
import { DEFAULT_SITE_URL, getSiteUrl } from '@/lib/server/site-url';
import { getHomeBannerSettings } from '@/lib/server/app-settings';
import { getCategories } from '@/lib/api/home';
import { getProducts } from '@/lib/api/product';
import { HomeHeroCarousel } from '@/components/home/HomeHeroCarousel';
import { ProductCard } from '@/components/product/ProductCard';

export const dynamic = 'force-dynamic';

const SITE_URL = getSiteUrl() || DEFAULT_SITE_URL;

export const metadata: Metadata = {
  title: {
    absolute: 'Lily Luxora — Rich, Distinctive, Regal Demi-Fine Jewellery',
  },
  description:
    '18K PVD Gold-Plated, Stainless Steel, Waterproof & Anti-Tarnish Demi-Fine Jewellery. Necklaces, earrings, bracelets and cuffs crafted for everyday luxury.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Lily Luxora — Everyday Elegance, Made to Last',
    description:
      '18K PVD Gold-Plated, Stainless Steel, Waterproof & Anti-Tarnish Jewellery.',
    url: '/',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Lily Luxora',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-v2.png`,
  sameAs: ['https://www.instagram.com/lilyluxora'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer concierge',
      availableLanguage: ['English', 'Malayalam', 'Hindi'],
    },
  ],
};

const REVIEWS = [
  {
    id: 1,
    name: 'Anjali S.',
    quote: 'The quality is amazing! Totally waterproof and still looks brand new after months of wear.',
  },
  {
    id: 2,
    name: 'Meera K.',
    quote: 'Elegant, lightweight and perfect for everyday luxury. The gold finish is truly regal!',
  },
  {
    id: 3,
    name: 'Riya P.',
    quote: 'Beautiful collection and super fast Pan-India delivery. Lily Luxora is my go-to!',
  },
];

const GALLERY_POSTS = [
  {
    id: 1,
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113218.jpg.jpg',
    alt: 'Lily Luxora 18K PVD gold demi-fine jewellery flatlay',
  },
  {
    id: 2,
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113317.jpg.jpg',
    alt: 'Lily Luxora pavé charm pendant necklaces',
  },
  {
    id: 3,
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113334.jpg.jpg',
    alt: 'Lily Luxora layered waterproof gold chains',
  },
  {
    id: 4,
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113451.jpg.jpg',
    alt: 'Lily Luxora dual-band gemstone gold cuff bracelet',
  },
];

function SectionHeader({
  title,
  rightAction,
}: {
  title: string;
  rightAction?: React.ReactNode;
}) {
  return (
    <div className="relative flex items-center justify-center my-3 sm:my-5">
      <div className="flex items-center gap-3 sm:gap-4 text-center">
        <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-r from-transparent via-[#B99A64] to-[#B99A64]" />
        <h2 className="font-heading text-xl sm:text-[28px] lg:text-[32px] font-normal text-[#271D1E] tracking-tight">
          {title}
        </h2>
        <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-l from-transparent via-[#B99A64] to-[#B99A64]" />
      </div>
      {rightAction && (
        <div className="hidden sm:block sm:absolute right-0 top-1/2 -translate-y-1/2">
          {rightAction}
        </div>
      )}
    </div>
  );
}

export default async function Home() {
  const [bannerSettings, categories, products] = await Promise.all([
    getHomeBannerSettings(),
    getCategories(),
    getProducts(),
  ]);

  const topCategories = categories.slice(0, 3);
  const collectionCards = [
    ...topCategories.map((cat) => ({
      name: cat.name,
      href: `/category/${cat.slug}`,
      image: cat.image,
    })),
    {
      name: 'Under ₹1,799',
      href: '/products?maxPrice=1799',
      image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113334.jpg.jpg',
    },
  ].slice(0, 4);

  const bestsellers = products.slice(0, 8);
  const storyImage =
    bannerSettings.promiseImageUrl &&
    bannerSettings.promiseImageUrl !== '/images/placeholders/brand-story.svg'
      ? bannerSettings.promiseImageUrl
      : 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113334.jpg.jpg';

  return (
    <>
      <Script
        id="org-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <main className="w-full bg-[#F9F7F0] text-[#271D1E] overflow-x-clip">
        {/* ─── 1. REGAL EDITORIAL SPLIT HERO ─────────────────────────── */}
        <HomeHeroCarousel slides={bannerSettings.slides} />

        {/* ─── 2. SHOP BY CATEGORY (CRISP 1:1 SQUARE PHOTO SHAPE + OLD UI) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 pt-7 sm:pt-10 pb-3">
          <SectionHeader title="Shop by Category" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-5">
            {collectionCards.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-start min-w-0 rounded-2xl bg-white border border-[#B99A64]/40 p-2 sm:p-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#863D46]/55 hover:shadow-sm"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#E8D7CC]/45 border border-[#B99A64]/25">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 font-heading text-sm sm:text-[17px] text-[#271D1E] group-hover:text-[#863D46] transition-colors">
                  <span>{cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#863D46] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── 3. BRAND BENEFITS STRIP ───────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 py-5 sm:py-6">
          <div className="rounded-2xl bg-[#E8D7CC]/75 border border-[#B99A64]/50 px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 shadow-xs">
            <div className="flex items-center gap-3">
              <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-[#863D46] stroke-[1.6] shrink-0" />
              <div className="flex flex-col">
                <span className="font-sans text-xs sm:text-[13px] font-semibold text-[#271D1E]">
                  Waterproof
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#5D4A4B]">
                  Wear it every day
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-[#863D46] stroke-[1.6] shrink-0" />
              <div className="flex flex-col">
                <span className="font-sans text-xs sm:text-[13px] font-semibold text-[#271D1E]">
                  Anti-Tarnish
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#5D4A4B]">
                  Long-lasting shine
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#863D46] stroke-[1.6] shrink-0" />
              <div className="flex flex-col">
                <span className="font-sans text-xs sm:text-[13px] font-semibold text-[#271D1E]">
                  18K PVD Gold-Plated
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#5D4A4B]">
                  Premium durable finish
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Gem className="w-5 h-5 sm:w-6 sm:h-6 text-[#863D46] stroke-[1.6] shrink-0" />
              <div className="flex flex-col">
                <span className="font-sans text-xs sm:text-[13px] font-semibold text-[#271D1E]">
                  Stainless Steel
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#5D4A4B]">
                  Hypoallergenic 316L base
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 4. BESTSELLERS / FEATURED COLLECTION (SQUARE PRODUCT IMAGES + OLD UI FUSION) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 pt-4 sm:pt-6 pb-4">
          <SectionHeader
            title="Bestsellers"
            rightAction={
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#863D46] hover:text-[#561E26] transition-colors underline underline-offset-4"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-7 sm:gap-5 mt-5">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 flex justify-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-7 py-2.5 text-xs font-sans font-semibold uppercase tracking-[0.14em]"
            >
              <span>View All Jewellery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* ─── 5. NEW ARRIVALS CAMPAIGN BANNER ────────────────────────── */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 py-6 sm:py-8">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center overflow-hidden rounded-2xl bg-[#E8D7CC]/80 border border-[#B99A64]/45 shadow-xs">
            <div className="md:col-span-6 relative aspect-square sm:aspect-[4/3] w-full h-full">
              <Image
                src={storyImage}
                alt={bannerSettings.promiseTitle}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="md:col-span-6 flex flex-col items-start justify-center p-6 sm:p-10 lg:p-14 space-y-3.5">
              {bannerSettings.promiseKickerText ? (
                <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#863D46]">
                  {bannerSettings.promiseKickerText}
                </span>
              ) : null}
              <h2 className="font-heading text-2xl sm:text-4xl font-normal leading-snug text-[#271D1E]">
                {bannerSettings.promiseTitle}
              </h2>
              {bannerSettings.promiseDescription ? (
                <p className="font-sans text-xs sm:text-sm text-[#5D4A4B] leading-relaxed max-w-md">
                  {bannerSettings.promiseDescription}
                </p>
              ) : null}
              {(bannerSettings.promiseCtaLabel && bannerSettings.promiseCtaHref) ||
              (bannerSettings.promiseSecondaryCtaLabel && bannerSettings.promiseSecondaryCtaHref) ? (
                <div className="pt-2 flex flex-wrap gap-3">
                  {bannerSettings.promiseCtaLabel && bannerSettings.promiseCtaHref ? (
                    <Link
                      href={bannerSettings.promiseCtaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-7 py-3 text-xs font-sans font-semibold uppercase tracking-[0.14em] transition-all shadow-sm"
                    >
                      <span>{bannerSettings.promiseCtaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : null}
                  {bannerSettings.promiseSecondaryCtaLabel && bannerSettings.promiseSecondaryCtaHref ? (
                    <Link
                      href={bannerSettings.promiseSecondaryCtaHref}
                      className="inline-flex items-center rounded-full border border-[#B99A64] bg-[#F9F7F0]/80 hover:bg-[#F9F7F0] text-[#271D1E] px-6 py-3 text-xs font-sans font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      {bannerSettings.promiseSecondaryCtaLabel}
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* ─── 6. CUSTOMER REVIEWS (LOVED BY OUR CUSTOMERS) ───────────── */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 pt-4 pb-6">
          <SectionHeader title="Loved by Our Customers" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-5">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between gap-3 rounded-2xl bg-white border border-[#B99A64]/40 p-5 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-0.5 text-[#B99A64]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#271D1E] leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#863D46]">
                  — {rev.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 7. INSTAGRAM GALLERY (AS SEEN ON INSTAGRAM) ─────────────── */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-12 pt-4 pb-10">
          <SectionHeader
            title="As Seen on Instagram"
            rightAction={
              <a
                href="https://www.instagram.com/lilyluxora/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#863D46] hover:text-[#561E26] transition-colors underline underline-offset-4"
              >
                <span>@lilyluxora</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            }
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-5">
            {GALLERY_POSTS.map((item) => (
              <a
                key={item.id}
                href="https://www.instagram.com/lilyluxora/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-[#E8D7CC]/45 border border-[#B99A64]/40 shadow-xs block"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
