import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "Sheep Casing Calibers & Sausage Matrix",
  description:
    "Complete caliber specification matrix 14/16mm to 26/28mm with hank length, meat yield, and sausage type mapping. EU Reg #06-MINFAL-SHE, HACCP #191583.",
  keywords: [
    "sheep casing calibers",
    "14/16mm sheep casings",
    "20/22mm sheep casings",
    "sausage casing size chart",
    "HS Code 0504.00",
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/sheep-casings-calibers',
  },
  openGraph: {
    title: 'Sheep Casing Calibers & Sausage Matrix | Shahid Enterprises',
    description:
      'Complete caliber specification matrix 14/16mm to 26/28mm with hank length, meat yield, and sausage type mapping. EU Reg #06-MINFAL-SHE, HACCP #191583.',
    url: 'https://www.shahid-enterprises.com/sheep-casings-calibers',
    images: [{ url: 'https://www.shahid-enterprises.com/images/factory_interior_1.webp', width: 1200, height: 630, alt: 'Caliber sorting facility, Shahid Enterprises Multan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sheep Casing Calibers & Sausage Matrix',
    description:
      'Complete caliber specification matrix 14/16mm to 26/28mm with hank length, strands, meat yield, and sausage type mapping.',
    images: ['https://www.shahid-enterprises.com/images/factory_interior_1.webp'],
  },
};

const caliberSpecs = [
  { mm: '14/16', strands: '3–4', hank: '91.4m (100yd)', meatYield: '~1.5kg', sausage: 'Snack Sticks / Cocktail Franks', notes: 'Thin, quick-cook, high-speed lines' },
  { mm: '16/18', strands: '4–5', hank: '91.4m (100yd)', meatYield: '~2.0kg', sausage: 'Chipolatas', notes: 'Standard breakfast sausage, widely used' },
  { mm: '18/20', strands: '5–6', hank: '91.4m (100yd)', meatYield: '~2.5kg', sausage: 'Breakfast Links', notes: 'European market standard' },
  { mm: '20/22', strands: '6–7', hank: '91.4m (100yd)', meatYield: '~3.0kg', sausage: 'Wieners / Hot Dogs', notes: 'Industry standard, consistent bore' },
  { mm: '22/24', strands: '7–8', hank: '91.4m (100yd)', meatYield: '~3.5kg', sausage: 'Frankfurters', notes: 'Shorter, thicker gauge' },
  { mm: '24/26', strands: '8–9', hank: '91.4m (100yd)', meatYield: '~4.0kg', sausage: 'Bockwurst / Bratwurst / Merguez', notes: 'Coarse grind, strong flavor' },
  { mm: '26/28', strands: '9–10', hank: '91.4m (100yd)', meatYield: '~4.5kg', sausage: 'Premium / Gourmet Sausages', notes: 'High-end charcuterie, limited production' },
];

const hankSpecs = [
  { spec: 'Hank Length', value: '91.4 meters (100 yards)' },
  { spec: 'Standard Strands', value: '3–10 depending on caliber' },
  { spec: 'Meat Yield/Hank', value: '1.5–4.5 kg depending on caliber and grade' },
  { spec: 'HS Tariff Code', value: '0504.00 (animal gut casings)' },
  { spec: 'EU Establishment', value: 'Reg #06-MINFAL-SHE' },
  { spec: 'HACCP Certification', value: '#191583 (ACS Registrars Pakistan)' },
];

const preservationTable = [
  { type: 'Wet-salted', shelfLife: '12–24 months', storage: '4–10°C', notes: 'Most common, longest shelf life' },
  { type: 'Dry-salted', shelfLife: '6–12 months', storage: '4–10°C', notes: 'Shorter shelf life, intensive salt' },
  { type: 'Brined', shelfLife: '3–6 months', storage: 'Refrigerated', notes: 'Less common, food service' },
];

export default function SheepCasingCalibersPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/factory_interior_1.webp"
            alt="Caliber sorting facility, Shahid Enterprises Multan"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Sheep Casing Calibers & Sausage Application Matrix</h1>
          <p>
            Complete specification matrix (14/16mm to 26/28mm) with hank length, strand count, meat yield
            per hank, and sausage type mapping. HS Code 0504.00, EU Establishment Reg #06-MINFAL-SHE,
            and HACCP #191583 certified throughout.
          </p>
        </div>
      </section>

      <section className={styles.packagingSection}>
        <div className="container">
          <h2>Caliber Specification Table</h2>
          <p>Match caliber to sausage type for consistent stuffing, uniform cooking, and professional results.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Caliber</th>
                <th style={{ padding: '0.5rem 1rm' }}>Strands/Hank</th>
                <th style={{ padding: '0.5rem 1rm' }}>Hank (m/yd)</th>
                <th style={{ padding: '0.5rem 1rm' }}>Meat Yield (kg)</th>
                <th style={{ padding: '0.5rem 1rm' }}>Sausage Type</th>
                <th style={{ padding: '0.5rem 1rm' }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {caliberSpecs.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.mm}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.strands}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.hank}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.meatYield}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.sausage}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Hank & Yield Specifications</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Specification</th>
                <th style={{ padding: '0.5rem 1rm' }}>Value</th>
              </tr>
            </thead>
            <tbody>
              {hankSpecs.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.spec}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Preservation Type Comparison</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Preservation</th>
                <th style={{ padding: '0.5rem 1rm' }}>Shelf Life</th>
                <th style={{ padding: '0.5rem 1rm' }}>Storage Temp</th>
                <th style={{ padding: '0.5rem 1rm' }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {preservationTable.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.type}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.shelfLife}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.storage}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ padding: 'var(--section-padding) 0' }}>
        <div className="container">
          <h2>Ready to Source Certified Casings?</h2>
          <p>
            Shahid Enterprises holds EU Establishment Reg #06-MINFAL-SHE and HACCP #191583.
            Contact us with your caliber requirements and volume.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn--primary btn--large">
              Email Our Team
            </Link>
            <a href="https://wa.me/923059312383" className="btn btn--outline btn--large" target="_blank" rel="noopener noreferrer">
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>
    </>
  );
}