"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Share2, Star, Truck, Droplets, Shield, Gem, Sparkles } from "lucide-react";
import { Product } from "@/lib/api/home";
import { ProductActions } from "@/components/product/ProductActions";
import { NoticeBanner } from "@/components/ui/NoticeBanner";

type OptionSchema = { name: string; values: string[] };
type OptionValueState = {
  disabled: boolean;
  badge?: string;
  reason?: string;
};

function formatVariantLabel(options: Record<string, string> = {}) {
  const entries = Object.entries(options);
  if (entries.length === 0) return undefined;
  return entries.map(([name, value]) => `${name}: ${value}`).join(' / ');
}

function getOptionImage(variants: Product["variants"], optionName: string, optionValue: string, fallbackImage?: string) {
  const variant = variants?.find((v) => v.options?.[optionName] === optionValue && v.images && v.images.length > 0);
  return variant?.images?.[0] || fallbackImage;
}

function resolveVariant(variants: Product["variants"] = [], selected: Record<string, string>) {
  return variants.find((v) => {
    const opts = v.options || {};
    return Object.keys(selected).every((key) => opts[key] === selected[key]);
  });
}

function getOptionValueState(
  variants: Product["variants"] = [],
  selected: Record<string, string>,
  optionName: string,
  optionValue: string,
  optionOrder: string[] = []
): OptionValueState {
  const currentOptionIdx = optionOrder.indexOf(optionName);
  const matchingVariants = variants.filter((variant) => {
    const options = variant.options || {};
    if (options[optionName] !== optionValue) return false;

    return Object.entries(selected).every(([key, value]) => {
      if (key === optionName) return true;
      // Only constrain by earlier options (e.g. Color constrains Size, but Size never locks out Color)
      if (currentOptionIdx !== -1) {
        const keyIdx = optionOrder.indexOf(key);
        if (keyIdx === -1 || keyIdx > currentOptionIdx) return true;
      }
      return options[key] === value;
    });
  });

  if (matchingVariants.length === 0) {
    return {
      disabled: true,
      badge: "Unavailable",
      reason: "This option combination does not exist.",
    };
  }

  const hasInStockVariant = matchingVariants.some((variant) => (variant.stock || 0) > 0);
  if (hasInStockVariant) {
    return { disabled: false };
  }

  return {
    disabled: true,
    badge: "Sold Out",
    reason: "This option is currently out of stock.",
  };
}

