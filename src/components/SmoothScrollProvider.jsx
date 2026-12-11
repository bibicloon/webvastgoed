import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/**
 * Butter-smooth 60fps inertia scroll (Lenis) + zero-recalc GPU parallax & progress sync.
 *
 * Performance rules:
 * - NEVER writes CSS variables to document.documentElement on scroll (avoids full-DOM style recalc!).
 * - Updates only the progress bar transform and visible [data-parallax] hero backgrounds directly via GPU transform3d.
 * - Automatically disables inertia when prefers-reduced-motion: reduce is active.
 * - Preserves native scrolling inside open <dialog> modals and [data-lenis-prevent].
 */
export default function SmoothScrollProvider({ children }) {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef(null);
  const barRef = useRef(null);
  const parallaxNodesRef = useRef([]);

  // Refresh cached [data-parallax] elements on every route change (zero DOM queries per frame!)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    parallaxNodesRef.current = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
      el,
      speed: Number.parseFloat(el.getAttribute('data-parallax') || '0.16') || 0.16,
    }));
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = () => window.innerWidth > 960;
    let scrolledState = false;

    const syncVisuals = (scrollY, limit) => {
      const maxScroll = limit > 0 ? limit : Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextScrolled = scrollY > 24;
      if (nextScrolled !== scrolledState) {
        scrolledState = nextScrolled;
        root.classList.toggle('is-scrolled', nextScrolled);
      }

      if (!reducedMotion && isDesktop()) {
        const vh = window.innerHeight;
        for (const item of parallaxNodesRef.current) {
          const parent = item.el.parentElement;
          if (!parent) continue;
          const rect = parent.getBoundingClientRect();
          // Only transform when the band is near or inside the viewport
          if (rect.bottom >= -120 && rect.top <= vh + 120) {
            const offset = -rect.top * item.speed;
            item.el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          }
        }
      }
    };

    if (reducedMotion) {
      const onNativeScroll = () => syncVisuals(window.scrollY, 0);
      onNativeScroll();
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.25,
      prevent: (node) => {
        if (document.querySelector('dialog[open]')) return true;
        return Boolean(node?.closest?.('[data-lenis-prevent]'));
      },
    });

    lenisRef.current = lenis;
    root.classList.add('lenis', 'lenis-smooth');

    lenis.on('scroll', ({ scroll, limit }) => {
      syncVisuals(scroll, limit);
    });

    syncVisuals(window.scrollY, 0);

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

  // Reset scroll position cleanly on route changes (or glide smoothly to hash anchor)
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
