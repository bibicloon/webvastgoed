import { useEffect, useRef } from 'react';
import { progressFromRect } from './blueprintTimeline';

const DESKTOP_BREAKPOINT_PX = 960;

/**
 * Compute scroll progress p in [0, 1] for a sticky section at most once per animation frame.
 * Zero React state updates per frame: callers mutate DOM/SVG refs inside onFrame.
 */
export function useSectionProgress(sectionRef, onFrame, { enabled = true } = {}) {
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const target = sectionRef?.current;
    if (!target) return undefined;

    let rafId = 0;
    let isNear = true;

    const getIsDesktop = () => window.innerWidth > DESKTOP_BREAKPOINT_PX;

    const measure = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const p = progressFromRect(rect.top, rect.height, window.innerHeight);
      onFrameRef.current(p, getIsDesktop());
    };

    const schedule = () => {
      if (!isNear || rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    const forceMeasure = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      measure();
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const wasNear = isNear;
            isNear = entry.isIntersecting;
            if (isNear) {
              schedule();
            } else if (wasNear) {
              // Snap cleanly to 0 or 1 when leaving the buffered viewport zone
              scheduleOnceOutside();
            }
          }
        },
        { rootMargin: '200px 0px 200px 0px', threshold: 0 }
      );
      observer.observe(target);
    }

    function scheduleOnceOutside() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', forceMeasure, { passive: true });
    window.addEventListener('orientationchange', forceMeasure, { passive: true });

    // Immediate measurement covers initial load, mid-section reload, and back navigation
    measure();

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', forceMeasure);
      window.removeEventListener('orientationchange', forceMeasure);
    };
  }, [sectionRef, enabled]);
}
