import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Natural Sheep & Goat Casings Exporter Since 1970',
  description:
    'EU-approved (06-MINFAL-SHE) natural sheep & goat casings exporter in Pakistan since 1970. Calibers 14/16mm–26/28mm, HS Code 0504.00, HACCP & Halal certified.',
  keywords: [
    'natural sheep casings exporter Pakistan',
    'Afghani sheep casings supplier',
    'goat casings wholesale',
    'halal sheep casings EU',
    'sheep casing calibers 14mm 26mm',
    'natural casings for sausage production',
    'EU approved casings Pakistan',
    'sheep casings bulk export',
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com',
  },
  openGraph: {
    title: 'Natural Sheep & Goat Casings Exporter Since 1970',
    description:
      'Supplying EU-approved, Halal-certified natural sheep and goat casings to sausage manufacturers across Europe and the Gulf since the 1970s. All calibers available.',
    url: 'https://www.shahid-enterprises.com',
    siteName: 'Shahid Enterprises',
    images: [{ url: 'https://www.shahid-enterprises.com/images/hero_home_8k.webp', width: 1200, height: 630, alt: 'Natural sheep casings export — Shahid Enterprises Pakistan' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natural Sheep & Goat Casings Exporter Since 1970',
    description: 'EU-approved, Halal-certified natural sheep and goat casings from Multan, Pakistan. Serving European and Gulf meat processors for 50+ years.',
    images: ['https://www.shahid-enterprises.com/images/hero_home_8k.webp'],
  },
};
import Image from 'next/image';
import tpl from './home/HomeTemplate.module.css';
import HomeSectionHeading from '@/components/home/HomeSectionHeading';
import HomeReveal from '@/components/home/HomeReveal';
import HomeStatCounter from '@/components/home/HomeStatCounter';
import HomeCertStrip from '@/components/home/HomeCertStrip';
import { EUFlag, UAEFlag } from '@/components/MarketIcons';
import HomeBento from '@/components/home/HomeBento';
import HomeTestimonialDeck from '@/components/home/HomeTestimonialDeck';
const testimonials = [
  {
    text: "Shahid Enterprises has been our trusted supplier for over 8 years. Their casings are consistently high quality and meet all EU standards. Highly recommended for any serious meat processor.",
    author: "Hans Mueller",
    company: "Mueller Fleisch GmbH",
    country: "Germany",
    rating: 5,
  },
  {
    text: "We switched to Shahid Enterprises two years ago and have never looked back. Their halal-certified casings are perfect for our market, and their export packaging ensures products arrive in pristine condition.",
    author: "Ahmed Al-Rashid",
    company: "Gulf Meat Industries",
    country: "UAE",
    rating: 5,
  },
  {
    text: "Excellent product quality and very professional export team. They handle all documentation seamlessly, making international procurement a breeze. A truly reliable partner.",
    author: "Pierre Dubois",
    company: "Charcuterie Artisanale",
    country: "France",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className={tpl.home}>
      {/* ---- HERO ---- */}
      <section className={tpl.hero} id="hero">
        <div className={tpl.heroBg}>
          <Image 
            src="/images/hero_home_8k.webp" 
            alt="Premium natural sheep casings and goat casings for export — Shahid Enterprises Pakistan" 
            fill 
            priority 
            className={tpl.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={tpl.heroPattern} />
        <div className={tpl.heroContent}>
          <div className={tpl.heroInner}>
            <div className={tpl.heroBadge}>
              <span></span> Trusted Since the 1970s
            </div>
            <h1>
              Premium Natural Sheep Casings <em>for Europe & the Gulf</em>
            </h1>
            <p className={tpl.heroSub}>
              Pakistan&apos;s leading manufacturer and exporter of high-quality natural sheep &amp; goat casings.
              EU approved, HACCP certified, and Halal compliant — serving international meat processing industries for over 50 years.
            </p>
            <div className={tpl.heroCtas}>
              <Link href="/contact" id="hero-cta-quote" className={`${tpl.btn} ${tpl.btnAccent} ${tpl.btnLarge}`}>
                Get a Quote →
              </Link>
              <Link href="/products" id="hero-cta-products" className={`${tpl.btn} ${tpl.btnSecondary} ${tpl.btnLarge}`}>
                View Products
              </Link>
            </div>
          </div>
        </div>
        <div className={tpl.scrollIndicator}>
          <span>Scroll</span>
          <div className={tpl.scrollLine}></div>
        </div>
      </section>

      {/* ---- STATS BAR ---- */}
      <section className={tpl.statsBar} id="stats">
        <div className={tpl.statsGrid} id="stats-grid">
          <HomeStatCounter end={50} suffix="+" label="Years Experience" />
          <HomeStatCounter end={20} suffix="+" label="Export Countries" />
          <HomeStatCounter end={500} suffix="+" label="Satisfied Clients" />
          <HomeStatCounter end={100} suffix="%" label="Quality Assured" />
        </div>
      </section>

      {/* ---- WHY CHOOSE US ---- */}
      <section className={tpl.whySection} id="why-choose-us">
        <div className="container">
          <HomeReveal>
            <HomeSectionHeading
              label="Why Shahid Enterprises"
              title="Decades of Excellence in Natural Casings"
              subtitle="We combine traditional craftsmanship with modern quality standards to deliver premium casings that meet the highest international benchmarks."
            />
          </HomeReveal>
          <HomeBento />
        </div>
      </section>

      {/* ---- PRODUCTS PREVIEW ---- */}
      <section className={tpl.productsPreview} id="products-preview">
        <div className="container">
          <HomeReveal>
            <HomeSectionHeading
              label="Our Products"
              title="Premium Natural Casings"
              subtitle="From traditional sheep casings to custom-sized goat casings — we offer a complete range for global meat processors."
            />
          </HomeReveal>
          <div className={tpl.productsGrid} id="products-grid">
            <HomeReveal delay={0}>
              <Link href="/products" id="product-preview-sheep" className={tpl.productCard}>
                <div className={tpl.productCardImage}>
                  <Image src="/images/afghani_casings.webp" alt="Premium Afghani sheep casings being processed — natural casings for European and Gulf export" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 450px" />
                </div>
                <div className={tpl.productCardContent}>
                  <h3>Afghani Casings</h3>
                  <p>Premium quality Afghani sheep casings, sorted by caliber. Available in salted and dry-salted variants for sausage production.</p>
                  <span className={tpl.productCardLink}>Learn More →</span>
                </div>
              </Link>
            </HomeReveal>
            <HomeReveal delay={100}>
              <Link href="/products" id="product-preview-goat" className={tpl.productCard}>
                <div className={tpl.productCardImage}>
                  <Image src="/images/goat_casings.webp" alt="Halal certified natural goat casings for international meat processors" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 450px" />
                </div>
                <div className={tpl.productCardContent}>
                  <h3>Goat Casings</h3>
                  <p>High-quality natural goat casings, processed to international food safety standards for specialized products.</p>
                  <span className={tpl.productCardLink}>Learn More →</span>
                </div>
              </Link>
            </HomeReveal>

          </div>
        </div>
      </section>

      {/* ---- CERTIFICATIONS STRIP ---- */}
      <HomeCertStrip />

      {/* ---- GLOBAL MARKETS ---- */}
      <section className={tpl.marketsSection} id="markets-preview">
        <div className="container">
          <HomeReveal>
            <HomeSectionHeading
              label="Global Reach"
              title="Exporting Across Europe & the Gulf"
              subtitle="Our casings are trusted by meat processors and food manufacturers across Europe and the Gulf."
            />
          </HomeReveal>
          <div className={tpl.marketsGrid} id="markets-grid">
            <HomeReveal delay={0}>
              <div className={tpl.marketCard} id="market-card-europe">
                <div className={tpl.marketEmoji}>
                  <EUFlag className={tpl.marketIconSvg} />
                </div>
                <h4>Europe</h4>
                <p>Germany, Netherlands, UK, France, Italy, Spain, Poland & more</p>
              </div>
            </HomeReveal>
            <HomeReveal delay={100}>
              <div className={tpl.marketCard} id="market-card-gulf">
                <div className={tpl.marketEmoji}>
                  <UAEFlag className={tpl.marketIconSvg} />
                </div>
                <h4>Gulf & Middle East</h4>
                <p>UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman</p>
              </div>
            </HomeReveal>
          </div>
        </div>
      </section>

      {/* ---- TESTIMONIALS ---- */}
      <section className={tpl.testimonialsSection} id="testimonials-preview">
        <div className="container">
          <HomeReveal>
            <HomeSectionHeading
              label="Client Testimonials"
              title="Trusted by International Buyers"
              subtitle="Hear from our international partners about their experience working with Shahid Enterprises."
            />
          </HomeReveal>
          <div className={tpl.deckSection} id="testimonials-grid">
            <HomeTestimonialDeck items={testimonials} />
          </div>
        </div>
      </section>

      {/* ---- CTA BANNER ---- */}
      <section className={tpl.ctaBanner} id="cta-banner">
        <svg className={`${tpl.ctaLines} ${tpl.ctaLinesLeft}`} viewBox="0 0 89 800" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ctaLineL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.35)" />
              <stop offset="96%" stopColor="#4a6fa5" />
              <stop offset="100%" stopColor="rgba(74,111,165,0)" />
            </linearGradient>
          </defs>
          <path className={tpl.ctaLine} d="M0.5 115V322L88.5 400V678" stroke="url(#ctaLineL)" strokeWidth="1" />
        </svg>
        <svg className={`${tpl.ctaLines} ${tpl.ctaLinesRight}`} viewBox="0 0 89 800" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ctaLineR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.35)" />
              <stop offset="96%" stopColor="#4a6fa5" />
              <stop offset="100%" stopColor="rgba(74,111,165,0)" />
            </linearGradient>
          </defs>
          <path className={tpl.ctaLine} d="M88.5 115V322L0.5 400V678" stroke="url(#ctaLineR)" strokeWidth="1" />
        </svg>
        <div className={tpl.ctaContent}>
          <HomeReveal>
            <h2>Ready to Source Premium Natural Casings?</h2>
            <p>Connect with our export team today. We respond to all inquiries within 24 hours.</p>
            <div className={tpl.ctaBtns}>
              <Link href="/contact" id="cta-banner-quote" className={`${tpl.btn} ${tpl.btnAccent} ${tpl.btnLarge}`}>
                Request a Quote →
              </Link>
              <Link href="/products" id="cta-banner-products" className={`${tpl.btn} ${tpl.btnSecondary} ${tpl.btnLarge}`}>
                Browse Products
              </Link>
            </div>
          </HomeReveal>
        </div>
      </section>
    </div>
  );
}
