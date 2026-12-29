import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import heroStyles from '@/app/PageHero.module.css';

export const metadata: Metadata = {
  title: "Afghani Sheep Casings Exporter",
  description:
    "Premium Afghani sheep casings processed and graded in Multan, Pakistan. High tensile strength for high-speed sausage stuffers. EU, HACCP & Halal approved.",
  keywords: [
    "Afghani sheep casings",
    "Afghani sheep casings exporter Pakistan",
    "Afghan natural sheep casings",
    "halal Afghani casings",
  ],
  alternates: {
    canonical: "https://www.shahid-enterprises.com/afghani-sheep-casings",
  },
  openGraph: {
    title: "Afghani Sheep Casings Exporter | Shahid Enterprises",
    description:
      "Premium Afghani sheep casings processed and graded in Multan, Pakistan. High tensile strength for high-speed sausage stuffers. EU, HACCP & Halal approved.",
    url: "https://www.shahid-enterprises.com/afghani-sheep-casings",
    images: [
      "https://www.shahid-enterprises.com/images/afghani_sheep.webp",
      "https://www.shahid-enterprises.com/images/afghani_casings.webp",
      "https://www.shahid-enterprises.com/images/factory_interior_1.webp",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Afghani Sheep Casings Exporter",
    description: "Premium Afghani highland sheep casings for high-speed sausage lines. EU, HACCP & Halal approved.",
    images: ["https://www.shahid-enterprises.com/images/afghani_sheep.webp"],
  },
};

const afghaniPerformanceTable = [
  { feature: "Wall Elasticity", afghani: "High", standard: "Moderate", notes: "Stretches further without bursting on automated horns" },
  { feature: "Burst Resistance", afghani: "Excellent", standard: "Good", notes: "Withstands 30+ PSI on high-speed lines" },
  { feature: "Visual Clarity", afghani: "Milky-white, uniform", standard: "Variable", notes: "Consistent appearance preferred by premium brands" },
  { feature: "Stuffing Machine Compatibility", afghani: "Optimized for high-speed", standard: "Standard bore", notes: "Reduced nozzle wear" },
  { feature: "Cross-border Processing", afghani: "EU veterinary cert (06-MINFAL-SHE)", standard: "Local only", notes: "Ready for EU/GCC export" },
];

const afghaniProcessingFlow = [
  { step: "1", title: "Livestock Sourcing", desc: "Highland sheep from Afghanistan, vetted for HS Code 0504.00 compliance" },
  { step: "2", title: "Desliming & Cleaning", desc: "Thorough removal of fat, blood, and debris" },
  { step: "3", title: "Grading", desc: "Sorted by caliber and quality (AA-C)" },
  { step: "4", title: "Salt Curing", desc: "Wet-salted or dry-salted per customer spec" },
  { step: "5", title: "Micro Testing", desc: "Lab verification of tensile strength and clarity" },
  { step: "6", title: "Export Health/Halal Docs", desc: "Certificates prepared for EU/GCC customs" },
  { step: "7", title: "Packing", desc: "Food-grade HDPE barrels, 200-350 hanks per drum" },
];

export default function AfghaniSheepCasingsPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/afghani_sheep.webp"
            alt="Premium Afghani sheep casings processed and graded in Multan, Pakistan"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: "1.25rem" }}></div>
          <h1>Afghani Sheep Casings — Graded for High-Speed Sausage Lines</h1>
          <p>
            Highland Afghani sheep casings are prized across Germany, UK, Netherlands, and the Gulf for
            wall elasticity, burst resistance on automated stuffing horns, uniform milky-white appearance,
            and Pakistan cross-border processing/EU veterinary certification (06-MINFAL-SHE).
          </p>
        </div>
      </section>

      <section className="specContentSection">
        <div className="container">
          <h2>Afghani vs. Standard Sheep Casing Performance Comparison</h2>
          <div className="specTableWrap">
            <table className="specTable">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Afghani</th>
                  <th>Standard</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {afghaniPerformanceTable.map((row, i) => (
                  <tr key={i}>
                    <td>{row.feature}</td>
                    <td>{row.afghani}</td>
                    <td>{row.standard}</td>
                    <td>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Processing & Export Flow from Afghanistan → Multan → EU/GCC Ports</h2>
          <ol className="specList">
            {afghaniProcessingFlow.map((item) => (
              <li key={item.step}>
                <strong>{item.step}.</strong> {item.title}: {item.desc}
              </li>
            ))}
          </ol>

          <h2>Available Caliber & Packing Specs</h2>
          <p>
            200-350 hanks per food-grade HDPE export barrel/drum. Caliber range 14/16mm to 26/28mm.
          </p>
        </div>
      </section>

      <section className="specCtaSection">
        <div className="container">
          <h2>Request Samples or Bulk Pricing</h2>
          <p>
            Our export team responds within 24 hours. Contact us with your caliber and volume requirements.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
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