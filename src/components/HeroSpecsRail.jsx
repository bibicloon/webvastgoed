import React, { useEffect, useRef } from 'react';

const SPECS = [
  {
    id: 'price',
    value: 'Vanaf €\u00A0300,-',
    label: 'Tijdelijke Portfolio Actie',
  },
  {
    id: 'days',
    value: '5 tot 10 werkdagen',
    label: 'Compleet live op uw domein',
  },
  {
    id: 'custom',
    value: '100% maatwerk',
    label: 'Zonder WordPress of plugins',
  },
  {
    id: 'ownership',
    value: '100% eigendom',
    label: 'Geen verplichte contracten',
  },
];

/**
 * Architectural hero specs bar with SSR-safe final values.
 * Animates top hairline draw + short cubic ease-out count-up once when entering view.
 */
export default function HeroSpecsRail() {
  const railRef = useRef(null);
  const lineRef = useRef(null);
  const priceRef = useRef(null);
  const daysRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const railEl = railRef.current;
    if (!railEl) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lineRef.current?.classList.add('is-drawn');
      return undefined;
    }

    let rafId = 0;
    let hasPlayed = false;

    const startAnimation = () => {
      if (hasPlayed) return;
      hasPlayed = true;
      lineRef.current?.classList.add('is-drawn');

      const durationMs = 680;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);

        if (priceRef.current) {
          const val = Math.round(eased * 300);
          priceRef.current.textContent = `Vanaf €\u00A0${val},-`;
        }
        if (daysRef.current) {
          const endDays = Math.max(5, Math.round(5 + eased * 5));
          daysRef.current.textContent = `5 tot ${endDays} werkdagen`;
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const rect = railEl.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      startAnimation();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    if (typeof IntersectionObserver === 'undefined') {
      startAnimation();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(railEl);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={railRef} className="home-hero-rail">
      <div ref={lineRef} className="hero-rail-line" aria-hidden="true" />
      <div className="home-hero-specs" aria-label="Kernfeiten Webvastgoed">
        {SPECS.map((item) => {
          const valRef =
            item.id === 'price' ? priceRef : item.id === 'days' ? daysRef : null;
          return (
            <div key={item.id} className="home-hero-spec-item">
              <span ref={valRef} className="font-serif tabular-nums home-hero-spec-val">
                {item.value}
              </span>
              <span className="home-hero-spec-label">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
