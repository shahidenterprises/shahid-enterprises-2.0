import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "EU Approved Sheep Casings Exporter Europe",
  description:
    "EU-approved natural sheep casings for European meat processors. Full documentation, TRACES compliance, temp-controlled shipping. EU Reg #06-MINFAL-SHE.",
  keywords: [
    "EU approved sheep casings Germany",
    "sheep casings export Germany Netherlands France",
    "natural casings Europe supplier",
    "halal sheep casings Europe",
  ],
  alternates: {
    canonical: "https://www.shahid-enterprises.com/export-markets/europe",
  },
  openGraph: {
    title: "EU Approved Sheep Casings Exporter Europe",
    description:
      "EU-approved natural sheep casings for European meat processors. Full documentation, TRACES compliance, temperature-controlled shipping. EU Reg #06-MINFAL-SHE, HACCP #191583, Halal certified.",
    url: "https://www.shahid-enterprises.com/export-markets/europe",
    images: [{ url: "https://www.shahid-enterprises.com/images/logistics_global.webp", width: 1200, height: 630, alt: "EU sheep casings export from Pakistan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EU Approved Sheep Casings Exporter Germany | Shahid Enterprises Pakistan",
    description: "EU-approved natural sheep casings for German meat processors. Full documentation and TRACES compliance.",
    images: ["https://www.shahid-enterprises.com/images/logistics_global.webp"],
  },
};

const europeDocs = [
  { title: "Commercial Invoice", desc: "Required for all EU customs clearance" },
  { title: "Certificate of Origin", desc: "Verifies Pakistani origin for EU preferential tariffs" },
  { title: "Health Certificate", desc: "Veterinary certification of animal health" },
  { title: "Halal Certificate", desc: "EU-recognized Halal certification for Muslim-majority markets" },
  { title: "Phytosanitary Certificate", desc: "Plant health compliance (if applicable)" },
  { title: "TRACES Document", desc: "EU animal health online system requirements" },
];

const europeRegulations = [
  { title: "EU Regulation 2019/627", desc: "Import controls for animal products from non-EU countries" },
  { title: "TRACES System", desc: "Transparency and Security Controls for exchanges of animals, food, feed, and plants" },
  { title: "Veterinary Certificate Model", desc: "Standard model for EU member state veterinary approval" },
  { title: "Residue Monitoring Plan", desc: "Annual EU monitoring of veterinary medicinal residues" },
];

const europeShipping = [
  { method: "Sea Freight", time: "25-35 days", temp: "Temperature-controlled containers" },
  { method: "Road Freight", time: "5-10 days (neighboring EU)", temp: "Reefer trucks" },
  { method: "Air Freight", time: "2-3 days", temp: "Express cool chain" },
];

export default function EuropePage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/logistics_global.webp"
            alt="EU sheep casings export from Pakistan to Germany and Europe"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: "1.25rem" }}></div>
          <h1>EU Approved Sheep Casings Exporter to Germany & Europe</h1>
          <p>
            Shahid Enterprises supplies EU-approved natural sheep casings to German and wider European
            meat processors. Full documentation, TRACES compliance, and temperature-controlled shipping
            ensure seamless customs clearance and product integrity.
          </p>
        </div>
      </section>

      <section style={{ padding: "var(--section-padding) 0" }}>
        <div className="container">
          <h2>Required EU Documentation</h2>
          <p>All shipments to EU member states require the following documents for customs clearance:</p>
          <ul style={{ paddingLeft: "2rem", marginTop: "1.5rem" }}>
            {europeDocs.map((doc, i) => (
              <li key={i} style={{ marginBottom: "0.5rem" }}>
                <strong>{doc.title}.</strong> {doc.desc}
              </li>
            ))}
          </ul>

          <h2>EU Regulatory Compliance</h2>
          <p>Our facility holds all required certifications for European market access:</p>
          <ul style={{ paddingLeft: "2rem", marginTop: "1.5rem" }}>
            {europeRegulations.map((reg, i) => (
              <li key={i} style={{ marginBottom: "0.5rem" }}>
                <strong>{reg.title}.</strong> {reg.desc}
              </li>
            ))}
          </ul>

          <h2>Shipping & Logistics to Europe</h2>
          <p>Temperature-controlled options for every timeline:</p>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1.5rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #dee2e6" }}>
                <th style={{ padding: "0.5rem 1rem", textAlign: "left" }}>Method</th>
                <th style={{ padding: "0.5rem 1rem" }}>Transit Time</th>
                <th style={{ padding: "0.5rem 1rem" }}>Temperature</th>
              </tr>
            </thead>
            <tbody>
              {europeShipping.map((ship, i) => (
                <tr key={i} style={{ borderBottom: i % 2 === 0 ? "1px solid #e9ecef" : "none" }}>
                  <td style={{ padding: "0.5rem 1rem" }}>{ship.method}</td>
                  <td style={{ padding: "0.5rem 1rem" }}>{ship.time}</td>
                  <td style={{ padding: "0.5rem 1rem" }}>{ship.temp}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn--primary btn--large">
              Request EU Documentation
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