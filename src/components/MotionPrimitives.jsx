import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Architectural Scroll-Triggered Reveal (100% SSR & SEO safe).
 * Elements already in or above the viewport on mount stay visible immediately (0 LCP penalty).
 * Only elements below the fold animate cleanly on scroll with GPU-composited properties.
 *
 * Variants:
 * - "up": editorial elevation glide (translate3d + opacity)
 * - "curtain": Lusion-inspired GPU clip-path media unveil + inner image scale deceleration
 * - "line": brushed-gold architectural hairline draw (scaleX 0 -> 1)
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  style = {},
  as: Component = 'div',
  ...rest
}) {
  const ref = useRef(null);
  // Default 'idle' renders fully visible in SSR & before hydration
  const [state, setState] = useState('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState('visible');
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    // If already above or near initial fold, never hide it (protects LCP & prevents flash)
    if (rect.top < window.innerHeight * 0.96) {
      setState('visible');
      return undefined;
    }

    setState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.06,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mergedStyle = delay
    ? { ...style, '--reveal-delay': `${Math.min(delay, 260)}ms` }
    : style;

  return (
    <Component
      ref={ref}
      className={`wv-reveal wv-reveal--${variant} ${className}`.trim()}
      data-reveal={state}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Lusion-inspired Dual-Layer Vertical Slot-Roll Text.
 * Keeps real semantic text in the DOM and marks the visual clone aria-hidden="true".
 */
export function KineticText({ children, className = '' }) {
  return (
    <span className={`kinetic-text ${className}`.trim()}>
      <span className="kinetic-text-primary">{children}</span>
      <span className="kinetic-text-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

/**
 * Lusion-inspired Diagonal Dual-Arrow Swap.
 * Primary arrow exits diagonally top-right while secondary arrow flies in from bottom-left.
 */
export function DiagonalArrow({ size = 16, color = 'currentColor' }) {
  return (
    <span
      className="diagonal-arrow-wrap"
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <ArrowUpRight size={size} color={color} className="diagonal-arrow-primary" />
      <ArrowUpRight size={size} color={color} className="diagonal-arrow-clone" />
    </span>
  );
}

/**
 * Subtle Architectural Blueprint Crosshair Rail (+ marks that rotate smoothly with scroll).
 * Pure GPU CSS transform driven by --scroll-progress, zero per-element JS loops.
 */
export function BlueprintCrosshairs({ count = 4, label = '' }) {
  return (
    <div className="blueprint-crosshair-rail" aria-hidden="true">
      <div className="blueprint-crosshair-group">
        {Array.from({ length: count }).map((_, idx) => (
          <span
            key={idx}
            className="blueprint-crosshair"
            style={{ '--cross-offset': `${idx * 22}deg` }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </span>
        ))}
      </div>
      {label && <span className="blueprint-rail-label">{label}</span>}
    </div>
  );
}

/**
 * Interactive Pointer Spotlight helper for architectural cards.
 * Keeps card frame anchored (zero hover jitter) while casting a subtle brushed-brass sheen.
 */
export function handleSpotlightMove(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
