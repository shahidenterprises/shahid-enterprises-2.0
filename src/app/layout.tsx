import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";

// Optimized Typography Configuration
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shahid-enterprises.com"),
  title: {
    default: "Natural Sheep Casings Supplier Pakistan | Shahid Enterprises",
    template: "%s | Shahid Enterprises",
  },
  description:
    "Shahid Enterprises — Pakistan's leading exporter of natural sheep casings and goat casings since the 1970s. EU-approved, HACCP-certified, Halal-compliant. Supplying sausage manufacturers in Europe, the Gulf, and beyond.",
  keywords: [
    "natural sheep casings",
    "sheep casings supplier Pakistan",
    "Afghani sheep casings",
    "goat casings export",
    "halal sheep casing exporter",
    "sheep casing calibers",
    "natural goat casings EU export",
    "natural casings wholesale",
    "sausage casings Pakistan",
    "EU approved sheep casings",
    "HACCP certified natural casings",
    "natural casings Gulf export",
  ],
  authors: [{ name: "Shahid Enterprises" }],
  creator: "Shahid Enterprises",
  publisher: "Shahid Enterprises",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://www.shahid-enterprises.com",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.shahid-enterprises.com",
    siteName: "Shahid Enterprises",
    title: "Natural Sheep & Goat Casings Exporter | Shahid Enterprises Pakistan",
    description:
      "Supplying EU-approved, Halal-certified natural sheep casings and goat casings to sausage manufacturers across Europe and the Gulf since the 1970s.",
    images: [
      {
        url: "https://www.shahid-enterprises.com/images/hero_home_8k.webp",
        width: 1200,
        height: 630,
        alt: "Natural sheep casings for export — Shahid Enterprises, Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Natural Sheep & Goat Casings Exporter | Shahid Enterprises Pakistan",
    description:
      "EU-approved, Halal-certified natural sheep and goat casings from Pakistan. Trusted by European and Gulf sausage manufacturers since the 1970s.",
    images: ["https://www.shahid-enterprises.com/images/hero_home_8k.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Shahid Enterprises",
    "url": "https://www.shahid-enterprises.com",
    "logo": "https://www.shahid-enterprises.com/icon.png",
    "description": "Pakistan-based manufacturer and exporter of natural sheep casings and goat casings since the 1970s. EU Export License approved, HACCP certified, and Halal compliant. Supplying sausage manufacturers across Europe, the Gulf, and Africa.",
    "foundingDate": "1970",
    "areaServed": ["Europe", "Gulf Cooperation Council", "Middle East", "Asia"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Behind Dream Land Cinema, Jilani Road",
      "addressLocality": "Multan",
      "addressRegion": "Punjab",
      "postalCode": "60000",
      "addressCountry": "PK"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+923059312383",
      "contactType": "sales",
      "availableLanguage": ["English", "Urdu"]
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Natural Casings for Export",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Afghani Sheep Casings",
            "description": "Premium natural sheep casings sourced from Afghani livestock, available in calibers 14/16mm to 26/28mm. Sorted by quality grades AA, A, AB, B, C. Halal certified and EU compliant.",
            "category": "Natural Sheep Casings",
            "image": "https://www.shahid-enterprises.com/images/afghani_casings.webp",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "itemCondition": "https://schema.org/NewCondition",
              "url": "https://www.shahid-enterprises.com/contact",
              "priceCurrency": "EUR",
              "price": "0",
              "priceValidUntil": "2027-12-31",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "EUR",
                "description": "Wholesale export pricing available on request based on caliber and order volume."
              },
              "seller": {
                "@type": "Organization",
                "name": "Shahid Enterprises"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Natural Goat Casings",
            "description": "High-quality natural goat casings processed under HACCP guidelines. Available in multiple calibers for snack sticks, chorizo, and specialty sausages. Halal certified.",
            "category": "Natural Goat Casings",
            "image": "https://www.shahid-enterprises.com/images/goat_casings.webp",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "itemCondition": "https://schema.org/NewCondition",
              "url": "https://www.shahid-enterprises.com/contact",
              "priceCurrency": "EUR",
              "price": "0",
              "priceValidUntil": "2027-12-31",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "EUR",
                "description": "Wholesale export pricing available on request based on caliber and order volume."
              },
              "seller": {
                "@type": "Organization",
                "name": "Shahid Enterprises"
              }
            }
          }
        }
      ]
    },
    "sameAs": [
      "https://www.linkedin.com/company/shahidenterprises-official/",
      "https://wa.me/923059312383"
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="APOSXTNHoD-4Kl13hgjjDZjgTwxNQDDNBhoE8zZXnMw" />

        {/* Structured Data / JSON-LD */}
        <script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        {/* Google Analytics GA4 — non-blocking deferred load */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}

