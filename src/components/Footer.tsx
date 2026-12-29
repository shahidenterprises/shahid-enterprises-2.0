import Link from 'next/link';
import Logo from './Logo';
import AnimatedSection from './AnimatedSection';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="site-footer">
      <div className={styles.topGlow} aria-hidden="true" />

      <AnimatedSection>
        <div className={styles.footerGrid}>
          {/* Column 1: Brand Info (spans 2 columns on desktop like coffee-test) */}
          <div className={`${styles.footerCol} ${styles.footerAbout}`}>
            <div>
              <Link href="/" className={styles.footerBrand}>
                <span className={styles.footerLogo}>
                  <Logo width={32} height={32} />
                </span>
                <h4>Shahid Enterprises</h4>
              </Link>
              <p>
                A trusted name in natural casing manufacturing and export since the 1970s.
                We deliver premium quality sheep and goat casings to meat processors in Europe and the Gulf,
                backed by decades of expertise and international certifications.
              </p>
            </div>

            <div className={styles.aboutBottom}>
              <div className={styles.socialLinks}>
                <a href="#" id="footer-social-fb" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <a href="https://www.linkedin.com/company/shahidenterprises-official/" id="footer-social-li" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href="https://wa.me/923059312383" id="footer-social-wa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </a>
              </div>
              <p className={styles.copyright}>
                © {currentYear} Shahid Enterprises. All rights reserved. Premium Natural Casings Exporter from Pakistan.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.footerCol}>
            <h4>Quick Links</h4>
            <div className={styles.footerLinks}>
              <Link href="/" id="footer-link-home">Home</Link>
              <Link href="/about" id="footer-link-about">About Us</Link>
              <Link href="/products" id="footer-link-products">Our Products</Link>
              <Link href="/certifications" id="footer-link-certifications">Certifications</Link>
              <Link href="/testimonials" id="footer-link-testimonials">Testimonials</Link>
            </div>
          </div>

          {/* Column 3: Casings & Specs */}
          <div className={styles.footerCol}>
            <h4>Casings</h4>
            <div className={styles.footerLinks}>
              <Link href="/natural-sheep-casings" id="footer-link-natural-sheep">Natural Sheep Casings</Link>
              <Link href="/afghani-sheep-casings" id="footer-link-afghani-sheep">Afghani Sheep Casings</Link>
              <Link href="/goat-casings" id="footer-link-goat">Goat Casings</Link>
              <Link href="/sheep-casings-calibers" id="footer-link-calibers">Casing Calibers</Link>
            </div>
          </div>

          {/* Column 4: Legal & Support */}
          <div className={styles.footerCol}>
            <h4>Legal &amp; Support</h4>
            <div className={styles.footerLinks}>
              <Link href="/faq" id="footer-link-faq">FAQ</Link>
              <Link href="/privacy-policy" id="footer-link-privacy">Privacy Policy</Link>
              <Link href="/terms" id="footer-link-terms">Terms &amp; Conditions</Link>
              <Link href="/export-markets" id="footer-link-markets">Global Reach</Link>
              <Link href="/contact" id="footer-link-contact">Contact Us</Link>
            </div>
          </div>

          {/* Column 5: Contact */}
          <div className={styles.footerCol}>
            <h4>Contact Us</h4>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Behind+Dream+Land+Cinema,+Jilani+Road,+Multan,+Pakistan"
              id="footer-contact-address"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <div className={styles.contactIcon}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <p>
                <strong>Address</strong>
                Behind Dream Land Cinema, Jilani Road, Multan, Pakistan
              </p>
            </a>
            <a href="mailto:contact@shahid-enterprises.com" id="footer-contact-email" className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <p>
                <strong>Email</strong>
                contact@shahid-enterprises.com
              </p>
            </a>
            <a href="tel:+923059312383" id="footer-contact-phone" className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <p>
                <strong>Phone</strong>
                +92-3059312383
              </p>
            </a>
          </div>
        </div>

        {/* Bottom Certifications & Signature Strip matching coffee-test Footer */}
        <div className={styles.footerBottomBar}>
          <div className={styles.certRow}>
            <div className={styles.certItem}>
              <span className={styles.certDot}></span> EU Export Licensed
            </div>
            <div className={styles.certItem}>
              <span className={styles.certDot}></span> HACCP Approved
            </div>
            <div className={styles.certItem}>
              <span className={styles.certDot}></span> Halal Certified
            </div>
            <div className={styles.certItem}>
              <span className={styles.certDot}></span> FBR Approved
            </div>
          </div>

          <div className={styles.watermark}>
            SHAHID ENTERPRISES // SINCE 1970
          </div>
        </div>
      </AnimatedSection>
    </footer>
  );
}
