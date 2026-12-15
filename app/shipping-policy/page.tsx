import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Store Policy',
  description: 'Learn about Pan-India shipping rates, dispatch timelines, and Lily Luxora store policies.',
  alternates: { canonical: '/shipping-policy' },
};

export default function ShippingPolicyPage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="border-b border-[#B99A64]/45 pb-6 mb-8">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#863D46] block mb-2">
            Lily Luxora Policies
          </span>
          <h1 className="text-3xl md:text-4xl font-heading tracking-tight text-[#271D1E]">
            Shipping &amp; Store Policy
          </h1>
        </div>

        <div className="space-y-6 font-sans text-sm sm:text-base text-[#5D4A4B] leading-relaxed">
          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E] border-b border-[#B99A64]/35 pb-3">Shipping &amp; Delivery</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1">1. Do you deliver Pan-India?</h3>
                <p>Yes, we are delighted to ship across 28,000+ pin codes throughout India via trusted express logistics partners.</p>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1">2. Processing &amp; Delivery Timelines</h3>
                <p>Each order is carefully inspected, hand-packed, and dispatched within 24–48 hours. Standard delivery across India typically arrives within 7 days, depending on your location.</p>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1.5">3. Shipping Charges</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong className="text-[#271D1E]">Orders of ₹999 and above:</strong> Complimentary FREE Shipping</li>
                  <li><strong className="text-[#271D1E]">Orders under ₹999:</strong> Flat ₹69 delivery charge across India</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1">4. Order Tracking</h3>
                <p>Tracking details are shared automatically via email and WhatsApp once your parcel is dispatched, and remain available anytime inside your My Orders dashboard.</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E] border-b border-[#B99A64]/35 pb-3">Payments &amp; Security</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1">1. Accepted Payment Methods</h3>
                <p>We gladly accept UPI, Credit &amp; Debit Cards (Visa, Mastercard, RuPay, Amex), Net Banking, and Digital Wallets through our 256-bit SSL encrypted Razorpay checkout.</p>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#271D1E] mb-1">2. Cash on Delivery (COD)</h3>
                <p>To ensure safe, tamper-proof, and insured delivery of your jewellery, we currently accept prepaid orders only and are unable to offer Cash on Delivery (COD) at this time. Thank you for your understanding.</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-[#E8D7CC]/55 border border-[#B99A64]/45 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading text-[#271D1E] border-b border-[#B99A64]/40 pb-3">18K PVD Gold-Plated Care &amp; Concierge Support</h2>
            <p>
              Every Lily Luxora piece is crafted with hypoallergenic 316L stainless steel and coated with durable 18K PVD gold plating for daily water-friendly, anti-tarnish wear. Need assistance with an order? Message our concierge on WhatsApp at <strong className="text-[#271D1E]">+91 99950 65658</strong> or email{' '}
              <strong className="text-[#863D46]">support@lilyluxora.com</strong>.
            </p>
            <p className="text-xs sm:text-sm">
              Operated by <strong className="text-[#271D1E]">JEENA JOHN</strong> (Individual Merchant Account &bull; Lily Luxora).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
