import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import heroStyles from '@/app/PageHero.module.css';

export const metadata: Metadata = {
  title: "Sheep Casings Manufacturer & Exporter",
  description:
    "Direct manufacturer & exporter of natural sheep casings in Multan, Pakistan since 1970. EU Reg #06-MINFAL-SHE, HACCP #191583, Halal. L/C & T/T bulk export.",
  keywords: [
    "sheep casings manufacturer Pakistan",
    "sheep casings exporter",
    "manufacturer of sheep casings",
    "exporter of sheep casings",
  ],
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/sheep-casings-manufacturer-exporter',
  },
  openGraph: {
    title: 'Sheep Casings Manufacturer & Exporter | Shahid Enterprises',
    description:
      'Direct manufacturer & exporter of natural sheep casings in Multan, Pakistan since 1970. EU Reg #06-MINFAL-SHE, HACCP #191583, Halal. L/C & T/T bulk export.',
    url: 'https://www.shahid-enterprises.com/sheep-casings-manufacturer-exporter',
    images: [{ url: 'https://www.shahid-enterprises.com/images/factory.webp', width: 1200, height: 630, alt: 'Shahid Enterprises manufacturing facility, Multan Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sheep Casings Manufacturer & Exporter',
    description: 'Direct factory processor of natural sheep casings in Multan, Pakistan. EU Reg #06-MINFAL-SHE, HACCP #191583, Halal certified.',
    images: ['https://www.shahid-enterprises.com/images/factory.webp'],
  },
};

const manufacturerCredentials = [
  { label: 'EU Export License', value: 'Reg #06-MINFAL-SHE', category: 'Regulatory' },
  { label: 'HACCP Certification', value: '#191583 (ACS Registrars Pakistan)', category: 'Food Safety' },
  { label: 'Halal Certification', value: 'Full supply-chain compliance', category: 'Religious' },
  { label: 'FBR Registration', value: 'Pakistan Federal Board of Revenue', category: 'Government' },
  { label: 'HS Tariff Code', value: '0504.00 (animal gut casings)', category: 'Customs' },
  { label: 'MOQ', value: '3,000 hanks per shipment', category: 'Commercial' },
];

const exportCapacity = [
  { label: 'Payment Terms', value: 'Irrevocable L/C / T/T' },
  { label: 'Incoterms', value: 'EXW Multan / CFR / CIF' },
  { label: 'Transit EU', value: '25–35 days sea freight' },
  { label: 'Transit GCC', value: '10–20 days' },
  { label: 'Transit Air', value: '2–3 days' },
  { label: 'Sample Program', value: 'Trial orders available for new buyers' },
];

const processingSteps = [
  { num: '01', title: 'Veterinary Ante-Mortem Sourcing', desc: 'Health-certified sheep from approved slaughterhouses' },
  { num: '02', title: 'Scraping & Desliming', desc: 'Fat, blood, and debris removal' },
  { num: '03', title: 'Water-Pressure Calibration', desc: 'Precise caliber sorting using modern equipment' },
  { num: '04', title: 'Grading AA–C', desc: 'Wall clarity, tensile strength, knot/pinhole assessment' },
  { num: '05', title: 'Salt Curing', desc: 'Wet or dry-salted per customer specification' },
  { num: '06', title: 'Lab Micro Testing', desc: 'Tensile strength, clarity, and consistency verification' },
  { num: '07', title: 'Export Health/Halal Docs', desc: 'Certificates prepared for seamless customs clearance' },
];

export default function SheepCasingsManufacturerExporterPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/factory.webp"
            alt="Shahid Enterprises manufacturing facility, Multan Pakistan"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Manufacturer & Exporter of Natural Sheep Casings Since 1970</h1>
          <p>
            Shahid Enterprises is a direct factory processor (not a broker) located in Multan, Pakistan
            (Behind Dream Land Cinema, Jilani Road). We manufacture and export salted natural sheep casings
            (HS Code 0504.00) under EU approval #06-MINFAL-SHE and HACCP #191583.
          </p>
        </div>
      </section>

      <section className="specContentSection">
        <div className="container">
          <h2>Direct Manufacturer Credentials & Export Capacity</h2>
          <div className="specTableWrap">
            <table className="specTable">
              <thead>
                <tr>
                  <th>Credential</th>
                  <th>Value</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {manufacturerCredentials.map((row, i) => (
                  <tr key={i}>
                    <td>{row.label}</td>
                    <td>{row.value}</td>
                    <td>{row.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>7-Step Factory Processing & Export Documentation Checklist</h2>
          <ol className="specList">
            {processingSteps.map((step) => (
              <li key={step.num}>
                <strong>{step.num}.</strong> {step.title}: {step.desc}
              </li>
            ))}
          </ol>

          <h2>Export Capacity Summary</h2>
          <div className="specTableWrap">
            <table className="specTable">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Specification</th>
                </tr>
              </thead>
              <tbody>
                {exportCapacity.map((row, i) => (
                  <tr key={i}>
                    <td>{row.label}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2.5rem' }}>
            <Link href="/contact" className="btn btn--primary btn--large">
              Request a Quote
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