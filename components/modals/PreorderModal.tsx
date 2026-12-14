'use client';

import { X, Clock } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { NoticeBanner } from '@/components/ui/NoticeBanner';

interface PreorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
    expectedDate?: string;
  };
  onConfirm: (details: { email: string; name: string; phone: string }) => Promise<void>;
  error?: string | null;
  defaultEmail?: string;
  defaultName?: string;
  defaultPhone?: string;
  loading?: boolean;
}

export function PreorderModal({
  isOpen,
  onClose,
  product,
  onConfirm,
  error,
  defaultEmail,
  defaultName,
  defaultPhone,
  loading = false,
}: PreorderModalProps) {
  const [email, setEmail] = useState(defaultEmail || '');
  const [name, setName] = useState(defaultName || '');
  const [phone, setPhone] = useState(defaultPhone || '');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onConfirm({ email, name, phone });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#271D1E]/55 backdrop-blur-sm animate-in fade-in px-4">
      <div className="w-full max-w-md rounded-2xl bg-[#F9F7F0] border border-[#B99A64]/50 flex flex-col p-6 sm:p-7 animate-in zoom-in-95 duration-200 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#B99A64]/35 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#B99A64]" />
            <h2 className="text-xl sm:text-2xl font-heading font-normal text-[#271D1E]">Reserve Preorder</h2>
          </div>
          <button type="button" aria-label="Close preorder dialog" onClick={onClose} className="p-2 rounded-full text-[#5D4A4B] hover:text-[#863D46] hover:bg-[#E8D7CC]/60 transition-colors -mr-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-4 mb-6 rounded-2xl bg-white border border-[#B99A64]/40 p-3.5">
          <div className="relative aspect-square w-20 overflow-hidden rounded-xl bg-[#E8D7CC]/45 shrink-0 border border-[#B99A64]/35">
             <Image src={product.image || '/images/placeholders/product-fallback.svg'} alt={product.name} fill className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="font-heading text-lg text-[#271D1E] leading-snug">{product.name}</h3>
            <p className="font-sans text-sm font-semibold text-[#271D1E] mt-0.5 tabular-nums">₹{product.price.toFixed(0)}</p>
            <p className="font-sans text-xs mt-1.5 text-[#863D46] font-medium">Expected Dispatch: {product.expectedDate || 'Late next month'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm font-sans mt-1">
          <p className="text-xs sm:text-sm text-[#5D4A4B] leading-relaxed mb-3">
            This piece is currently crafted to order. Reserve yours now and we will notify you as soon as it is ready to ship.
          </p>

          {error && (
            <NoticeBanner tone="error">
              {error}
            </NoticeBanner>
          )}

          <input
            required
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={e => setName(e.target.value)}
            disabled={loading}
            className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-[#271D1E] placeholder:text-[#7D686A]"
          />

          <input
            required
            type="email"
            placeholder="Enter your email to reserve"
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={loading}
            className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-[#271D1E] placeholder:text-[#7D686A]"
          />

          <input
            required
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            disabled={loading}
            className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-[#271D1E] placeholder:text-[#7D686A]"
          />

          <button
            type="submit"
            disabled={!name || !email || !phone || loading}
            className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all shadow-sm disabled:opacity-50"
          >
            {loading ? 'Reserving...' : 'Confirm Reservation'}
          </button>
        </form>
      </div>
    </div>
  );
}
