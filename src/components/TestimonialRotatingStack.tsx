'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from '@/app/testimonials/Testimonials.module.css';

export interface ReviewItem {
  text: string;
  author: string;
  company: string;
  country: string;
  rating?: number;
}

const ROTATE_INTERVAL_MS = 3000;

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = (index - activeIndex + total) % total;
  if (offset > Math.floor(total / 2)) {
    offset -= total;
  }
  return offset;
}

export default function TestimonialRotatingStack({ items }: { items: ReviewItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReduced = useReducedMotion();
  const pointerStartY = useRef<number | null>(null);

  const count = items.length;
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 768);
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    if (prefersReduced || count <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [prefersReduced, count]);

  const step1Y = isMobile ? 124 : 154;
  const step2Y = isMobile ? 198 : 242;
  const step3Y = isMobile ? 226 : 272;

  const springTransition = prefersReduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 165, damping: 25, mass: 0.92 };

  return (
    <div className={styles.stackSection} id="testimonials-stack">
      {/* Subtle monochrome spline echo behind the rotating stack */}
      <svg
        className={styles.stackBackdropSvg}
        viewBox="0 0 1200 620"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-60 440 C 180 440, 220 190, 460 220 C 700 250, 740 430, 960 320 C 1100 250, 1180 280, 1280 210"
          stroke="url(#stackWaveGrad)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="stackWaveGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="25%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.09)" />
            <stop offset="75%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
      </svg>

      <div
        className={styles.stackStage}
        tabIndex={0}
        role="region"
        aria-label="Client testimonials rotating card stack"
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            goNext();
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
          }
        }}
        onPointerDown={(e) => {
          pointerStartY.current = e.clientY;
        }}
        onPointerUp={(e) => {
          if (pointerStartY.current === null) return;
          const delta = pointerStartY.current - e.clientY;
          pointerStartY.current = null;
          if (Math.abs(delta) > 36) {
            if (delta > 0) goNext();
            else goPrev();
          }
        }}
      >
        <div className={styles.stackViewport}>
          {items.map((item, idx) => {
            const offset = getCircularOffset(idx, activeIndex, count);
            const absOffset = Math.abs(offset);
            const isFront = offset === 0;
            const isVisible = absOffset <= 2;

            const translateY =
              offset === 0
                ? 0
                : absOffset === 1
                  ? offset * step1Y
                  : absOffset === 2
                    ? Math.sign(offset) * step2Y
                    : Math.sign(offset) * step3Y;

            const scale =
              offset === 0 ? 1 : absOffset === 1 ? 0.85 : absOffset === 2 ? 0.7 : 0.56;

            const opacity = isVisible ? 1 : 0;
            const brightness =
              offset === 0 ? 1 : absOffset === 1 ? 0.72 : absOffset === 2 ? 0.44 : 0.25;

            const zIndex =
              offset === 0 ? 50 : absOffset === 1 ? 30 : absOffset === 2 ? 15 : 1;

            const initials = item.author
              .split(' ')
              .map((n) => n[0])
              .join('');
            const rating = item.rating ?? 5;

            return (
              <motion.article
                key={item.author}
                className={`${styles.stackCard} ${isFront ? styles.stackCardActive : ''}`}
                aria-hidden={isFront ? undefined : true}
                initial={false}
                animate={{
                  y: translateY,
                  scale,
                  opacity,
                  filter: `brightness(${brightness})`,
                }}
                transition={springTransition}
                style={{
                  zIndex,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  cursor: isFront ? 'default' : 'pointer',
                }}
                onClick={() => {
                  if (!isFront && isVisible) {
                    setActiveIndex(idx);
                  }
                }}
              >
                <span className={styles.stackQuoteGlyph} aria-hidden="true">
                  &ldquo;
                </span>

                <div className={styles.stackCardTop}>
                  <div className={styles.stackAvatar}>{initials}</div>
                  <div className={styles.stackAuthorBlock}>
                    <h3 className={styles.stackAuthor}>{item.author}</h3>
                    <p className={styles.stackMeta}>
                      {item.company} — {item.country}
                    </p>
                  </div>
                  <div className={styles.stackStars} aria-label={`${rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className={styles.stackStar}
                        style={{ opacity: starIdx < rating ? 1 : 0.24 }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <p className={styles.stackText}>&ldquo;{item.text}&rdquo;</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
