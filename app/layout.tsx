import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { AuthSessionSync } from "@/components/providers/AuthSessionSync";
import { LiveVisitorTracker } from "@/components/providers/LiveVisitorTracker";
import { AnalyticsConsent } from "@/components/providers/AnalyticsConsent";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthModal } from "@/components/modals/AuthModal";
import { getHomeBannerSettings } from "@/lib/server/app-settings";
import { getCategories } from "@/lib/api/home";
import { DEFAULT_SITE_URL, getSiteUrl } from "@/lib/server/site-url";

// Self-host Google Fonts woff2 binaries locally so Vercel builds never fail
// on transient Google Fonts CDN URL parsing issues in @next/font/google.
const prata = localFont({
  src: "./fonts/prata-latin-400.woff2",
  variable: "--font-prata",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const montserrat = localFont({
  src: "./fonts/montserrat-latin-variable.woff2",
  variable: "--font-montserrat",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

const SITE_URL = getSiteUrl() || DEFAULT_SITE_URL;

export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lily Luxora',
    template: '%s | Lily Luxora',
  },
  description:
    'Discover handpicked demi-fine jewellery & accessories at Lily Luxora. Timeless classics and statement pieces for everyday elegance — shipped Pan-India.',
  keywords: [
    'demi-fine jewellery',
    'accessories',
    'jewellery India',
    'jewellery online',
    'Lily Luxora',
    'statement jewellery',
    'anti-tarnish jewellery',
    'buy jewellery online India',
  ],
  authors: [{ name: 'Lily Luxora', url: SITE_URL }],
  creator: 'Lily Luxora',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Lily Luxora',
    title: 'Lily Luxora',
    description:
      'Discover handpicked demi-fine jewellery & accessories at Lily Luxora. Timeless classics and statement pieces — shipped Pan-India.',
    images: [
      {
        url: '/og-lily-luxora.png',
        width: 1200,
        height: 630,
        alt: 'Lily Luxora — Demi-Fine Jewellery & Accessories',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lily Luxora',
    description:
      'Handpicked demi-fine jewellery & accessories. Timeless classics and statement pieces shipped Pan-India.',
    images: ['/og-lily-luxora.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [bannerSettings, categories] = await Promise.all([
    getHomeBannerSettings(),
    getCategories(),
  ]);
  const navCategories = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    subcategories: (cat.subcategories || []).map((sub) => ({
      id: sub.id,
      name: sub.name,
      slug: sub.slug,
    })),
  }));

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${prata.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <Script id="clarity-script" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "we6jgukq1g");
          `}
        </Script>
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1725491255652426');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#F9F7F0] text-[#271D1E] selection:bg-[#863D46]/15 selection:text-[#561E26]">
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1725491255652426&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <ThemeProvider>
          <AuthSessionSync />
          <LiveVisitorTracker />
          <Suspense fallback={null}>
            <AnalyticsConsent />
          </Suspense>
          <Navbar announcement={bannerSettings.announcement} categories={navCategories} />
          <div className="flex-1">{children}</div>
          <Footer />
          <WhatsAppButton />
          <Suspense fallback={null}>
            <AuthModal />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
