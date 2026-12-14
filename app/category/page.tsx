'use client';

import { useEffect, useState } from 'react';
import { getCategories } from '@/lib/api/home';
import type { Category } from '@/lib/api/home';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight } from 'lucide-react';

const FEATURED_CATEGORIES = [
  {
    name: 'Necklaces',
    href: '/category/necklaces',
    description: 'Delicate clover pendants, timeless chains, and layered statement necklaces in 18K PVD gold.',
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113317.jpg.jpg',
  },
  {
    name: 'Earrings',
    href: '/category/earrings',
    description: 'Sculpted hoops, huggies, and sparkling studs crafted for waterproof everyday comfort.',
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113218.jpg.jpg',
  },
  {
    name: 'Bracelets',
    href: '/category/bracelets',
    description: 'Waterproof charm chains, sculpted cuffs, and timeless wrist stacks made to never tarnish.',
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113451.jpg.jpg',
  },
  {
    name: 'Under ₹1,799',
    href: '/products?maxPrice=1799',
    description: 'Curated layering essentials, charm pendants, and signature everyday gifts under ₹1,799.',
    image: 'https://res.cloudinary.com/zivp4yyq/image/upload/f_auto/q_auto/IMG_20261118_113334.jpg.jpg',
  },
];

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-sans text-[#5D4A4B]">
          <Link href="/" className="transition-colors hover:text-[#863D46]">Home</Link>
          <ChevronRight className="w-3 h-3 text-[#B99A64]" />
          <span className="text-[#271D1E] font-medium">Collections</span>
        </nav>

        {/* Page Header */}
        <div className="mb-12 border-b border-[#B99A64]/40 pb-8 text-center max-w-2xl mx-auto">
          <span className="text-[#863D46] uppercase tracking-[0.24em] text-xs font-sans font-semibold mb-2 block">
            Lily Luxora
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-normal tracking-tight text-[#271D1E] mb-3">
            The Collections
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#5D4A4B] leading-relaxed">
            Curated demi-fine jewellery crafted with 18K PVD gold-plated stainless steel. 100% waterproof, anti-tarnish, and hypoallergenic for everyday elegance.
          </p>
        </div>

        {/* 4 Signature Collection Cards with Crisp 1:1 Square Product/Collection Image Shape */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-16">
          {FEATURED_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col min-w-0 rounded-2xl bg-white border border-[#B99A64]/40 p-2.5 sm:p-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#863D46]/55 hover:shadow-sm"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#E8D7CC]/45 border border-[#B99A64]/25">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
              <div className="pt-3 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base sm:text-lg font-normal text-[#271D1E] group-hover:text-[#863D46] transition-colors">
                      {cat.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#863D46] transition-transform group-hover:translate-x-1 shrink-0" />
                  </div>
                  <p className="mt-1 text-[11px] font-sans text-[#5D4A4B] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Dynamic Category List with Subcategories */}
        {categories.length > 0 && (
          <div className="space-y-10 pt-8 border-t border-[#B99A64]/40">
            <h2 className="font-heading text-2xl font-normal text-[#271D1E] text-center">
              Explore All Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-[#B99A64]/40 bg-white p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-heading text-xl font-normal text-[#271D1E]">
                        {cat.name}
                      </h3>
                      <Link
                        href={`/category/${cat.slug}`}
                        className="text-xs font-sans font-semibold text-[#863D46] hover:text-[#561E26] underline underline-offset-4"
                      >
                        Shop All →
                      </Link>
                    </div>

                    {cat.subcategories && cat.subcategories.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {cat.subcategories.map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/category/${sub.slug}`}
                            className="rounded-full border border-[#B99A64]/45 bg-[#F9F7F0] px-3.5 py-1 text-xs font-sans font-medium text-[#271D1E] hover:bg-[#863D46] hover:border-[#863D46] hover:text-[#F9F7F0] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
