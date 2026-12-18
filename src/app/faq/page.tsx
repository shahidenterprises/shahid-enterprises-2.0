import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './FAQ.module.css';
import heroStyles from '../PageHero.module.css';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Natural Casings Export FAQ',
  description:
    "Answers to buyers' questions about natural sheep and goat casings from Pakistan. MOQ, calibers 14/16mmâ€“26/28mm, payment terms, shipping, Halal certification.",
  keywords: [
    "sheep casings MOQ minimum order",
    "natural casings caliber sizes",
    "sheep casings shipping Europe",
    "natural casings payment terms LC TT",
    "halal sheep casings certification questions",
    "goat casings bulk order Pakistan FAQ",
  ],
  openGraph: {
    title: 'Natural Casings Export FAQ',
    description:
      "Everything buyers need to know about ordering natural sheep casings and goat casings from Shahid Enterprises â€” calibers, MOQ, payment terms, shipping, and certifications.",
    url: "https://www.shahid-enterprises.com/faq",
    images: [{ url: "https://www.shahid-enterprises.com/images/hero_home_8k.webp", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/faq',
  },
};

const faqSections = [
  {
    title: 'Natural Casings Export FAQ',
    items: [
      {
        q: 'What is your minimum order quantity (MOQ)?',
        a: 'Our standard MOQ is [3000] hanks per shipment. We also offer trial/sample orders for new buyers. Contact us to discuss your specific requirements.',
      },
      {
        q: 'Can I request product samples before placing a bulk order?',
        a: 'Yes. We offer sample orders for qualified buyers. Please contact our export team with your company details and we will arrange samples.',
      },
    ],
  },
  {
    title: 'Natural Casings Export FAQ',
    items: [
      {
        q: 'What calibers of sheep casings do you offer?',
        a: 'We supply sheep casings in all standard calibers from 14/16mm up to 26/28mm, sorted by quality grades: AA, A, AB, B, and C.',
      },
      {
        q: 'Do you offer custom caliber sorting or private label packaging?',
        a: 'Yes. We offer OEM and custom sizing options. Contact us with your specifications and we will provide a tailored quote.',
      },
      {
        q: 'Are your products Halal certified?',
        a: 'Yes. All our products are sourced and processed under full Halal compliance, certified throughout the supply chain from sourcing to final packaging.',
      },
    ],
  },
  {
    title: 'Natural Casings Export FAQ',
    items: [
      {
        q: 'Which countries do you export to?',
        a: 'We currently export to Germany, Netherlands, UK, France, Italy, Spain, Poland, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, and more. Contact us if your country is not listed.',
      },
      {
        q: 'What are your payment terms?',
        a: 'We accept Letter of Credit (LC), Telegraphic Transfer (T/T), and advance payment. Terms are discussed and agreed upon per order.',
      },
      {
        q: 'How long does shipping take?',
        a: 'Sea freight to Europe typically takes 25â€“35 days. Gulf shipments take approximately 10â€“20 days. Air freight is available for urgent orders.',
      },
      {
        q: 'What shipping and export documents do you provide?',
        a: 'We provide: Commercial Invoice, Packing List, Certificate of Origin, Health Certificate, Halal Certificate, Phytosanitary Certificate, and Bill of Lading.',
      },
    ],
  },
  {
    title: 'Natural Casings Export FAQ',
    items: [
      {
        q: 'Are you EU approved for export?',
        a: 'Yes. Our facility holds a valid EU Export License for natural casings of animal origin, compliant with EU food safety regulations.',
      },
      {
        q: 'Can I visit or audit your facility?',
        a: 'Yes. We welcome facility visits and third-party audits. Please contact us to schedule in advance.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is your minimum order quantity (MOQ)?",
                "acceptedAnswer": { "@type": "Answer", "text": "Our standard MOQ is 3000 hanks per shipment. We also offer trial/sample orders for new buyers. Contact us to discuss your specific requirements." }
              },
              {
                "@type": "Question",
                "name": "Can I request product samples before placing a bulk order?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer sample orders for qualified buyers. Please contact our export team with your company details and we will arrange samples." }
              },
              {
                "@type": "Question",
                "name": "What calibers of sheep casings do you offer?",
                "acceptedAnswer": { "@type": "Answer", "text": "We supply sheep casings in all standard calibers from 14/16mm up to 26/28mm, sorted by quality grades: AA, A, AB, B, and C." }
              },
              {
                "@type": "Question",
                "name": "Do you offer custom caliber sorting or private label packaging?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer OEM and custom sizing options. Contact us with your specifications and we will provide a tailored quote." }
              },
              {
                "@type": "Question",
                "name": "Are your products Halal certified?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. All our products are sourced and processed under full Halal compliance, certified throughout the supply chain from sourcing to final packaging." }
              },
              {
                "@type": "Question",
                "name": "Which countries do you export to?",
                "acceptedAnswer": { "@type": "Answer", "text": "We export to Germany, Netherlands, UK, France, Italy, Spain, Poland, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Morocco, and more. Contact us if your country is not listed." }
              },
              {
                "@type": "Question",
                "name": "What are your payment terms?",
                "acceptedAnswer": { "@type": "Answer", "text": "We accept Letter of Credit (LC), Telegraphic Transfer (T/T), and advance payment. Terms are discussed and agreed upon per order." }
              },
              {
                "@type": "Question",
                "name": "How long does shipping take?",
                "acceptedAnswer": { "@type": "Answer", "text": "Sea freight to Europe typically takes 25â€“35 days. Gulf shipments take approximately 10â€“20 days. Air freight is available for urgent orders." }
              },
              {
                "@type": "Question",
                "name": "Are you EU approved for export?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our facility holds a valid EU Export License for natural casings of animal origin, compliant with EU food safety regulations." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image
            src="/images/logistics_global.webp"
            alt="Shahid Enterprises FAQ"
            fill
            priority
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about ordering and importing premium natural casings.</p>
        </div>
      </section>

      <section className={styles.faqList}>
        <div className="container">
          {faqSections.map((section, idx) => (
            <div key={idx} className={styles.faqGroup}>
              <AnimatedSection delay={idx * 100}>
                <h2>{section.title}</h2>
              </AnimatedSection>
              {section.items.map((item, i) => (
                <AnimatedSection key={i} delay={(idx * 100) + (i * 50)}>
                  <div className={styles.faqItem}>
                    <div className={styles.question}>
                      <span className={styles.qIcon}>Q:</span>
                      <h3>{item.q}</h3>
                    </div>
                    <div className={styles.answer}>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className={styles.faqCta} id="faq-cta-section">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <AnimatedSection>
            <h2 id="faq-cta-title">Still have questions?</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>
              Our expert support team is always ready to help you with your specific requirements.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" id="faq-cta-email" className="btn btn--primary">
                Email Our Team
              </Link>
              <a href="https://wa.me/923059312383" id="faq-cta-whatsapp" className="btn btn--outline" target="_blank" rel="noopener noreferrer">
                WhatsApp Inquiry
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}


