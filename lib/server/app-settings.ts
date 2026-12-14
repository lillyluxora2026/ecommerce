import { createClient } from '@supabase/supabase-js';
import {
  DEFAULT_SHIPPING_SETTINGS,
  normalizeShippingSettings,
  type ShippingSettings,
} from '@/lib/shipping';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

type AppSettingsRow = {
  free_shipping_threshold?: number | string | null;
  kerala_shipping_charge?: number | string | null;
  other_states_shipping_charge?: number | string | null;
  homepage_slides?: unknown;
  announcement_bar_enabled?: boolean | null;
  announcement_text?: string | null;
  announcement_link_label?: string | null;
  announcement_link_href?: string | null;
  announcement_background?: string | null;
  announcement_text_color?: string | null;
  promise_kicker_text?: string | null;
  promise_title?: string | null;
  promise_description?: string | null;
  promise_image_url?: string | null;
  promise_cta_label?: string | null;
  promise_cta_href?: string | null;
  promise_secondary_cta_label?: string | null;
  promise_secondary_cta_href?: string | null;
  hero_badge_text?: string | null;
  hero_title?: string | null;
  hero_highlight_text?: string | null;
  hero_description?: string | null;
  hero_cta_label?: string | null;
  hero_cta_href?: string | null;
  hero_image_url?: string | null;
};

export type HomepageSlide = {
  id: string;
  badgeText: string;
  title: string;
  highlightText: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageUrl: string;
  mobileImageUrl: string;
};

export type HomeBannerSettings = {
  slides: HomepageSlide[];
  announcement: {
    enabled: boolean;
    text: string;
    linkLabel: string;
    linkHref: string;
    background: string;
    textColor: string;
  };
  promiseKickerText: string;
  promiseTitle: string;
  promiseDescription: string;
  promiseImageUrl: string;
  promiseCtaLabel: string;
  promiseCtaHref: string;
  promiseSecondaryCtaLabel: string;
  promiseSecondaryCtaHref: string;
};

const DEFAULT_SLIDES: HomepageSlide[] = [
  {
    id: 'hero-1',
    badgeText: 'THE DEMI-FINE EDIT',
    title: 'Jewellery Made to Live In',
    highlightText: 'Everyday Luxury.',
    description: '18K PVD gold-plated and anti-tarnish demi-fine jewellery designed for timeless feminine elegance.',
    ctaLabel: 'Shop the Collection',
    ctaHref: '/products',
    secondaryCtaLabel: 'Collections',
    secondaryCtaHref: '/category',
    imageUrl: '/images/placeholders/hero-editorial.svg',
    mobileImageUrl: '/images/placeholders/hero-editorial.svg',
  },
  {
    id: 'hero-2',
    badgeText: 'WATERPROOF & ANTI-TARNISH',
    title: 'Golden Layers',
    highlightText: 'Effortless Radiance.',
    description: 'Hypoallergenic stainless steel adorned with resilient 18K gold plating. Shower, sweat, and live freely.',
    ctaLabel: 'Explore Bestsellers',
    ctaHref: '/products',
    secondaryCtaLabel: 'Collections',
    secondaryCtaHref: '/category',
    imageUrl: '/images/placeholders/new-arrivals-banner.svg',
    mobileImageUrl: '/images/placeholders/new-arrivals-banner.svg',
  }
];

export const DEFAULT_HOME_BANNER_SETTINGS: HomeBannerSettings = {
  slides: DEFAULT_SLIDES,
  announcement: {
    enabled: false,
    text: '',
    linkLabel: '',
    linkHref: '',
    background: '#561E26',
    textColor: '#F9F7F0',
  },
  promiseKickerText: 'Quiet Luxury',
  promiseTitle: 'Designed to Be Lived In.',
  promiseDescription: 'Every piece at Lily Luxora is crafted with 18K PVD gold plating over hypoallergenic surgical-grade stainless steel. Engineered to be 100% waterproof, anti-tarnish, and perfume-safe — so you never have to take your favourite jewellery off.',
  promiseImageUrl: '/images/placeholders/brand-story.svg',
  promiseCtaLabel: 'Shop New Arrivals',
  promiseCtaHref: '/products?sort=new',
  promiseSecondaryCtaLabel: 'Our Story',
  promiseSecondaryCtaHref: '/about',
};

function normalizeText(value: string | null | undefined, fallback = '') {
  return value?.trim() || fallback;
}

// Keep explicit empty strings ("") saved by ERP admins so optional elements can be hidden,
// while still applying defaults when a key is null/undefined on older rows.
function pickEditableText(value: string | null | undefined, fallback = '') {
  if (typeof value === 'string') {
    return value.trim();
  }
  return fallback;
}

