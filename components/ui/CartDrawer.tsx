'use client';

import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, X, ArrowRight, Lock, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total } = useCartStore();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-[100] bg-[#271D1E]/55 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          'fixed top-0 right-0 z-[101] h-full w-full max-w-md bg-[#F9F7F0] border-l border-[#B99A64]/45 flex flex-col transition-transform duration-300 ease-in-out shadow-2xl',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#B99A64]/35 bg-[#F9F7F0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#863D46]" />
            <h2 className="font-heading text-xl font-normal tracking-[0.06em] text-[#271D1E]">
              Shopping Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="p-1.5 text-[#271D1E] hover:text-[#863D46] rounded-full hover:bg-[#E8D7CC]/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#E8D7CC]/60 mx-auto flex items-center justify-center text-[#863D46]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl text-[#271D1E]">Your jewellery box is empty</h3>
              <p className="font-sans text-xs text-[#5D4A4B] max-w-xs mx-auto leading-relaxed">
                Explore our water-friendly 18K PVD gold-plated necklaces, earrings, and bracelets to begin layering.
              </p>
              <div className="pt-2">
                <Link
                  href="/products"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-7 py-3 text-xs font-sans font-semibold uppercase tracking-[0.14em] transition-colors shadow-sm"
                >
                  Shop The Collection
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.variantId || 'default'}`}
                className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#B99A64]/35 shadow-xs"
              >
                <div className="relative aspect-square w-20 rounded-xl bg-[#E8D7CC]/40 flex-shrink-0 overflow-hidden border border-[#B99A64]/35">
                  {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />}
                </div>

                <div className="flex flex-col flex-1 min-w-0 justify-between py-0.5">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={item.slug ? `/product/${item.slug}` : '#'}
                        onClick={onClose}
                        className="font-heading text-sm sm:text-base text-[#271D1E] hover:text-[#863D46] transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeItem(item.id, item.variantId)}
                        className="text-[#7D686A] hover:text-[#863D46] transition-colors p-0.5 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      {item.variantLabel && (
                        <span className="text-[#7D686A] text-[11px] font-sans">{item.variantLabel}</span>
                      )}
                      {item.is_free_delivery && (
                        <span className="rounded-full text-[9px] font-sans font-semibold uppercase tracking-wider text-[#561E26] bg-[#E8D7CC]/70 px-2 py-0.5">
                          Free Delivery
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center rounded-full border border-[#B99A64]/50 bg-[#F9F7F0] overflow-hidden">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.id, item.variantId, item.quantity - 1)}
                        className="px-2.5 py-1 text-[#271D1E] hover:bg-[#E8D7CC] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-sans font-semibold text-[#271D1E] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.id, item.variantId, item.quantity + 1)}
                        className="px-2.5 py-1 text-[#271D1E] hover:bg-[#E8D7CC] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-sans text-sm font-semibold text-[#271D1E] tabular-nums">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#B99A64]/45 bg-white space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="font-heading text-lg text-[#271D1E]">Subtotal</span>
              <span className="font-sans text-xl font-semibold text-[#271D1E] tabular-nums">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-[11px] font-sans text-[#5D4A4B]">
              Taxes included. Free Pan-India shipping on orders above ₹999.
            </p>

            <Link
              href="/checkout"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-4 text-xs font-sans font-semibold uppercase tracking-[0.16em] transition-all shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[#7D686A] pt-1">
              <Lock className="w-3 h-3 text-[#B99A64]" />
              <span className="text-[10px] font-sans uppercase tracking-widest">
                100% Encrypted &amp; Secure Checkout
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
