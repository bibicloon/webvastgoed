import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Minimal Architectural Pointer Follower (Desktop fine-pointer only).
 * - Never hides the native cursor (clicks remain razor-precise with zero latency).
 * - Morphs into a crisp dark-glass pill badge when hovering [data-cursor="..."] surfaces.
 * - Re-evaluates hovered target on scroll AND resets immediately on route change.
 * - Completely inactive on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const { pathname } = useLocation();
  const cursorRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100, active: false });
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  // Immediately clear any pill label upon client-side route navigation
  useEffect(() => {
    setLabel('');
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const syncLabelAtPoint = (x, y, targetNode) => {
      const node = targetNode || document.elementFromPoint(x, y);
      const cursorTarget = node?.closest?.('[data-cursor]');
      const nextLabel = cursorTarget ? cursorTarget.getAttribute('data-cursor') || '' : '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onMove = (e) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      if (!posRef.current.active) {
        currentX = e.clientX;
        currentY = e.clientY;
        posRef.current.active = true;
        setVisible(true);
      }
      syncLabelAtPoint(e.clientX, e.clientY, e.target);
    };

    const onScroll = () => {
      if (!posRef.current.active) return;
      syncLabelAtPoint(posRef.current.x, posRef.current.y, null);
    };

    const onLeave = () => {
      posRef.current.active = false;
      setVisible(false);
      setLabel('');
    };

    const loop = () => {
      currentX += (posRef.current.x - currentX) * 0.2;
      currentY += (posRef.current.y - currentY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`wv-cursor ${visible ? 'is-visible' : ''} ${label ? 'has-label' : ''}`.trim()}
      aria-hidden="true"
    >
      {label ? (
        <span className="wv-cursor-pill">{label}</span>
      ) : (
        <span className="wv-cursor-dot" />
      )}
    </div>
  );
}
