'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import styles from '@/app/Home.module.css';
import tpl from '@/app/home/HomeTemplate.module.css';
import HomeDotMap from './HomeDotMap';

const CertificateModal = dynamic(() => import('../CertificateModal'), { ssr: false });
const ContactForm = dynamic(() => import('../ContactForm'), { ssr: false });

// Orbit timing from the template reference. The outer ring turns counter-clockwise, the middle ring clockwise.
const OUTER_DURATION = 6.98;
const MIDDLE_DURATION = 15;

type LogoItem = { src: string; start: number; kind: 'eu' | 'halal' | 'fbr' };

const OUTER_LOGOS: LogoItem[] = [
  { src: '/images/eu_logo.svg', start: -34.5, kind: 'eu' },
  { src: '/images/halal_logo_new.webp', start: 150.4, kind: 'halal' },
  { src: '/images/fbr_logo.svg', start: 96.4, kind: 'fbr' },
];

const MIDDLE_LOGOS: LogoItem[] = [
  { src: '/images/halal_logo_new.webp', start: 129.3, kind: 'halal' },
  { src: '/images/eu_logo.svg', start: -44.9, kind: 'eu' },
];

const MARQUEE_LOGOS: { src: string; kind: 'eu' | 'halal' | 'fbr' }[] = [
  { src: '/images/eu_logo.svg', kind: 'eu' },
  { src: '/images/halal_logo_new.webp', kind: 'halal' },
  { src: '/images/fbr_logo.svg', kind: 'fbr' },
];

function logoImageStyle(kind: 'eu' | 'halal' | 'fbr'): React.CSSProperties {
  if (kind === 'eu') return { filter: 'brightness(0) invert(1)', objectFit: 'contain' };
  if (kind === 'halal') return { borderRadius: '9999px', objectFit: 'cover' };
  return { objectFit: 'contain' };
}

const centred = (d: number): React.CSSProperties => ({
  width: d,
  height: d,
  left: `calc(50% - ${d / 2}px)`,
  top: 52 - d / 2,
});

function OrbitRing({ diameter, duration, direction, logos }: { diameter: number; duration: number; direction: 1 | -1; logos: LogoItem[] }) {
  return (
    <div
      className={tpl.orbitTurn}
      style={{ ...centred(diameter), animationDuration: `${duration}s`, '--turn': `${direction * 360}deg` } as React.CSSProperties}
    >
      {logos.map((logo) => (
        <div key={`${logo.src}-${logo.start}`} className={tpl.orbitSpoke} style={{ transform: `rotate(${logo.start}deg)` }}>
          <div className={tpl.orbitTileWrap}>
            <div
              className={tpl.orbitTile}
              style={
                {
                  animationDuration: `${duration}s`,
                  '--from': `${-logo.start}deg`,
                  '--to': `${-logo.start - 360 * direction}deg`,
                } as React.CSSProperties
              }
            >
              <img src={logo.src} alt="" width={22} height={22} style={logoImageStyle(logo.kind)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Certified Quality card: the certificate logos turn around the centre.
function CertOrbit() {
  return (
    <div className={tpl.orbitStage} aria-hidden="true">
      <div className={tpl.orbitDisc} style={centred(276)} />
      <div className={tpl.orbitRing} style={centred(276)} />
      <div className={tpl.orbitRing} style={centred(160)} />
      <OrbitRing diameter={276} duration={OUTER_DURATION} direction={-1} logos={OUTER_LOGOS} />
      <OrbitRing diameter={160} duration={MIDDLE_DURATION} direction={1} logos={MIDDLE_LOGOS} />
    </div>
  );
}

// 50+ Years card: a logo marquee. The second set is hidden from assistive technology so it adds no extra text.
function LogoMarquee() {
  const set = (hidden: boolean) => (
    <div className={tpl.marqueeSet} aria-hidden={hidden ? 'true' : undefined}>
      {MARQUEE_LOGOS.map((logo, i) => (
        <div key={i} className={tpl.marqueeItem}>
          <img src={logo.src} alt="" width={30} height={30} style={logoImageStyle(logo.kind)} />
        </div>
      ))}
    </div>
  );
  return (
    <div className={tpl.marqueeWrap} aria-hidden="true">
      <div className={tpl.marqueeTrack}>
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}

export default function HomeBento() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <div className={tpl.bento}>
        <Link href="/certifications" className={`${tpl.bentoCard} ${tpl.spanTwo}`}>
          <CertOrbit />
          <div className={tpl.bentoText}>
            <h3>Certified Quality</h3>
            <p>EU approved, HACCP certified, and Halal compliant products meeting the strictest international standards.</p>
          </div>
        </Link>

        <Link href="/about" className={`${tpl.bentoCard} ${tpl.spanThree}`}>
          <LogoMarquee />
          <div className={tpl.bentoText}>
            <h3>50+ Years Experience</h3>
            <p>Since the 1970s, we have refined our processes and built lasting relationships with buyers in Europe and the Gulf.</p>
          </div>
        </Link>

        <Link href="/export-markets" className={`${tpl.bentoCard} ${tpl.spanThree}`}>
          <div className={tpl.bentoMapLayer}>
            <HomeDotMap />
          </div>
          <div className={tpl.bentoText}>
            <h3>Global Reach</h3>
            <p>Exporting to countries across Europe and the Gulf states with reliable logistics.</p>
          </div>
        </Link>

        <button type="button" className={`${tpl.bentoCard} ${tpl.spanTwo}`} onClick={() => setIsContactModalOpen(true)}>
          <div className={tpl.packImage}>
            <img src="/images/packaging.webp" alt="" style={{ width: '100%', height: '100%' }} />
          </div>
          <div className={tpl.packOverlay} />
          <div className={tpl.bentoText}>
            <h3>Custom Packaging</h3>
            <p>Export-grade packaging with OEM options, custom calibers, and bulk supply solutions for every need.</p>
          </div>
        </button>
      </div>

      <CertificateModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} scrollable={false} size="lg">
        <div className={styles.modalBody}>
          <div className={styles.modalHeader} style={{ marginBottom: '1rem' }}>
            <span className={styles.modalLabel}>Premium Natural Casings</span>
            <h2 className={styles.modalTitle}>Custom Export Inquiry</h2>
            <div className={styles.modalDivider} style={{ marginTop: '0.6rem' }}></div>
          </div>
          <ContactForm theme="dark" compact={true} />
        </div>
      </CertificateModal>
    </>
  );
}
