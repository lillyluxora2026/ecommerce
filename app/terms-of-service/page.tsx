import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions governing the use of the Lily Luxora website and all orders.',
  alternates: { canonical: '/terms-of-service' },
};

export default function TermsOfServicePage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="border-b border-[#B99A64]/45 pb-6 mb-8">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#863D46] block mb-2">
            Lily Luxora Policies
          </span>
          <h1 className="text-3xl md:text-4xl font-heading tracking-tight text-[#271D1E]">
            Terms of Service
          </h1>
        </div>

        <div className="space-y-6 font-sans text-sm sm:text-base text-[#5D4A4B] leading-relaxed">
          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">User Agreement &amp; Merchant Details</h2>
            <p>
              This website is owned and operated by <strong className="text-[#271D1E] font-semibold">JEENA JOHN</strong> (individual merchant account operating under the brand name <strong className="text-[#271D1E] font-semibold">Lily Luxora</strong>). By accessing the Lily Luxora website or placing an order, you agree to be bound by these Terms of Service. We reserve the right to update these terms at our discretion.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Governing Laws</h2>
            <p>
              This website is governed by the laws and courts of India (Karnataka jurisdiction). Any orders placed on this site and use of this site must comply with applicable national and local laws.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Product Information &amp; Pricing</h2>
            <p>
              We take utmost care to ensure product descriptions, 18K PVD gold-plated finish details, pricing in INR, and availability are accurate. In the event of an inadvertent error or inaccuracy, we reserve the right to correct or update information and cancel or adjust unshipped orders accordingly.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Payment Terms</h2>
            <p>
              We currently accept prepaid orders online at checkout via our encrypted Razorpay payment gateway (Credit Cards, Debit Cards, UPI, Net Banking, and Digital Wallets), and are unable to offer Cash on Delivery (COD) at this time.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Returns &amp; Refunds</h2>
            <p>
              Out of care for hygiene and demi-fine craftsmanship standards, all sales are final once delivered, except in verified cases of transit damage or defective items reported within 24 hours of delivery (as outlined in our Refund Policy).
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">Shipping &amp; Third-Party Links</h2>
            <p>
              All orders are fulfilled through trusted courier partners across India, with delivery typically arriving within 7 days. While we strive for prompt dispatch within 24–48 hours, Lily Luxora is not liable for carrier transit delays beyond our reasonable control. Any external links displayed on this website are independent of Lily Luxora and accessed at your own discretion.
            </p>
          </section>

          <section className="rounded-2xl bg-[#E8D7CC]/55 border border-[#B99A64]/45 p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-heading text-[#271D1E]">Intellectual Property &amp; Liability</h2>
            <p>
              All brand photography, graphics, wordmarks, product descriptions, and layouts on this site are the exclusive property of Lily Luxora (JEENA JOHN) and may not be reproduced or redistributed without written consent. Lily Luxora is not liable for indirect, incidental, or consequential damages arising from site access or technical interruptions.
            </p>
            <p className="text-xs sm:text-sm pt-1">
              For any questions regarding these terms, please contact <strong className="text-[#863D46] select-all">support@lilyluxora.com</strong> or call/WhatsApp <strong className="text-[#271D1E]">+91 99950 65658</strong>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
