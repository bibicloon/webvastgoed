import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Non-blocking Architectural Route Transition.
 * - Initial SSR / first load paints immediately with zero veil or LCP delay.
 * - Subsequent client-side route switches play a crisp 320ms masked rise entrance.
 */
export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const hasMountedRef = useRef(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const el = wrapperRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.remove('page-enter-active');
    // Force single frame reflow to replay CSS route entrance cleanly
    void el.offsetWidth;
    el.classList.add('page-enter-active');
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="page-transition-shell">
      {children}
    </div>
  );
}
