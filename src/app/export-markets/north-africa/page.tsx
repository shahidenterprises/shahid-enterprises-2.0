import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import heroStyles from '@/app/PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: "Halal Sheep Casings Exporter North Africa",
  description:
    "Halal-certified natural sheep casings for North African markets. Complete health & export docs, reliable shipping. EU Reg #06-MINFAL-SHE, HACCP #191583.",
  keywords: [
    "halal sheep casings Morocco",
    "sheep casings export Algeria Tunisia Egypt",
    "North Africa natural casings exporter",
    "Arabic documentation casings",
  ],
  alternates: {
    canonical: "https://www.shahid-enterprises.com/export-markets/north-africa",
  },
  openGraph: {
    title: "Halal Sheep Casings Exporter North Africa",
    description:
      "Halal-certified natural sheep casings for North African markets (Morocco, Algeria, Tunisia, Egypt). Complete health & export documentation, reliable shipping schedules. EU Reg #06-MINFAL-SHE, HACCP #191583.",
    url: "https://www.shahid-enterprises.com/export-markets/north-africa",
    images: [{ url: "https://www.shahid-enterprises.com/images/logistics_global.webp", width: 1200, height: 630, alt: "North Africa sheep casings export from Pakistan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Halal Sheep Casings Exporter North Africa | Shahid Enterprises Pakistan",
    description: "Halal-certified natural sheep casings for North African markets. Arabic documentation and reliable shipping schedules.",
    images: ["https://www.shahid-enterprises.com/images/logistics_global.webp"],
  },
};

const northAfricaDocs = [
  { title: "Commercial Invoice", desc: "Required for all North African customs clearance" },
  { title: "Certificate of Origin", desc: "Verifies Pakistani origin for North African markets" },
  { title: "Health Certificate", desc: "Veterinary certification of animal health" },
  { title: "Halal Certificate", desc: "Halal certification recognized in North Africa" },
  { title: "Phytosanitary Certificate", desc: "Plant health compliance (if applicable)" },
  { title: "Export Permit", desc: "Country-specific export authorization" },
];

const northAfricaRegulations = [
  { title: "Local Halal Requirements", desc: "Country-specific Halal certification requirements" },
  { title: "Import Permits", desc: "Required for each North African country" },
  { title: "Customs Duties", desc: "Varying duty rates by destination country" },
  { title: "Documentation Legalization", desc: "Some countries require embassy legalization" },
];

const northAfricaShipping = [
  { method: "Sea Freight", time: "30-45 days", temp: "Temperature-controlled containers" },
  { method: "Land/Road", time: "15-25 days (overland)", temp: "Reefer trucks" },
  { method: "Air Freight", time: "5-7 days", temp: "Express cool chain" },
];

export default function NorthAfricaPage() {
  return (
    <>
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/logistics_global.webp"
            alt="North Africa sheep casings export from Pakistan to Morocco Algeria Tunisia Egypt"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: "1.25rem" }}></div>
          <h1>Halal Sheep Casings Exporter to North Africa</h1>
          <p>
            Shahid Enterprises supplies Halal-certified natural sheep casings to North African markets
            including Morocco, Algeria, Tunisia, and Egypt. Complete health and export documentation
            and reliable shipping schedules ensure your orders arrive on time and in perfect condition.
          </p>
        </div>
      </section>

      <section style={{ padding: "var(--section-padding) 0" }}>
        <div className="container">
          <h2>Required North African Documentation</h2>
          <p>All shipments to North African countries require the following documents:</p>
          <ul style={{ paddingLeft: "2rem", marginTop: "1.5rem" }}>
            {northAfricaDocs.map((doc, i) => (
              <li key={i} style={{ marginBottom: "0.5rem" }}>
                <strong>{doc.title}.</strong> {doc.desc}
              </li>
            ))}
          </ul>

          <h2>North African Regulatory Compliance</h2>
          <p>We comply with all local requirements for each destination:</p>
          <ul style={{ paddingLeft: "2rem", marginTop: "1.5rem" }}>
            {northAfricaRegulations.map((reg, i) => (
              <li key={i} style={{ marginBottom: "0.5rem" }}>
                <strong>{reg.title}.</strong> {reg.desc}
              </li>
            ))}
          </ul>

          <h2>Shipping & Logistics to North Africa</h2>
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
              {northAfricaShipping.map((ship, i) => (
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
              Request North African Documentation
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