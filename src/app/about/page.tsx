import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './About.module.css';
import heroStyles from '../PageHero.module.css';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us — Natural Casings Since 1970',
  description:
    "Family-owned natural casings manufacturer and exporter in Multan, Pakistan since the 1970s. EU-licensed, HACCP-certified, Halal-compliant supplier.",
  keywords: [
    "about Shahid Enterprises natural casings Pakistan",
    "natural casings manufacturer Multan Pakistan",
    "sheep casings company since 1970s",
    "family owned natural casing exporter Pakistan",
    "EU licensed casings manufacturer Pakistan",
  ],
  openGraph: {
    title: 'About Us — Natural Casings Since 1970',
    description:
      "Family-owned natural casings manufacturer and exporter based in Multan, Pakistan since the 1970s. EU-licensed, HACCP-certified, and Halal-compliant supplier of natural sheep and goat casings.",
    url: "https://www.shahid-enterprises.com/about",
    images: [{ url: "https://www.shahid-enterprises.com/images/factory.webp", width: 1200, height: 630, alt: "Shahid Enterprises natural casings processing facility, Multan Pakistan" }],
  },
  alternates: {
    canonical: 'https://www.shahid-enterprises.com/about',
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className={heroStyles.pageHero}>
        <div className={heroStyles.heroBg}>
          <Image 
            src="/images/factory.webp" 
            alt="Shahid Enterprises heritage natural casing processing facility in Multan, Pakistan" 
            fill 
            priority 
            className={heroStyles.heroImage}
            sizes="100vw"
          />
        </div>
        <div className={heroStyles.heroOverlay} />
        <div className={`container ${heroStyles.heroContent}`}>
          <div className="accent-line accent-line--center" style={{ marginBottom: '1.25rem' }}></div>
          <h1>Our Legacy of Excellence</h1>
          <p>Five decades of manufacturing premium natural casings, trusted by meat processors across Europe and the Gulf.</p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact" id="about-hero-cta-quote" className="btn btn--accent">
              Work With Us â†’
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={styles.storyGrid}>
            <AnimatedSection>
              <div className={styles.storyImage}>
                <Image 
                  src="/images/factory.webp" 
                  alt="Modern cleaning and grading facility for high-quality natural sheep casings" 
                  fill 
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <div className={styles.storyContent}>
                <h3>A Heritage of Quality Since the 1970s</h3>
                <p>
                  Shahid Enterprises was founded in the 1970s with a vision to bring Pakistan&apos;s finest 
                  natural casings to the international market. What began as a small family operation has grown 
                  into one of Pakistan&apos;s most trusted names in the natural casing industry.
                </p>
                <p>
                  With over five decades of expertise, we have perfected our sourcing, processing, and 
                  export capabilities. Our deep understanding of the industry, combined with a commitment 
                  to international quality standards, has made us the preferred supplier for leading meat 
                  processors across Europe and the Gulf.
                </p>
                <p>
                  Today, Shahid Enterprises stands as a symbol of reliability, quality, and trust â€” 
                  values instilled by our founders and upheld by every member of our team.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timeline}>
        <div className="container">
          <AnimatedSection>
            <SectionHeading
              label="Our Journey"
              title="Milestones That Define Us"
            />
          </AnimatedSection>
          <div className={styles.timelineList}>
            {[
              { year: '1970s', title: 'About Us — Natural Casings Since 1970', desc: 'Shahid Enterprises established as a family business, processing and supplying natural casings locally.' },
              { year: '1980s', title: 'About Us — Natural Casings Since 1970', desc: 'Expanded operations to serve regional markets across Pakistan and neighboring countries.' },
              { year: '1990s', title: 'About Us — Natural Casings Since 1970', desc: 'Began exporting to Gulf countries and established our first European trade partnerships.' },
              { year: '2000s', title: 'About Us — Natural Casings Since 1970', desc: 'Achieved EU export license, HACCP certification, and Halal compliance to access premium markets.' },
              { year: '2010s', title: 'About Us — Natural Casings Since 1970', desc: 'Grown our international presence with modern processing facilities and advanced quality control in key export markets.' },
              { year: 'Present', title: 'About Us — Natural Casings Since 1970', desc: 'Recognized as one of Pakistan\'s leading natural casing exporters with a focus on sustainability and innovation.' },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineYear}>{item.year}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className={styles.founderSection}>
        <div className="container">
          <div className={styles.founderGrid}>
            <AnimatedSection>
              <div className={styles.founderImage}>
                <Image 
                  src="/images/ceo_enhanced.webp" 
                  alt="Muhammad Abdullah, CEO of Shahid Enterprises â€” Driving global growth in the natural casings industry" 
                  fill 
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <div className={styles.founderContent}>
                <div className="accent-line" style={{ marginBottom: '1rem' }}></div>
                <span className={styles.founderTitle}>CEO &amp; Principal</span>
                <h3>Muhammad Abdullah</h3>
                <p>
                  At Shahid Enterprises, we combine over 50 years of heritage with modern innovation to deliver premium natural casings to the global market. Our steady growth is anchored in a single, unwavering principle: <strong>Trust</strong>.
                </p>
                <p>
                  We recognize that in international trade, reliability and transparency are as vital as the product itself. Every shipment from our facility reflects our strict adherence to global food safety standards. We view our clients as long-term partners and remain dedicated to supporting your success through sustainable sourcing and ethical business practices.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection}>
        <div className="container">
          <AnimatedSection>
            <SectionHeading
              label="Our Values"
              title="What Drives Us Every Day"
              subtitle="Our core values guide every aspect of our operations â€” from sourcing to delivery."
            />
          </AnimatedSection>
          <div className={styles.valuesGrid}>
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'Every batch is tested and inspected against rigorous international standards before shipment.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'We build long-term relationships with our clients, treating each supplier partnership with care.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'EU, HACCP, and Halal compliance ensures our products meet the highest regulatory benchmarks in our target markets.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'Honest business practices, transparent pricing, and reliable delivery â€” always.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'We invest in technology, training, and process optimization to stay at the industry forefront.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
                ),
                title: 'About Us — Natural Casings Since 1970',
                desc: 'Responsible sourcing and eco-conscious processing methods for a better industry future.',
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className={styles.valueCard}>
                  <div className={styles.valueIcon}>{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className={styles.qualitySection}>
        <div className="container">
          <AnimatedSection>
            <SectionHeading
              label="Quality Assurance"
              title="Our 4-Step Quality Process"
              subtitle="Every casing goes through a rigorous quality control process before it reaches your facility."
              dark
            />
          </AnimatedSection>
          <div className={styles.qualityGrid}>
            {[
              { num: '01', title: 'About Us — Natural Casings Since 1970', desc: 'Premium raw materials selected from certified slaughterhouses under strict veterinary supervision.' },
              { num: '02', title: 'About Us — Natural Casings Since 1970', desc: 'State-of-the-art cleaning, grading, and caliber sorting using modern equipment and techniques.' },
              { num: '03', title: 'About Us — Natural Casings Since 1970', desc: 'Multi-point quality checks at every stage â€” visual, measurement, and laboratory testing.' },
              { num: '04', title: 'About Us — Natural Casings Since 1970', desc: 'Export-grade packaging with proper salting, sealing, and temperature-controlled storage.' },
            ].map((step, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className={styles.qualityStep}>
                  <div className={styles.qualityNumber}>{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className={styles.gallerySection}>
        <div className="container">
          <AnimatedSection>
            <SectionHeading
              label="Our Facility"
              title="State-of-the-Art Processing"
              subtitle="A glimpse inside our modern cleaning and grading facility in Multan, where precision meets tradition."
            />
          </AnimatedSection>
          <div className={styles.galleryGrid}>
            <AnimatedSection delay={100}>
              <div className={styles.galleryItem}>
                <Image 
                  src="/images/factory_interior_1.webp" 
                  alt="Natural sheep casing grading and caliber sorting facility â€” Shahid Enterprises, Multan Pakistan"
                  fill
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 300px"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className={styles.galleryItem}>
                <Image 
                  src="/images/factory_interior_2.webp" 
                  alt="Hygienic casing processing line at Shahid Enterprises manufacturing facility, HACCP certified"
                  fill
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 300px"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <div className={styles.galleryItem}>
                <Image 
                  src="/images/factory_interior_3.webp" 
                  alt="Export-grade natural casings quality inspection and packaging â€” Shahid Enterprises Multan"
                  fill
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 300px"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={400}>
              <div className={styles.galleryItem}>
                <Image 
                  src="/images/factory_interior_4.webp" 
                  alt="Salting and barrel packaging of natural sheep casings for international export â€” Shahid Enterprises"
                  fill
                  className={styles.stImg}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 300px"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Video Feature */}
      <section className={styles.videoSection}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.videoCard}>
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                preload="metadata"
                poster="/images/factory.webp"
                className={styles.factoryVideo}
              >
                <source src="/videos/factory_tour.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className={styles.videoOverlay}>
                <div className="accent-line" style={{ marginBottom: '1rem' }}></div>
                <h3>Watch Our Process</h3>
                <p>See how we maintain the highest standards of hygiene and quality in every casing we produce.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Export Process */}
      <section className={styles.processSection}>
        <div className="container">
          <AnimatedSection>
            <SectionHeading
              label="How We Work"
              title="Our Seamless Export Process"
              subtitle="From your initial inquiry to final delivery, we ensure a transparent and efficient global supply chain."
            />
          </AnimatedSection>
          <div className={styles.processGrid}>
            {[
                { 
                  num: '01', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'Fill out our contact form or WhatsApp us with your required calibers and specifications.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                },
                { 
                  num: '02', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'Our export team reviews your requirements and provides a competitive quote within 24 hours.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M16 8l2-2 2 2M12 18l-2-2-2 2M8 12l2-2 2 2"/></svg>
                },
                { 
                  num: '03', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'New buyers can request trial samples to verify our premium quality and sorting standards.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><polyline points="18 17 12 11 8 15 3 10"/></svg>
                },
                { 
                  num: '04', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'Once samples are approved, we finalize the purchase order and mutually agreed payment terms.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                },
                { 
                  num: '05', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'HACCP-monitored processing begins, with rigorous grading and sanitation protocols at every step.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                },
                { 
                  num: '06', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'All necessary health, halal, and export certificates are prepared for seamless customs clearance.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                },
                { 
                  num: '07', 
                  title: 'About Us — Natural Casings Since 1970', 
                  desc: 'Tracked sea or air freight delivery ensures your order arrives on time and in perfect condition.',
                  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                },
            ].map((step, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className={styles.processCard}>
                  <div className={styles.processNumber}>{step.num}</div>
                  <div className={styles.processIcon}>{step.icon}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}



