import type { Metadata } from 'next';
import { ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Orders, Payments, Returns & Customer Care',
  description:
    'Order, payment, return, and customer care guidelines for all Lily Luxora purchases.',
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
            Orders, Payments, Returns &amp; Customer Care
          </h1>
          <p className="mt-4 text-sm sm:text-base font-sans text-[#5D4A4B] leading-relaxed">
            At Lily Luxora, every piece is carefully selected and prepared with attention to quality, detail and presentation. We want every order to reach you with the same care with which it was chosen.
          </p>
          <p className="mt-2 text-sm sm:text-base font-sans text-[#5D4A4B] leading-relaxed">
            To ensure a smooth and pleasant shopping experience, we kindly invite you to familiarise yourself with our order and return guidelines.
          </p>
        </div>

        <div className="rounded-2xl bg-[#E8D7CC]/65 border border-[#B99A64]/50 p-6 md:p-8 mb-8">
          <h2 className="text-[#271D1E] text-xl font-heading mb-2 flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#863D46]" strokeWidth={1.5} />
            <span>Important Order &amp; Return Notice</span>
          </h2>
          <p className="mb-1.5 text-[#561E26] text-xs font-sans font-semibold uppercase tracking-[0.16em]">
            Prepaid Orders via Razorpay &bull; Mandatory Unboxing Video for Claims
          </p>
          <p className="text-[#5D4A4B] text-sm font-sans leading-relaxed">
            We currently accept prepaid payments only via Razorpay. For damaged, defective, or incorrect items, please contact us within 24 hours of delivery with a clear, uninterrupted unboxing video and photographs.
          </p>
        </div>

        <div className="space-y-6 font-sans text-sm sm:text-base text-[#5D4A4B] leading-relaxed">
          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">1. Payment Policy</h2>
            <p>
              To ensure the safe and insured dispatch of every parcel, we currently accept prepaid payments through Razorpay.
            </p>
            <p>You may conveniently complete your purchase using:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>UPI</li>
              <li>Credit and Debit Cards</li>
              <li>Net Banking</li>
              <li>Digital Wallets</li>
            </ul>
            <p>
              At present, we are unable to offer Cash on Delivery (COD). We sincerely appreciate your understanding and trust in shopping with us.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">2. Returns &amp; Refunds</h2>
            <p>
              We hope every Lily Luxora piece becomes a cherished addition to your jewellery collection.
            </p>
            <p>
              As our jewellery is designed for personal wear and direct skin contact, we generally follow a no-return and no-exchange policy for changes of mind, personal preferences or incorrect size selections.
            </p>
            <p>
              We kindly encourage you to review the product descriptions, measurements, images and finish details before placing your order. Our customer concierge will always be happy to assist you with any questions to help you make the right choice.
            </p>
            <p>
              In exceptional circumstances, a return may be considered at our discretion. Where such a return is approved for reasons other than a product defect or an error on our part, the customer will be responsible for arranging and bearing the return shipping costs.
            </p>
            <p>
              Please note that these guidelines do not affect your rights under applicable consumer protection laws. Appropriate remedies will be provided where an item is verified to be defective, deficient, incorrect, materially different from its advertised description or otherwise eligible for return or refund under applicable law.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">3. Damaged, Defective or Incorrect Items</h2>
            <p>
              Your satisfaction means a great deal to us, and we take every precaution to ensure your order reaches you in excellent condition.
            </p>
            <p>
              In the unlikely event that your order arrives damaged during transit, contains a defective item or includes an incorrect piece, please contact us as soon as possible, preferably within <strong className="text-[#271D1E]">24 hours of delivery</strong>.
            </p>
            <p>To help us review and process your request, the following details are required:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Your order reference number</li>
              <li>
                A clear, uninterrupted unboxing video showing the package opening and the item received. This video is mandatory for return, replacement or exchange requests relating to damaged, defective or incorrect items.
              </li>
              <li>Clear photographs highlighting the issue</li>
              <li>A brief description of the concern</li>
            </ul>
            <p>
              Once the issue has been reviewed and verified, we will be happy to arrange an appropriate resolution in accordance with our policy and applicable consumer protection laws.
            </p>
            <p>
              If a replacement is unavailable, an appropriate refund will be arranged. Approved refunds will be processed to the original payment method through Razorpay, generally within <strong className="text-[#271D1E]">5–7 business days</strong>, subject to applicable requirements and payment-provider processing timelines. For approved returns, the customer will be responsible for arranging the return shipment.
            </p>
          </section>

          <section className="rounded-2xl bg-white border border-[#B99A64]/40 p-6 sm:p-8 space-y-3 shadow-sm">
            <h2 className="text-xl font-heading text-[#271D1E]">4. Delivery &amp; Customer Assistance</h2>
            <p>
              We take great care in packaging and dispatching every order to ensure it reaches you safely.
            </p>
            <p>
              Should you have any concerns regarding your order, delivery or the jewellery received, please feel free to contact our customer concierge. We will do our best to assist you with care and attention.
            </p>
            <p>
              Email:{' '}
              <a
                href="mailto:lilyluxora@gmail.com"
                className="font-semibold text-[#863D46] hover:underline select-all"
              >
                lilyluxora@gmail.com
              </a>
            </p>
            <p className="pt-2">
              Thank you for choosing Lily Luxora. We truly appreciate your trust and look forward to being a part of your everyday elegance.
            </p>
            <p className="font-heading text-base text-[#271D1E] pt-1">
              Lily Luxora — Everyday Elegance, Made to Last.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
