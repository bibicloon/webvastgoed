import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Architectural Scroll-Triggered Reveal (100% SSR & SEO safe).
 * Elements already in or near the viewport on mount stay visible immediately (0 LCP penalty).
 * Only elements below the fold animate cleanly on scroll with GPU-composited properties.
 *
 * Variants:
 * - "up": smooth elevation glide (translate3d + opacity)
 * - "scale": subtle architectural scale + elevation glide for feature/pricing cards
 * - "curtain": GPU clip-path media unveil + inner image zoom deceleration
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
    if (rect.top < window.innerHeight * 0.94) {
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
        rootMargin: '0px 0px -3% 0px',
        threshold: 0.04,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mergedStyle = delay
    ? { ...style, '--reveal-delay': `${Math.min(delay, 280)}ms` }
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
 * Dual-Layer Vertical Slot-Roll Text on hover/focus.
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
 * Diagonal Dual-Arrow Swap.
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
 * Interactive Pointer Spotlight helper for architectural cards.
 * Casts a warm brushed-bronze light sheen following the pointer.
 */
export function handleSpotlightMove(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
