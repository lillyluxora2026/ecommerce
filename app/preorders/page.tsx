import Link from 'next/link';

export default function PreordersPage() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-[70vh] flex flex-col items-center justify-center py-24 px-4 text-center">
      <span className="text-[#863D46] uppercase tracking-[0.22em] text-xs font-sans font-semibold mb-2.5 block">
        Online Storefront
      </span>
      <h1 className="text-3xl sm:text-4xl font-heading text-[#271D1E] mb-3">
        Preorders Unavailable
      </h1>
      <p className="text-xs sm:text-sm font-sans text-[#5D4A4B] max-w-md mb-7 leading-relaxed">
        Preorders are no longer offered. All available jewellery pieces can be purchased directly while in stock.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/products"
          className="rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] px-7 py-3 text-xs sm:text-[13px] font-sans font-semibold tracking-wider transition-colors shadow-sm"
        >
          Browse jewellery
        </Link>
        <Link
          href="/orders"
          className="rounded-full border border-[#B99A64]/65 bg-white text-[#271D1E] hover:border-[#863D46] hover:text-[#863D46] px-7 py-3 text-xs sm:text-[13px] font-sans font-semibold tracking-wider transition-colors"
        >
          My orders
        </Link>
      </div>
    </main>
  );
}
