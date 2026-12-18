import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "Natural Sheep Casings Wholesale & Export",
  description:
    "EU Establishment Approval 06-MINFAL-SHE. EU-approved natural sheep casings for sausage. Calibers 14/16mm–26/28mm, grades AA–C. Halal & HACCP certified.",
  keywords: [
    "natural sheep casings wholesale",
    "sheep casings wholesale export",
    "buy natural sheep casings",
    "halal sheep casings exporter",
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/natural-sheep-casings',
  },
  openGraph: {
    title: 'Natural Sheep Casings Wholesale & Export | Shahid Enterprises',
    description:
      'EU-approved natural sheep casings for sausage manufacturing. Calibers 14/16mm to 26/28mm, grades AA–C, wet or dry-salted. Halal & HACCP certified export.',
    url: 'https://www.shahid-enterprises.com/natural-sheep-casings',
    images: [{ url: 'https://www.shahid-enterprises.com/images/afghani_casings.webp', width: 1200, height: 630, alt: 'Natural sheep casings for export — Shahid Enterprises Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natural Sheep Casings Wholesale & Export',
    description: 'EU-approved natural sheep casings for sausage manufacturing. Available calibers 14/16mm to 26/28mm, grades AA to C.',
    images: ['https://www.shahid-enterprises.com/images/afghani_casings.webp'],
  },
};

const caliberSausageTable = [
  { mm: '14/16', type: 'Snack Sticks / Cocktail Franks', strands: '3–4', yield_kg: '~1.5', notes: 'Thin, quick-cook' },
  { mm: '16/18', type: 'Chipolatas', strands: '4–5', yield_kg: '~2.0', notes: 'Standard breakfast sausage' },
  { mm: '18/20', type: 'Breakfast Links', strands: '5–6', yield_kg: '~2.5', notes: 'Widely used in Europe' },
  { mm: '20/22', type: 'Wieners / Hot Dogs', strands: '6–7', yield_kg: '~3.0', notes: 'Industry standard' },
  { mm: '22/24', type: 'Frankfurters', strands: '7–8', yield_kg: '~3.5', notes: 'Shorter, thicker gauge' },
  { mm: '24/26', type: 'Bockwurst / Bratwurst / Merguez', strands: '8–9', yield_kg: '~4.0', notes: 'Coarse grind, strong flavor' },
  { mm: '26/28', type: 'Premium / Gourmet Sausages', strands: '9–10', yield_kg: '~4.5', notes: 'High-end charcuterie' },
];

const qualityGradeTable = [
  { grade: 'AA', wall: 'Extra thick, pristine', pieces: '~30–35/hank', notes: 'Premium tensile strength' },
  { grade: 'A', wall: 'Thick, reliable', pieces: '~25–30/hank', notes: 'Standard export grade' },
  { grade: 'AB', wall: 'Moderate, consistent', pieces: '~20–25/hank', notes: 'Good balance' },
  { grade: 'B', wall: 'Thinner, utilitarian', pieces: '~15–20/hank', notes: 'Value tier' },
  { grade: 'C', wall: 'Thinnest, economy', pieces: '~10–15/hank', notes: 'Budget option' },
];

export default function NaturalSheepCasingsPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/afghani_casings.webp"
            alt="Premium natural sheep casings for export — Shahid Enterprises Pakistan"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Natural Sheep Casings for Commercial Sausage Production</h1>
          <p>
            Premium calibrated natural sheep submucosa casings deliver superior tenderness
            ("snap"), smoke permeability, and cooking shrink compared to collagen or artificial skins.
            Shahid Enterprises supplies calibrated supply ({caliberSausageTable.map(t => t.mm).join(', ')}),
            grades ({qualityGradeTable.map(g => g.grade).join(', ')}), 91.4m hanks, 3,000-hank MOQ.
          </p>
        </div>
      </section>

      <section className={styles.packagingSection}>
        <div className="container">
          <h2>Caliber-to-Sausage Pairing Table</h2>
          <p>Match your sausage type to the optimal caliber for consistent stuffing, uniform cooking, and professional results.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Caliber</th>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Sausage Type</th>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Strands/Hank</th>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Est. Yield (kg)</th>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {caliberSausageTable.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.mm}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.type}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.strands}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.yield_kg}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Quality Grade Comparison</h2>
          <p>Wall clarity, tensile strength, knot/pinhole tolerance, and pieces per hank by grade.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Grade</th>
                <th style={{ padding: '0.5rem 1rm' }}>Wall</th>
                <th style={{ padding: '0.5rem 1rm' }}>Pieces/Hank</th>
                <th style={{ padding: '0.5rem 1rm' }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {qualityGradeTable.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.grade}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.wall}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.pieces}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Preservation & Hank Yield</h2>
          <p>
            Wet-salted: 12–24 months shelf life at 4–10°C. Dry-salted: 6–12 months. One hank (91.4m / 100yd) yields
            approximately 3–4.5 kg of stuffing depending on caliber and grade.
          </p>
        </div>
      </section>

      <section style={{ padding: 'var(--section-padding) 0' }}>
        <div className="container">
          <h2>Request Samples or Bulk Pricing</h2>
          <p>Our export team responds within 24 hours. Contact us with your required calibers, grades, and volume.</p>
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