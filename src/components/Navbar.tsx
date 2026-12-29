'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import Logo from './Logo';
import styles from './Navbar.module.css';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/export-markets', label: 'Global Reach' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const spring = { type: 'spring' as const, stiffness: 220, damping: 38 };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollY } = useScroll();

  const isHomePage = pathname === '/';
  const mobileOpen = openPathname === pathname;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 60);
  });

  useEffect(() => {
    const syncLayout = () => {
      setScrolled(window.scrollY > 60);
      setIsMobileViewport(window.innerWidth < 1024);
    };
    const rafId = requestAnimationFrame(syncLayout);
    window.addEventListener('resize', syncLayout);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncLayout);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const initialMotion = {
    maxWidth: 1200,
    width: '100%',
    y: 0,
    backgroundColor: 'rgba(0, 0, 0, 0)',
    backdropFilter: 'blur(0px)',
    boxShadow: 'none',
    paddingLeft: isMobileViewport ? 12 : 24,
    paddingRight: isMobileViewport ? 12 : 24,
    paddingTop: isMobileViewport ? 10 : 14,
    paddingBottom: isMobileViewport ? 10 : 14,
  };

  const scrolledMotion = {
    maxWidth: isMobileViewport ? 560 : 940,
    width: isMobileViewport ? 'calc(100% - 24px)' : '92%',
    y: isMobileViewport ? 10 : 16,
    backgroundColor: 'rgba(10, 10, 12, 0.8)',
    backdropFilter: 'blur(12px)',
    boxShadow:
      '0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(255, 255, 255, 0.1), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05)',
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 8,
    paddingBottom: 8,
  };

  return (
    <>
      <header className={styles.navOuter} id="main-nav">
        <motion.div
          initial={initialMotion}
          animate={scrolled ? scrolledMotion : initialMotion}
          transition={spring}
          className={`${styles.navPill} ${scrolled ? styles.scrolled : ''} ${mobileOpen ? styles.menuOpen : ''}`}
        >
          <nav className={styles.navInner} aria-label="Main navigation">
            <div className={styles.leftGroup}>
              {!isHomePage && (
                <button
                  onClick={() => router.back()}
                  className={styles.backButton}
                  aria-label="Go back"
                  id="nav-back-button"
                  type="button"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              <Link href="/" className={styles.logo} id="nav-logo">
                <span className={styles.logoIcon}>
                  <Logo width={scrolled ? 26 : 30} height={scrolled ? 26 : 30} />
                </span>
                <span className={styles.logoText}>Shahid Enterprises</span>
              </Link>
            </div>

            <div
              className={`${styles.navLinks} ${scrolled ? styles.navLinksScrolled : ''}`}
              id="desktop-nav-links"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {navItems.map((item, index) => {
                const isActive = pathname === item.href;
                const isHovered = hoveredIndex === index;
                return (
                  <div key={item.href} className={styles.navItemWrap}>
                    {isHovered && (
                      <motion.div
                        layoutId="navbar-hovered-pill"
                        className={styles.hoverPill}
                        transition={spring}
                      />
                    )}
                    <Link
                      href={item.href}
                      id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      onMouseEnter={() => setHoveredIndex(index)}
                      className={`${styles.navLink} ${isActive ? styles.active : ''} ${isHovered ? styles.hoveredText : ''}`}
                    >
                      {item.label}
                    </Link>
                  </div>
                );
              })}
            </div>

            <div className={styles.rightGroup}>
              <Link
                href="/contact"
                id="nav-cta-quote"
                className={`${styles.navCta} ${styles.desktopOnly}`}
              >
                Get a Quote
              </Link>

              <button
                type="button"
                className={`${styles.menuToggle} ${mobileOpen ? styles.open : ''}`}
                onClick={() => setOpenPathname(mobileOpen ? null : pathname)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                id="mobile-menu-toggle"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </motion.div>
      </header>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`} id="mobile-nav-menu">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            id={`mobile-nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => setOpenPathname(null)}
            className={`${styles.mobileNavLink} ${pathname === item.href ? styles.mobileActive : ''}`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          id="mobile-nav-cta-quote"
          onClick={() => setOpenPathname(null)}
          className={styles.mobileCta}
        >
          Get a Quote
        </Link>
      </div>
    </>
  );
}
