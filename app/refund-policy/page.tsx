import type { Metadata } from 'next';
import { ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Refund and Return Policy',
  description: 'Our refund, return, and cancellation policies for all Lily Luxora orders.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="border-b border-[#B99A64]/45 pb-6 mb-8">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#863D46] block mb-2">
            Lily Luxora Policies
          </span>
          <h1 className="text-3xl md:text-4xl font-heading tracking-tight text-[#271D1E]">
            Refund &amp; Return Policy
          </h1>
        </div>

        <div className="rounded-2xl bg-[#E8D7CC]/65 border border-[#B99A64]/50 p-6 md:p-8 mb-8">
          <h2 className="text-[#271D1E] text-xl font-heading mb-2 flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#863D46]" strokeWidth={1.5} />
            <span>Important Hygiene &amp; Final Sale Notice</span>
          </h2>
          <p className="mb-1.5 text-[#561E26] text-xs font-sans font-semibold uppercase tracking-[0.16em]">
            Prepaid Orders Only &bull; All Sales Final
          </p>
          <p className="text-[#5D4A4B] text-sm font-sans leading-relaxed">
            Out of care for personal hygiene and quality assurance across earrings, necklaces, bracelets, and rings, all sales are final once delivered. Should an item ever arrive damaged or defective, we will be happy to assist you right away.
          </p>
        </div>

        <div className="space-y-6 font-sans text-sm sm:text-base text-[#5D4A4B] leading-relaxed">
          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Payment Policy</h2>
            <p>
              To ensure safe and insured dispatch for every parcel, we currently accept prepaid orders online via Razorpay (UPI, Credit/Debit Cards, Net Banking, and Wallets) and are unable to offer Cash on Delivery (COD) at this time.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Returns &amp; Refunds</h2>
            <p>
              As our demi-fine pieces are crafted for direct skin contact, we are unable to accept returns, size exchanges, or monetary refunds for change of mind or incorrect size selection. We kindly invite you to review product measurements and finish details carefully before checking out, and our concierge is always happy to help with any questions beforehand.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Damaged or Incorrect Pieces</h2>
            <p>
              In the rare event your order arrives damaged in transit or contains an incorrect piece, please write to{' '}
              <strong className="text-[#863D46] select-all">support@lilyluxora.com</strong> or message our concierge within{' '}
              <strong className="text-[#271D1E]">24 hours of delivery</strong> with:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Your order reference number</li>
              <li>A clear unboxing video and photographs showing the issue</li>
              <li>A brief description of what happened</li>
            </ul>
            <p>
              Once verified, we will gladly arrange a complimentary replacement of the same piece at zero additional cost. In exceptional cases where a replacement is unavailable and a refund is approved, the amount will be credited back to your original payment method via Razorpay within <strong className="text-[#271D1E]">5–7 business days</strong>.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Order Cancellation</h2>
            <p>
              If you need to cancel an order, please reach out to{' '}
              <strong className="text-[#863D46] select-all">support@lilyluxora.com</strong> as soon as possible. Orders can be cancelled prior to courier dispatch; once your parcel has been handed over to our delivery partner, we are unfortunately unable to cancel it.
            </p>
            <p className="text-xs sm:text-sm pt-1 text-[#5D4A4B]">
              Operated by <strong className="text-[#271D1E]">JEENA JOHN</strong> (Lily Luxora) &bull; Support: <strong className="text-[#863D46] select-all">support@lilyluxora.com</strong> &bull; +91 99950 65658
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