function normalizeSlide(row: Partial<HomepageSlide>, index: number): HomepageSlide {
  const imageUrl = normalizeText(row.imageUrl, DEFAULT_SLIDES[0].imageUrl);
  return {
    id: normalizeText(row.id, `hero-${index + 1}`),
    badgeText: pickEditableText(row.badgeText, DEFAULT_SLIDES[0].badgeText),
    title: normalizeText(row.title, DEFAULT_SLIDES[0].title),
    highlightText: pickEditableText(row.highlightText, ''),
    description: pickEditableText(row.description, ''),
    ctaLabel: pickEditableText(row.ctaLabel, DEFAULT_SLIDES[0].ctaLabel),
    ctaHref: pickEditableText(row.ctaHref, DEFAULT_SLIDES[0].ctaHref),
    secondaryCtaLabel: pickEditableText(row.secondaryCtaLabel, DEFAULT_SLIDES[0].secondaryCtaLabel),
    secondaryCtaHref: pickEditableText(row.secondaryCtaHref, DEFAULT_SLIDES[0].secondaryCtaHref),
    imageUrl,
    mobileImageUrl: normalizeText(row.mobileImageUrl, imageUrl),
  };
}

function parseSlides(raw: unknown, row?: AppSettingsRow | null): HomepageSlide[] {
  const parsed = Array.isArray(raw)
    ? raw
    : typeof raw === 'string'
      ? (() => {
          try {
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : [];
          } catch {
            return [];
          }
        })()
      : [];

  if (parsed.length === 0) {
    return [
      normalizeSlide({
        id: 'hero-1',
        badgeText: row?.hero_badge_text ?? undefined,
        title: row?.hero_title ?? undefined,
        highlightText: row?.hero_highlight_text ?? undefined,
        description: row?.hero_description ?? undefined,
        ctaLabel: row?.hero_cta_label ?? undefined,
        ctaHref: row?.hero_cta_href ?? undefined,
        imageUrl: row?.hero_image_url ?? undefined,
        mobileImageUrl: row?.hero_image_url ?? undefined,
      }, 0),
    ];
  }

  return parsed.slice(0, 5).map((slide, index) => normalizeSlide((slide || {}) as Partial<HomepageSlide>, index));
}

export async function getShippingSettings(): Promise<ShippingSettings> {
  try {
    const { data, error } = await supabaseAdmin
      .from('app_settings')
      .select('free_shipping_threshold, kerala_shipping_charge, other_states_shipping_charge')
      .limit(1)
      .maybeSingle<AppSettingsRow>();

    if (error || !data) {
      return DEFAULT_SHIPPING_SETTINGS;
    }

    return normalizeShippingSettings({
      freeShippingThreshold: data.free_shipping_threshold == null ? undefined : Number(data.free_shipping_threshold),
      keralaShippingCharge: data.kerala_shipping_charge == null ? undefined : Number(data.kerala_shipping_charge),
      otherStatesShippingCharge: data.other_states_shipping_charge == null ? undefined : Number(data.other_states_shipping_charge),
    });
  } catch {
    return DEFAULT_SHIPPING_SETTINGS;
  }
}

export async function getHomeBannerSettings(): Promise<HomeBannerSettings> {
  try {
    // Select '*' on singleton app_settings so storefronts remain functional before and after CTA column migrations.
    const { data, error } = await supabaseAdmin
      .from('app_settings')
      .select('*')
      .limit(1)
      .maybeSingle<AppSettingsRow>();

    if (error || !data) {
      return DEFAULT_HOME_BANNER_SETTINGS;
    }

    return {
      slides: parseSlides(data.homepage_slides, data),
      announcement: {
        enabled: data.announcement_bar_enabled ?? DEFAULT_HOME_BANNER_SETTINGS.announcement.enabled,
        text: normalizeText(data.announcement_text),
        linkLabel: normalizeText(data.announcement_link_label),
        linkHref: normalizeText(data.announcement_link_href),
        background: normalizeText(data.announcement_background, DEFAULT_HOME_BANNER_SETTINGS.announcement.background),
        textColor: normalizeText(data.announcement_text_color, DEFAULT_HOME_BANNER_SETTINGS.announcement.textColor),
      },
      promiseKickerText: pickEditableText(data.promise_kicker_text, DEFAULT_HOME_BANNER_SETTINGS.promiseKickerText),
      promiseTitle: normalizeText(data.promise_title, DEFAULT_HOME_BANNER_SETTINGS.promiseTitle),
      promiseDescription: pickEditableText(data.promise_description, DEFAULT_HOME_BANNER_SETTINGS.promiseDescription),
      promiseImageUrl: normalizeText(data.promise_image_url, DEFAULT_HOME_BANNER_SETTINGS.promiseImageUrl),
      promiseCtaLabel: pickEditableText(data.promise_cta_label, DEFAULT_HOME_BANNER_SETTINGS.promiseCtaLabel),
      promiseCtaHref: pickEditableText(data.promise_cta_href, DEFAULT_HOME_BANNER_SETTINGS.promiseCtaHref),
      promiseSecondaryCtaLabel: pickEditableText(
        data.promise_secondary_cta_label,
        DEFAULT_HOME_BANNER_SETTINGS.promiseSecondaryCtaLabel
      ),
      promiseSecondaryCtaHref: pickEditableText(
        data.promise_secondary_cta_href,
        DEFAULT_HOME_BANNER_SETTINGS.promiseSecondaryCtaHref
      ),
    };
  } catch {
    return DEFAULT_HOME_BANNER_SETTINGS;
  }
}
