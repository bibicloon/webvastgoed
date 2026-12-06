import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/**
 * Studio-grade weighted inertia smooth scroll (Lenis) + GPU scroll progress sync.
 * - Strictly client-only (100% SSR / Googlebot safe).
 * - Automatically disabled when prefers-reduced-motion: reduce is active.
 * - Preserves native scrolling inside open <dialog> modals and [data-lenis-prevent].
 */
export default function SmoothScrollProvider({ children }) {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateScrollVars = (scrollY, limit) => {
      const maxScroll = limit > 0 ? limit : Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      root.style.setProperty('--scroll-y', `${Math.round(scrollY)}px`);
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      if (scrollY > 24) {
        root.classList.add('is-scrolled');
      } else {
        root.classList.remove('is-scrolled');
      }
    };

    // Always keep native fallback progress synced when reduced motion is enabled
    if (reducedMotion) {
      const onNativeScroll = () => updateScrollVars(window.scrollY, 0);
      onNativeScroll();
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      prevent: (node) => {
        if (document.querySelector('dialog[open]')) return true;
        return Boolean(node?.closest?.('[data-lenis-prevent]'));
      },
    });

    lenisRef.current = lenis;
    root.classList.add('lenis', 'lenis-smooth');

    lenis.on('scroll', ({ scroll, limit }) => {
      updateScrollVars(scroll, limit);
    });

    updateScrollVars(window.scrollY, 0);

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      root.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  // Reset scroll position immediately on route changes (or scroll smoothly to hash anchor)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -92 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    if (barRef.current) {
      barRef.current.style.transform = 'scaleX(0)';
    }
    document.documentElement.style.setProperty('--scroll-progress', '0');
    document.documentElement.classList.remove('is-scrolled');
  }, [pathname, hash]);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={barRef} className="scroll-progress-fill" />
      </div>
      {children}
    </>
  );
}
