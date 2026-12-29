'use client';

import { useEffect, useState } from 'react';
import tpl from '@/app/home/HomeTemplate.module.css';

interface Review {
  text: string;
  author: string;
  company: string;
  country: string;
  rating?: number;
}

const HOME_DECK_INTERVAL_MS = 3200;

// Template "People love us" deck. Auto-rotates continuously; also advances on hover or keyboard arrows.
// All reviews stay in the page text. Only the front one is shown to assistive technology.
export default function HomeTestimonialDeck({ items }: { items: Review[] }) {
  const [front, setFront] = useState(0);
  const count = items.length;
  const next = () => setFront((f) => (f + 1) % count);
  const previous = () => setFront((f) => (f - 1 + count) % count);

  useEffect(() => {
    if (count <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setFront((f) => (f + 1) % count);
    }, HOME_DECK_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <div className={tpl.deckWrap}>
      <div
        className={tpl.deck}
        tabIndex={0}
        onMouseEnter={next}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            next();
          }
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') previous();
        }}
      >
        {items.map((t, i) => {
          const offset = (i - front + count) % count;
          const style: React.CSSProperties =
            offset === 0
              ? { transform: 'translateY(0) scale(1)', zIndex: 3, opacity: 1 }
              : offset === 1
                ? { transform: 'translateY(-14px) scale(0.95)', zIndex: 2, opacity: 1 }
                : { transform: 'translateY(-28px) scale(0.9)', zIndex: 1, opacity: 0.7 };
          const initials = t.author.split(' ').map((n) => n[0]).join('');
          const rating = t.rating ?? 5;
          return (
            <article key={t.author} className={tpl.deckCard} style={style} aria-hidden={offset === 0 ? undefined : true}>
              <span className={tpl.deckGlyph}>&ldquo;</span>
              <div className={tpl.deckStars}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} style={{ opacity: s < rating ? 1 : 0.25 }}>
                    ★
                  </span>
                ))}
              </div>
              <p className={tpl.deckQuote}>&ldquo;{t.text}&rdquo;</p>
              <div className={tpl.deckHead}>
                <div className={tpl.deckAvatar}>{initials}</div>
                <div>
                  <h4 className={tpl.deckName}>{t.author}</h4>
                  <p className={tpl.deckMeta}>
                    {t.company} — {t.country}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