export default function VariantSelectorShell({
  product,
  optionSchema,
  initialSelection,
}: {
  product: Product;
  optionSchema: OptionSchema[];
  initialSelection: Record<string, string>;
}) {
  const [selected, setSelected] = useState<Record<string, string>>(initialSelection);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [shareState, setShareState] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const optionOrder = useMemo(() => optionSchema.map((opt) => opt.name), [optionSchema]);

  const handleSelectOption = (optionName: string, optionValue: string) => {
    const nextCandidate = { ...selected, [optionName]: optionValue };
    const exactMatch = resolveVariant(product.variants, nextCandidate);

    if (exactMatch && (exactMatch.stock || 0) > 0) {
      setSelected(nextCandidate);
      return;
    }

    const matchingForOption = (product.variants || []).filter(
      (variant) => variant.options?.[optionName] === optionValue
    );
    const bestVariant =
      matchingForOption.find((variant) => (variant.stock || 0) > 0) ||
      exactMatch ||
      matchingForOption[0];

    if (bestVariant?.options) {
      setSelected({ ...bestVariant.options });
      return;
    }

    setSelected(nextCandidate);
  };

  const selectedVariant = useMemo(
    () => resolveVariant(product.variants, selected),
    [product.variants, selected]
  );

  const isUnavailable = optionSchema.length > 0 && !selectedVariant;
  const allowPreorder = false;
  const isSoldOut = !isUnavailable && (selectedVariant?.stock ?? product.stock ?? 0) === 0 && !allowPreorder;
  const isPreorder = !isUnavailable && (selectedVariant?.stock ?? product.stock ?? 0) === 0 && allowPreorder;
  const price = selectedVariant?.price ?? product.price ?? 0;
  const compareAt = selectedVariant?.compare_at_price ?? product.original_price;
  const discount = compareAt && compareAt > price ? Math.round(((compareAt - price) / compareAt) * 100) : 0;
  const images =
    selectedVariant?.images && selectedVariant.images.length > 0
      ? selectedVariant.images
      : product.images && product.images.length > 0
        ? product.images
        : [product.image];
  const activeImage = images[activeImageIndex] || images[0];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  const currentStock = selectedVariant?.stock ?? product.stock ?? 0;
  const selectedVariantLabel =
    selectedVariant?.title && selectedVariant.title !== 'Default Variant'
      ? selectedVariant.title
      : formatVariantLabel(selectedVariant?.options);

  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setShareState(null);
  }, [product.id]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedVariant?.id]);

  async function handleShare() {
    if (isSharing) return;

    const shareUrl = window.location.href;
    const shareText = [product.brand, selectedVariantLabel, `₹${price.toFixed(0)}`]
      .filter(Boolean)
      .join(" • ");

    setIsSharing(true);
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: shareText || product.name,
          url: shareUrl,
        });
        setShareState({
          tone: "success",
          message: `${product.name} is ready to share.`,
        });
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setShareState({
          tone: "success",
          message: "Product link copied to clipboard.",
        });
        return;
      }

      throw new Error("Sharing is not supported in this browser.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      setShareState({
        tone: "error",
        message:
          error instanceof Error && error.message
            ? error.message
            : "Could not share this product right now.",
      });
    } finally {
      setIsSharing(false);
    }
  }

  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 md:py-16">
        <style>{`
          @keyframes fadeImage {
            from { opacity: 0; transform: scale(0.98); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-image {
            animation: fadeImage 0.35s ease-out forwards;
          }
        `}</style>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#5D4A4B] mb-8 font-sans">
          <Link href="/" className="hover:text-[#863D46] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-[#B99A64]" />
          <Link href="/products" className="hover:text-[#863D46] transition-colors">Jewellery</Link>
          <ChevronRight className="w-3 h-3 text-[#B99A64]" />
          <span className="text-[#271D1E] font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {/* Left: Crisp 1:1 Square Product Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#E8D7CC]/40 border border-[#B99A64]/45 shadow-sm">
              <Image
                key={activeImage}
                src={activeImage}
                alt={product.name}
                fill
                className="object-cover animate-fade-image"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                fetchPriority="high"
              />
              {discount > 0 && !isSoldOut && (
                <span className="absolute top-4 left-4 bg-[#863D46] text-[#F9F7F0] text-[10px] font-sans font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full shadow-sm z-10">
                  {discount}% OFF
                </span>
              )}
              {isSoldOut && (
                <span className="absolute top-4 left-4 bg-[#271D1E] text-[#F9F7F0] text-[10px] font-sans font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full shadow-sm z-10">
                  SOLD OUT
                </span>
              )}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[#B99A64]/45 bg-[#F9F7F0]/85 text-[#271D1E] shadow-sm backdrop-blur-sm transition-all hover:bg-[#F9F7F0] hover:border-[#863D46] hover:text-[#863D46] active:scale-95"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[#B99A64]/45 bg-[#F9F7F0]/85 text-[#271D1E] shadow-sm backdrop-blur-sm transition-all hover:bg-[#F9F7F0] hover:border-[#863D46] hover:text-[#863D46] active:scale-95"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {images.map((img, i) => {
                  const isActive = i === activeImageIndex;

                  return (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImageIndex(i)}
                      className={`relative aspect-square overflow-hidden rounded-xl bg-white transition-all ${
                        isActive
                          ? "border-2 border-[#863D46] shadow-sm"
                          : "border border-[#B99A64]/40 hover:border-[#863D46]/70"
                      }`}
                      aria-label={`View image ${i + 1} of ${images.length}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Regal Product Details */}
          <div className="flex flex-col">
            <span className="text-[#863D46] text-xs font-sans uppercase tracking-[0.2em] font-semibold mb-1.5">
              {product.brand || 'Lily Luxora Demi-Fine'}
            </span>

            <h1 className="text-2xl md:text-4xl font-heading font-normal tracking-tight text-[#271D1E] leading-tight mb-3">
              {product.name}
            </h1>

            {(product.rating ?? 0) > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-[#B99A64]">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.round(product.rating!) ? "fill-current" : "text-[#E8D7CC]"}`}
                      />
                    ))}
                </div>
                <span className="text-[#5D4A4B] font-sans text-xs">
                  {product.rating} ({product.review_count || 1} verified customer reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5 pb-5 border-b border-[#B99A64]/40">
              <span className="font-sans text-3xl font-bold text-[#271D1E] tabular-nums">
                ₹{price.toLocaleString('en-IN')}
              </span>
              {compareAt != null && compareAt > price && (
                <span className="font-sans text-base text-[#7D686A] line-through tabular-nums">
                  ₹{compareAt.toLocaleString('en-IN')}
                </span>
              )}
              {discount > 0 && (
                <span className="font-sans text-[#561E26] text-xs font-semibold uppercase tracking-wider bg-[#E8D7CC] px-2.5 py-0.5 rounded">
                  Save ₹{(compareAt! - price).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Benefits Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B99A64]/45 bg-[#E8D7CC]/70 px-3 py-1 text-[11px] font-sans font-medium text-[#271D1E]">
                <Truck className="h-3.5 w-3.5 text-[#863D46]" />
                Free Shipping Above ₹999
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B99A64]/45 bg-white px-3 py-1 text-[11px] font-sans font-semibold text-[#5D4A4B] transition-colors hover:border-[#863D46] hover:text-[#863D46]"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </button>
            </div>

            {shareState ? (
              <NoticeBanner
                tone={shareState.tone}
                className="mb-6"
                onDismiss={() => setShareState(null)}
              >
                {shareState.message}
              </NoticeBanner>
            ) : null}

            {/* Variant options */}
            {optionSchema.length > 0 && (
              <div className="space-y-4 mb-6">
                {optionSchema.map((opt) => (
                  <div key={opt.name} className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D4A4B] font-sans">
                      {opt.name}
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {opt.values.map((val) => {
                        const active = selected[opt.name] === val;
                        const optionState = getOptionValueState(product.variants, selected, opt.name, val, optionOrder);
                        const optionImage = getOptionImage(product.variants, opt.name, val, product.image);
                        return (
                          <span key={val} title={optionState.reason} className="inline-flex">
                            <button
                              type="button"
                              disabled={optionState.disabled}
                              aria-label={optionState.reason ? `${val} - ${optionState.reason}` : val}
                              onClick={() => handleSelectOption(opt.name, val)}
                              className={`px-3.5 py-2 border text-sm font-sans font-semibold rounded-xl transition-all duration-200 ${
                                optionState.disabled
                                  ? "border-[#E8D7CC] bg-[#E8D7CC]/40 text-[#7D686A] cursor-not-allowed opacity-60"
                                  : active
                                    ? "border-[#863D46] text-[#271D1E] bg-white ring-1 ring-[#863D46] shadow-xs"
                                    : "border-[#B99A64]/50 bg-white/85 text-[#5D4A4B] hover:border-[#863D46] hover:text-[#271D1E]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                {optionImage && (
                                  <span className="relative w-8 h-8 overflow-hidden rounded-lg flex-shrink-0 border border-[#B99A64]/40">
                                    <Image src={optionImage} alt={val} fill className="object-cover" sizes="32px" />
                                  </span>
                                )}
                                <span className="flex flex-col items-start gap-1">
                                  <span>{val}</span>
                                  {optionState.badge && (
                                    <span className="rounded-full px-2 py-0.5 text-[10px] uppercase tracking-widest bg-[#E8D7CC] text-[#7D686A]">
                                      {optionState.badge}
                                    </span>
                                  )}
                                </span>
                              </span>
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Stock & Actions */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm text-[#5D4A4B] font-sans mb-6">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isUnavailable ? "bg-[#7D686A]" : isSoldOut ? "bg-[#863D46]" : isPreorder ? "bg-[#B99A64]" : "bg-[#2C6E49]"
                  }`}
                />
                {isUnavailable
                  ? "This combination is unavailable"
                  : isSoldOut
                    ? "Currently out of stock"
                    : isPreorder
                      ? "Available for Preorder — Ships in 3 weeks"
                      : currentStock <= 5
                        ? `Only ${currentStock} left in stock!`
                        : "In Stock"}
              </div>

              <ProductActions
                product={product}
                isStickyMobile
                selectedVariant={{
                  id: selectedVariant?.id,
                  price,
                  stock: isUnavailable ? 0 : currentStock,
                  allowPreorder,
                  label: selectedVariantLabel,
                  image: images[0] || product.image,
                }}
              />
            </div>

            {/* Brand Benefits Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 py-5 border-y border-[#B99A64]/40 bg-[#E8D7CC]/55 rounded-2xl px-4">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Droplets className="w-5 h-5 text-[#863D46] stroke-[1.6]" />
                <span className="text-[11px] font-sans font-semibold text-[#271D1E]">Water-Friendly</span>
                <span className="text-[10px] text-[#5D4A4B]">Wear every day</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Shield className="w-5 h-5 text-[#863D46] stroke-[1.6]" />
                <span className="text-[11px] font-sans font-semibold text-[#271D1E]">Anti-Tarnish</span>
                <span className="text-[10px] text-[#5D4A4B]">Long-lasting shine</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Sparkles className="w-5 h-5 text-[#863D46] stroke-[1.6]" />
                <span className="text-[11px] font-sans font-semibold text-[#271D1E]">18K PVD Gold-Plated</span>
                <span className="text-[10px] text-[#5D4A4B]">Durable finish</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Gem className="w-5 h-5 text-[#863D46] stroke-[1.6]" />
                <span className="text-[11px] font-sans font-semibold text-[#271D1E]">Hypoallergenic</span>
                <span className="text-[10px] text-[#5D4A4B]">Skin-friendly</span>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4 text-sm font-sans">
              <div className="pb-4 border-b border-[#B99A64]/35">
                <h3 className="font-heading tracking-[0.06em] text-sm uppercase mb-2 text-[#271D1E]">About This Piece</h3>
                <p className="text-[#5D4A4B] leading-relaxed text-xs sm:text-sm">
                  {product.description || "Handcrafted with precision in 18K PVD gold-plated stainless steel. Designed to be water-friendly and tarnish-resistant for effortless everyday wear."}
                </p>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="pb-4 border-b border-[#B99A64]/35">
                  <h3 className="font-heading tracking-[0.06em] text-sm uppercase mb-2 text-[#271D1E]">Key Features</h3>
                  <ul className="space-y-1.5 text-[#5D4A4B] text-xs sm:text-sm leading-relaxed list-disc pl-4">
                    {product.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pb-4 border-b border-[#B99A64]/35">
                <h3 className="font-heading tracking-[0.06em] text-sm uppercase mb-2 text-[#271D1E]">Material &amp; Craftsmanship</h3>
                <p className="text-[#5D4A4B] text-xs sm:text-sm leading-relaxed">
                  {product.material || "18K PVD Gold Plating over Premium Surgical-Grade Stainless Steel. 100% Nickel-free and Lead-free."}
                </p>
              </div>

              <div className="pb-4 border-b border-[#B99A64]/35">
                <h3 className="font-heading tracking-[0.06em] text-sm uppercase mb-2 text-[#271D1E]">Jewellery Care</h3>
                <p className="text-[#5D4A4B] text-xs sm:text-sm leading-relaxed">
                  {product.care_instructions || "Our 18K PVD gold-plated pieces are safe in water, showers, and perfume. Simply rinse with clean water after swimming and pat dry with a soft cloth to maintain maximum brilliance."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
