'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, Search, User, Heart, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import { SearchModal } from './SearchModal';
import { CartDrawer } from './CartDrawer';
import { useUserStore } from '@/store/userStore';
import { supabase } from '@/lib/supabase';
import { usePathname, useRouter } from 'next/navigation';
import { MarqueeStrip } from './MarqueeStrip';
import { AnnouncementBar } from '@/components/home/AnnouncementBar';
import type { HomeBannerSettings } from '@/lib/server/app-settings';

function subscribeToCartHydration(callback: () => void) {
  const unsubscribeHydrate = useCartStore.persist.onHydrate(callback);
  const unsubscribeFinishHydration = useCartStore.persist.onFinishHydration(callback);

  return () => {
    unsubscribeHydrate();
    unsubscribeFinishHydration();
  };
}

export type NavCategory = {
  id: string;
  name: string;
  slug: string;
  subcategories?: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
};

type NavbarProps = {
  announcement?: HomeBannerSettings['announcement'];
  categories?: NavCategory[];
};

export function Navbar({ announcement, categories = [] }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCategoryIds, setExpandedCategoryIds] = useState<Record<string, boolean>>({});
  const { user, setUser, setSession, setAuthModalOpen } = useUserStore();
  const router = useRouter();
  const pathname = usePathname();

  const cartItemsCount = useCartStore((state) =>
    state.items.reduce((acc, item) => acc + item.quantity, 0)
  );
  const cartHydrated = useSyncExternalStore(
    subscribeToCartHydration,
    () => useCartStore.persist.hasHydrated(),
    () => false
  );
  const visibleCartItemsCount = cartHydrated ? cartItemsCount : 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) return;
    setSession(null);
    setUser(null);
    setMobileMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full transition-all duration-300">
        {announcement?.enabled && announcement.text.trim() ? (
          <AnnouncementBar
            text={announcement.text}
            linkLabel={announcement.linkLabel}
            linkHref={announcement.linkHref}
            background={announcement.background}
            textColor={announcement.textColor}
          />
        ) : (
          <MarqueeStrip />
        )}

        <div
          className={cn(
            'w-full transition-all duration-300 border-b border-[#B99A64]/35',
            scrolled
              ? 'bg-[#F9F7F0]/95 backdrop-blur-md py-3 shadow-[0_4px_20px_rgba(39,29,30,0.06)]'
              : 'bg-[#F9F7F0] py-3.5 sm:py-4'
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-12">
            {/* Left: Brand Logo & Mobile Trigger */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <button
                type="button"
                aria-label="Open mobile navigation"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden text-[#271D1E] hover:text-[#863D46] p-1"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                href="/"
                className="group flex items-center leading-none transition-opacity hover:opacity-90"
              >
                <Image
                  src="/logo-v2.png"
                  alt="Lily Luxora"
                  width={240}
                  height={68}
                  priority
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Center: Editorial Navigation Links */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
              <Link
                href="/products"
                aria-current={pathname === '/products' ? 'page' : undefined}
                className={cn(
                  'text-[13px] font-sans font-medium text-[#271D1E] hover:text-[#863D46] transition-colors py-2',
                  pathname === '/products' && 'text-[#863D46] underline underline-offset-4'
                )}
              >
                Shop
              </Link>

              <Link
                href="/products?sort=new"
                className="text-[13px] font-sans font-medium text-[#271D1E] hover:text-[#863D46] transition-colors py-2"
              >
                New Arrivals
              </Link>

              <Link
                href="/products?sort=featured"
                className="text-[13px] font-sans font-medium text-[#271D1E] hover:text-[#863D46] transition-colors py-2"
              >
                Bestsellers
              </Link>

              <Link
                href="/orders"
                aria-current={pathname === '/orders' ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap text-[13px] font-sans font-medium text-[#271D1E] hover:text-[#863D46] transition-colors py-2',
                  pathname === '/orders' && 'text-[#863D46] underline underline-offset-4'
                )}
              >
                Track Your Order
              </Link>

              <Link
                href="/about"
                aria-current={pathname === '/about' ? 'page' : undefined}
                className={cn(
                  'text-[13px] font-sans font-medium text-[#271D1E] hover:text-[#863D46] transition-colors py-2',
                  pathname === '/about' && 'text-[#863D46] underline underline-offset-4'
                )}
              >
                About
              </Link>
            </nav>

            {/* Right: Utility Icons */}
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Search collection"
                aria-label="Search collection"
                className="text-[#271D1E] hover:text-[#863D46] transition-colors p-1"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              </button>

              {user ? (
                <Link
                  href="/profile"
                  aria-label="My Account"
                  className="text-[#271D1E] hover:text-[#863D46] transition-colors p-1"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  aria-label="Sign In"
                  className="text-[#271D1E] hover:text-[#863D46] transition-colors p-1"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </button>
              )}

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative text-[#271D1E] hover:text-[#863D46] transition-colors p-1"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Bag"
                className="relative text-[#271D1E] hover:text-[#863D46] transition-colors p-1"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                <span className="absolute -top-1 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#863D46] px-1 text-[9px] font-sans font-semibold text-[#F9F7F0] tabular-nums">
                  {visibleCartItemsCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[70] bg-[#271D1E]/55 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={() => setMobileMenuOpen(false)}
      />

      <aside
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-[80] w-[85vw] max-w-sm bg-[#F9F7F0] border-r border-[#B99A64]/45 p-6 transition-transform duration-300 lg:hidden overflow-y-auto',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-[#B99A64]/35 pb-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>
            <Image
              src="/logo-v2.png"
              alt="Lily Luxora"
              width={160}
              height={46}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
            className="p-2 text-[#271D1E] hover:text-[#863D46]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="mt-6 space-y-1 font-sans text-sm font-medium">
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-[#271D1E] hover:text-[#863D46] border-b border-[#E8D7CC]"
          >
            Shop All
          </Link>
          {categories.map((cat) => {
            const hasSubcategories = Boolean(cat.subcategories && cat.subcategories.length > 0);
            const isExpanded = Boolean(expandedCategoryIds[cat.id]);

            return (
              <div key={cat.id} className="border-b border-[#E8D7CC]">
                <div className="flex items-center justify-between">
                  <Link
                    href={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2.5 text-[#271D1E] hover:text-[#863D46]"
                  >
                    {cat.name}
                  </Link>
                  {hasSubcategories && (
                    <button
                      type="button"
                      aria-label={`Toggle ${cat.name} subcategories`}
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedCategoryIds((prev) => ({
                          ...prev,
                          [cat.id]: !prev[cat.id],
                        }))
                      }
                      className="p-2 text-[#5D4A4B] hover:text-[#863D46]"
                    >
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-200',
                          isExpanded && 'rotate-180'
                        )}
                      />
                    </button>
                  )}
                </div>

                {hasSubcategories && isExpanded && (
                  <div className="pb-2.5 pl-4 space-y-1">
                    {cat.subcategories!.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/category/${sub.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 text-xs font-normal text-[#5D4A4B] hover:text-[#863D46]"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-[#271D1E] hover:text-[#863D46] border-b border-[#E8D7CC]"
          >
            Track Your Order
          </Link>
          <Link
            href="/wishlist"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-[#271D1E] hover:text-[#863D46] border-b border-[#E8D7CC]"
          >
            Wishlist
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-[#271D1E] hover:text-[#863D46] border-b border-[#E8D7CC]"
          >
            About Us
          </Link>
          {user && (
            <button
              type="button"
              onClick={handleSignOut}
              className="block py-2.5 text-xs text-[#863D46] font-semibold uppercase tracking-wider"
            >
              Sign Out
            </button>
          )}
        </nav>
      </aside>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
