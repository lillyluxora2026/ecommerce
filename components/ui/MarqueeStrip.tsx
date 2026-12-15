'use client';

import { ChevronLeft, ChevronRight, Package, Sparkles } from 'lucide-react';
import { useState } from 'react';

const MESSAGES = [
  {
    text: 'Free Shipping on Orders Above ₹999',
    extra: 'Water-Friendly • Anti-Tarnish • 18K PVD Gold-Plated',
  },
  {
    text: 'Complimentary Pan-India Express Delivery',
    extra: 'Hypoallergenic Stainless Steel • 18K PVD Gold-Plated',
  },
];

export function MarqueeStrip() {
  const [index, setIndex] = useState(0);

  const current = MESSAGES[index];

  return (
    <div
      className="w-full bg-[#561E26] text-[#F9F7F0] text-[11px] sm:text-xs font-sans tracking-wide py-2 px-4 border-b border-[#863D46]/40"
      aria-label="Store announcement"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + MESSAGES.length) % MESSAGES.length)}
          className="text-[#F9F7F0]/80 hover:text-white transition-colors p-1 shrink-0"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center px-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-[11px] sm:text-xs">
            <Package className="w-3.5 h-3.5 text-[#B99A64] shrink-0" />
            <span>{current.text}</span>
          </span>
          <span className="hidden sm:inline text-[#B99A64]/70">|</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#F9F7F0]/90 font-normal text-[11px] sm:text-xs">
            <Sparkles className="w-3 h-3 text-[#B99A64] shrink-0" />
            <span>{current.extra}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % MESSAGES.length)}
          className="text-[#F9F7F0]/80 hover:text-white transition-colors p-1 shrink-0"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
