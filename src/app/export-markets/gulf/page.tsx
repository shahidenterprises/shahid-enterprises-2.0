import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "Halal Sheep Casings Exporter GCC",
  description:
    "Halal-certified natural sheep casings for GCC food processors. Arabic docs, SFDA compliance, fast sea/air shipping. EU Reg #06-MINFAL-SHE, HACCP #191583.",
  keywords: [
    "halal sheep casings UAE",
    "sheep casings export Saudi Arabia",
    "GCC natural casings exporter",
    "Arabic documentation sheep casings",
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/export-markets/gulf',
  },
  openGraph: {
    title: 'Halal Sheep Casings Exporter GCC',
    description:
      'Halal-certified natural sheep casings for GCC food processors. Arabic documentation available, SFDA compliance, fast sea & air shipping. EU Reg #06-MINFAL-SHE, HACCP #191583.',
    url: 'https://www.shahid-enterprises.com/export-markets/gulf',
    images: [{ url: 'https://www.shahid-enterprises.com/images/logistics_global.webp', width: 1200, height: 630, alt: 'Gulf sheep casings export from Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Halal Sheep Casings Exporter GCC | Shahid Enterprises Pakistan',
    description: 'Halal-certified natural sheep casings for GCC food processors. Arabic documentation and SFDA compliance.',
    images: ['https://www.shahid-enterprises.com/images/logistics_global.webp'],
  },
};

const gulfDocs = [
  { title: 'Halal Certificate (Arabic)', desc: 'SFDA-approved Halal certification for Gulf markets' },
  { title: 'Commercial Invoice', desc: 'Required for all GCC customs clearance' },
  { title: 'Certificate of Origin', desc: 'Verifies Pakistani origin for GCC preferential tariffs' },
  { title: 'Health Certificate', desc: 'Veterinary certification of animal health' },
  { title: 'SFDA Registration', desc: 'Saudi Food and Drug Authority registration' },
  { title: 'GCC Halal Accreditation', desc: 'Gulf Cooperation Council Halal accreditation' },
];

const gulfRegulations = [
  { title: 'GCC Halal Specifications', desc: 'GCC Standardization Organization (GSO) Halal standards' },
  { title: 'SFDA Requirements', desc: 'Saudi Food and Drug Authority import requirements' },
  { title: 'GCC Customs Procedures', desc: 'Unified GCC customs documentation' },
  { title: 'GSO 993/2012', desc: 'Gulf Halal food certification standard' },
];

const gulfShipping = [
  { method: 'Sea Freight', time: '10–20 days', temp: 'Temperature-controlled containers' },
  { method: 'Air Freight', time: '2–3 days', temp: 'Express cool chain' },
  { method: 'Road Freight', time: '3–5 days (GCC)', temp: 'Reefer trucks' },
];

export default function GulfPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/logistics_global.webp"
            alt="Gulf sheep casings export from Pakistan to UAE Saudi Arabia and GCC"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Halal Sheep Casings Exporter to GCC & Middle East</h1>
          <p>
            Shahid Enterprises supplies Halal-certified natural sheep casings to GCC food processors.
            Arabic documentation available, SFDA compliance for Saudi Arabia, and fast sea and air
            shipping options ensure timely delivery to your region.
          </p>
        </div>
      </section>

      <section style={{ padding: 'var(--section-padding) 0' }}>
        <div className="container">
          <h2>Required GCC Documentation</h2>
          <p>All shipments to GCC countries require the following documents for customs clearance:</p>
          <ul style={{ paddingLeft: '2rem', marginTop: '1.5rem' }}>
            {gulfDocs.map((doc, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>
                <strong>{doc.title}.</strong> {doc.desc}
              </li>
            ))}
          </ul>

          <h2>GCC Regulatory Compliance</h2>
          <p>Our facility meets all Gulf market requirements:</p>
          <ul style={{ paddingLeft: '2rem', marginTop: '1.5rem' }}>
            {gulfRegulations.map((reg, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>
                <strong>{reg.title}.</strong> {reg.desc}
              </li>
            ))}
          </ul>

          <h2>Shipping & Logistics to GCC</h2>
          <p>Temperature-controlled options for every timeline:</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Method</th>
                <th style={{ padding: '0.5rem 1rm' }}>Transit Time</th>
                <th style={{ padding: '0.5rem 1rm' }}>Temperature</th>
              </tr>
            </thead>
            <tbody>
              {gulfShipping.map((ship, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{ship.method}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{ship.time}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{ship.temp}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn--primary btn--large">
              Request GCC Documentation
            </Link>
            <Link href="/products" className="btn btn--secondary btn--large">
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}