'use client';

import { useEffect, useRef, useState } from 'react';
import tpl from '@/app/home/HomeTemplate.module.css';

interface HomeStatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

// The server renders the final number, so 50+ appears in the HTML before any JavaScript runs.
// Respects prefers-reduced-motion and avoids flashing 0+ when already visible.
export default function HomeStatCounter({ end, suffix = '', prefix = '', label, duration = 2000 }: HomeStatCounterProps) {
  const [count, setCount] = useState(end);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasAnimated.current = true;
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      hasAnimated.current = true;
      return;
    }

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setCount(0);
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = progress * (2 - progress);
            setCount(Math.floor(eased * end));
            if (progress < 1) frame = requestAnimationFrame(step);
          };
          frame = requestAnimationFrame(step);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return (
    <div ref={ref} className={tpl.statItem}>
      <div className={tpl.statNumber}>
        {prefix}
        {count}
        {suffix}
      </div>
      <div className={tpl.statLabel}>{label}</div>
    </div>
  );
}
