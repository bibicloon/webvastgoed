import React, { useEffect, useRef, useState } from 'react';

/**
 * Minimal Architectural Pointer Follower (Desktop fine-pointer only).
 * - Never hides the native cursor (clicks remain razor-precise with zero latency).
 * - Morphs into a crisp dark-glass pill badge when hovering [data-cursor="..."] surfaces.
 * - Completely inactive on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let active = false;
    let rafId = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        currentX = targetX;
        currentY = targetY;
        active = true;
        setVisible(true);
      }
      const cursorTarget = e.target?.closest?.('[data-cursor]');
      const nextLabel = cursorTarget ? cursorTarget.getAttribute('data-cursor') || '' : '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => {
      active = false;
      setVisible(false);
      setLabel('');
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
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
