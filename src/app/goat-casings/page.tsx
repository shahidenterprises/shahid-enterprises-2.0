import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "Natural Goat Casings for Specialty Sausage",
  description:
    "Halal natural goat casings for snack sticks, chorizo, merguez. Calibers 14/16mm to 26/28mm, quality grades AA-C. EU approved, HACCP certified.",
  keywords: [
    "natural goat casings",
    "halal goat casings exporter",
    "goat casings for snack sticks",
    "goat casings chorizo",
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/goat-casings',
  },
  openGraph: {
    title: 'Natural Goat Casings | Shahid Enterprises',
    description:
      'Halal natural goat casings graded for snack sticks, chorizo, and merguez. EU Establishment Approval 06-MINFAL-SHE. HS Code 0504.00. Available calibers 14/16mm to 26/28mm.',
    url: 'https://www.shahid-enterprises.com/goat-casings',
    images: [{ url: 'https://www.shahid-enterprises.com/images/goat_casings.webp', width: 1200, height: 630, alt: 'Halal natural goat casings for international meat processors' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natural Goat Casings',
    description: 'Halal natural goat casings for snack sticks, chorizo, and merguez. Available calibers 14/16mm to 26/28mm.',
    images: ['https://www.shahid-enterprises.com/images/goat_casings.webp'],
  },
};

const goatCaliberTable = [
  { mm: '14/16', type: 'Snack Sticks (small diameter)', notes: ' Ideal for thin, quick-cook sausages' },
  { mm: '16/18', type: 'Chorizo (medium)', notes: ' Standard diameter for regional sausages' },
  { mm: '18/20', type: 'Chorizo (large)', notes: ' Wider bore for coarse grind' },
  { mm: '20/22', type: 'merguez', notes: 'Spiced, coarse-ground sausage' },
  { mm: '22/24', type: 'Premium merguez', notes: 'Higher fat content, strong flavor' },
  { mm: '24/26', type: 'Specialty merguez', notes: 'Artisan, small-batch production' },
  { mm: '26/28', type: 'Premium / Gourmet', notes: ' High-end charcuterie, limited production' },
];

const goatQualityGrades = [
  { grade: 'AA', wall: 'Extra thick, premium', pieces: '~20–25/hank', notes: 'Best for premium products' },
  { grade: 'A', wall: 'Thick, reliable', pieces: '~15–20/hank', notes: 'Standard export grade' },
  { grade: 'AB', wall: 'Moderate', pieces: '~10–15/hank', notes: 'Good balance of quality and value' },
  { grade: 'B', wall: 'Thinner', pieces: '~8–12/hank', notes: 'Value tier, high-volume production' },
  { grade: 'C', wall: 'Thinnest, economy', pieces: '~5–8/hank', notes: 'Budget option, short-shelf-life' },
];

export default function GoatCasingsPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/goat_casings.webp"
            alt="Halal natural goat casings for international meat processors"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Natural Goat Casings for Specialty Sausage Products</h1>
          <p>
            Halal natural goat casings processed for snack sticks, chorizo, merguez, and other
            specialty sausage products. Available in calibers 14/16mm to 26/28mm with quality grades
            AA through C. Smaller diameter makes them ideal for regional and artisanal products.
          </p>
        </div>
      </section>

      <section className={styles.packagingSection}>
        <div className="container">
          <h2>Caliber-to-Sausage Pairing Table</h2>
          <p>Match your sausage type to the optimal caliber for consistent stuffing and professional results.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <th style={{ padding: '0.5rem 1rem', textAlign: 'left' }}>Caliber</th>
                <th style={{ padding: '0.5rem 1rm' }}>Sausage Type</th>
                <th style={{ padding: '0.5rem 1rm' }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {goatCaliberTable.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.mm}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.type}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Quality Grade Comparison</h2>
          <p>Wall clarity, tensile strength, and pieces per hank by grade.</p>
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
              {goatQualityGrades.map((row, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? '1px solid #e9ecef' : 'none' }}>
                  <td style={{ padding: '0.5rem 1rem' }}>{row.grade}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.wall}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.pieces}</td>
                  <td style={{ padding: '0.5rem 1rm' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Preservation & Storage</h2>
          <p>
            Wet-salted: 6–12 months at 4–10°C. Dry-salted: 3–6 months. Goat casings have a naturally
            smaller diameter and thinner wall, requiring careful handling during stuffing and
            temperature-controlled storage to maintain integrity.
          </p>
        </div>
      </section>

      <section style={{ padding: 'var(--section-padding) 0' }}>
        <div className="container">
          <h2>Request Samples or Bulk Pricing</h2>
          <p>
            Our export team responds within 24 hours. Contact us with your required calibers, grades,
            and intended sausage type.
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