import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const WHATSAPP_URL = 'https://wa.me/31630037257?text=Hallo%20Webvastgoed%2C%20ik%20heb%20een%20vraag%20over%20een%20maatwerk%20website.';
export const WHATSAPP_DISPLAY = '+31 6 3003 7257';

export function WhatsAppIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Verberg de zwevende knop zodra de footer in beeld is zodat hij nooit het e-mailadres of telefoonnummer overlapt
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    const footerEl = document.querySelector('footer');
    if (!footerEl) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        setFooterInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [pathname]);

  // Op de contactpagina staat al een prominente WhatsApp-kaart; voorkom dubbele knoppen en overlap
  if (pathname === '/contact') {
    return null;
  }

  const isShown = visible && !footerInView;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Stuur ons direct een bericht via WhatsApp"
      aria-hidden={!isShown}
      tabIndex={isShown ? 0 : -1}
      className="whatsapp-floating-btn"
      style={{
        position: 'fixed',
        bottom: '1.35rem',
        right: '1.35rem',
        zIndex: 95,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.6rem',
        backgroundColor: 'rgba(17, 26, 46, 0.96)',
        backdropFilter: 'blur(10px)',
        color: '#F5EFE4',
        border: '1px solid #C5A059',
        borderRadius: '50px',
        padding: '0.72rem 1.2rem',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.65)',
        fontWeight: 600,
        fontSize: '0.86rem',
        letterSpacing: '0.02em',
        textDecoration: 'none',
        opacity: isShown ? 1 : 0,
        transform: isShown ? 'translateY(0)' : 'translateY(14px)',
        pointerEvents: isShown ? 'auto' : 'none',
        transition: 'opacity 0.28s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease',
      }}
    >
      <span
        className="whatsapp-status-dot"
        style={{
          width: '9px',
          height: '9px',
          borderRadius: '50%',
          backgroundColor: '#22C55E',
          boxShadow: '0 0 8px rgba(34, 197, 94, 0.8)',
          flexShrink: 0,
        }}
      />
      <WhatsAppIcon size={19} color="#C5A059" />
      <span className="whatsapp-floating-label">Direct WhatsApp</span>
    </a>
  );
}
