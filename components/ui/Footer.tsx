'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { AnalyticsPreferencesButton } from './AnalyticsPreferencesButton';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-10 border-t border-[#B99A64]/45 bg-[#E8D7CC] text-[#271D1E]">
      {/* Newsletter Strip */}
      <div className="border-b border-[#B99A64]/40 py-12 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.24em] text-[#561E26] block">
            The Lily Luxora Club
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl text-[#271D1E] font-normal tracking-tight">
            Elevate Your Everyday Jewellery
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#5D4A4B] max-w-xl mx-auto leading-relaxed">
            Subscribe for private collection previews, exclusive secret offers, and styling notes on demi-fine luxury.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto pt-2 flex flex-col sm:flex-row gap-2.5">
            {subscribed ? (
              <div className="w-full py-3 px-4 rounded-xl bg-[#F9F7F0] border border-[#B99A64] text-[#271D1E] flex items-center justify-center gap-2 text-xs font-sans tracking-wide">
                <CheckCircle2 className="h-4 w-4 text-[#863D46]" />
                <span>Thank you for joining. Welcome to Lily Luxora.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[#F9F7F0] border border-[#B99A64] px-4 py-2.5 text-xs font-sans text-[#271D1E] placeholder:text-[#7D686A] focus:outline-none focus:border-[#863D46] transition-colors rounded-xl"
                />
                <button
                  type="submit"
                  className="bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-6 py-2.5 text-xs font-sans font-semibold uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 rounded-xl"
                >
                  <span>Subscribe</span>
                  <Send className="h-3 w-3" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <Image
                src="/logo-v2.png"
                alt="Lily Luxora"
                width={200}
                height={57}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p className="font-sans text-xs sm:text-sm text-[#5D4A4B] max-w-sm leading-relaxed">
              Timeless demi-fine jewellery specialising in 18K PVD gold plating and stainless steel. Waterproof, hypoallergenic, and designed for effortless everyday elegance.
            </p>

            <div className="pt-2 flex flex-col gap-3 font-sans text-xs text-[#271D1E]">
              <a
                href="https://www.instagram.com/lilyluxora"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#863D46] transition-colors w-fit"
              >
                <Instagram className="w-4 h-4 text-[#863D46]" />
                <span className="tracking-wide">@lilyluxora on Instagram</span>
              </a>
              <a
                href="https://wa.me/916282660237"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#863D46] transition-colors w-fit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#863D46]">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                <span className="tracking-wide">+91 62826 60237 (WhatsApp Support)</span>
              </a>
              <a
                href="https://share.google/4HYEkxNDVewBf09NS"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#863D46] transition-colors w-fit"
              >
                <MapPin className="w-4 h-4 text-[#863D46]" />
                <span className="tracking-wide">Pan-India Express Fulfilment</span>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#561E26]">
              Collections
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-[#5D4A4B]">
              <li>
                <Link href="/products" className="hover:text-[#271D1E] transition-colors">
                  Shop All Jewellery
                </Link>
              </li>
              <li>
                <Link href="/category/necklaces" className="hover:text-[#271D1E] transition-colors">
                  Necklaces &amp; Chains
                </Link>
              </li>
              <li>
                <Link href="/category/earrings" className="hover:text-[#271D1E] transition-colors">
                  Earrings &amp; Hoops
                </Link>
              </li>
              <li>
                <Link href="/category/bracelets" className="hover:text-[#271D1E] transition-colors">
                  Bracelets &amp; Cuffs
                </Link>
              </li>
              <li>
                <Link href="/products?maxPrice=1799" className="hover:text-[#271D1E] transition-colors">
                  Under ₹1,799 Edit
                </Link>
              </li>
              <li>
                <Link href="/category" className="hover:text-[#271D1E] transition-colors">
                  Featured Bestsellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand Promise & About */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#561E26]">
              The Craft
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-[#5D4A4B]">
              <li>
                <Link href="/about" className="hover:text-[#271D1E] transition-colors">
                  Our Story &amp; Philosophy
                </Link>
              </li>
              <li>
                <Link href="/about#materials" className="hover:text-[#271D1E] transition-colors">
                  18K PVD Gold Plating
                </Link>
              </li>
              <li>
                <Link href="/about#waterproof" className="hover:text-[#271D1E] transition-colors">
                  Waterproof Guarantee
                </Link>
              </li>
              <li>
                <Link href="/about#care" className="hover:text-[#271D1E] transition-colors">
                  Jewellery Care Guide
                </Link>
              </li>
              <li>
                <a href="https://www.instagram.com/lilyluxora" target="_blank" rel="noopener noreferrer" className="hover:text-[#271D1E] transition-colors">
                  Instagram Community
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#561E26]">
              Customer Care
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-[#5D4A4B]">
              <li>
                <Link href="/contact" className="hover:text-[#271D1E] transition-colors">
                  Contact Customer Concierge
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#271D1E] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#271D1E] transition-colors">
                  Shipping &amp; Pan-India Delivery
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#271D1E] transition-colors">
                  Returns &amp; Replacements
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#271D1E] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#271D1E] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#B99A64]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-[#5D4A4B]">
          <p>&copy; {new Date().getFullYear()} Lily Luxora. Rich, Distinctive, Regal Demi-Fine Jewellery. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#271D1E] transition-colors">
              Privacy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#271D1E] transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-[#271D1E] transition-colors">
              Returns
            </Link>
            <AnalyticsPreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
