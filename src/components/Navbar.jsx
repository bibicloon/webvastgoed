import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { KineticText, DiagonalArrow } from './MotionPrimitives';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Tarieven', path: '/investeringsplannen' },
    { name: 'SEO & Groei', path: '/digitale-groei' },
    { name: 'Over Ons', path: '/over-ons' },
    { name: 'Kennisbank', path: '/kennisbank' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className="wv-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(9, 14, 23, 0.92)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
        padding: '1.05rem 0',
      }}
    >
      <div
        className="wv-header-inner"
        style={{
          maxWidth: '1380px',
          width: '100%',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {/* Brand Logo */}
        <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', minWidth: 0 }}>
          <div
            className="wv-logo-mark"
            style={{
              width: '38px',
              height: '38px',
              flexShrink: 0,
              borderRadius: '6px',
              backgroundColor: '#16223B',
              border: '1px solid rgba(197, 160, 89, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Building2 size={20} color="#C5A059" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <span
              className="wv-logo-wordmark"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.06rem, 3.4vw, 1.35rem)',
                fontWeight: 700,
                letterSpacing: '0.025em',
                color: '#F5EFE4',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              Webvastgoed<span style={{ color: '#C5A059' }}>.nl</span>
            </span>
            <span
              className="wv-logo-tagline"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.07em',
                color: '#CBD5E1',
                fontWeight: 500,
                marginTop: '3px',
                whiteSpace: 'nowrap',
              }}
            >
              Maatwerk Websites &amp; Webshops
            </span>
          </div>
        </Link>

        {/* Desktop Multi-Page Navigation (Dual-Layer Vertical Slot-Roll Links) */}
        <nav className="desktop-nav" aria-label="Hoofdnavigatie" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className="kinetic-trigger"
              style={({ isActive }) => ({
                fontSize: '0.88rem',
                fontWeight: 600,
                color: isActive ? '#C5A059' : '#E2E8F0',
                borderBottom: isActive ? '2px solid #C5A059' : '2px solid transparent',
                paddingBottom: '0.25rem',
                textDecoration: 'none',
                transition: 'color 0.22s ease, border-color 0.22s ease',
                whiteSpace: 'nowrap',
              })}
            >
              <KineticText>{link.name}</KineticText>
            </NavLink>
          ))}
        </nav>

        {/* CTA Button + Studio Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link
            to="/contact"
            className="btn-primary desktop-cta kinetic-trigger"
            style={{
              padding: '0.7rem 1.35rem',
              fontSize: '0.84rem',
              backgroundColor: '#C5A059',
              color: '#090E17',
              textDecoration: 'none',
            }}
          >
            <KineticText>Project Bespreken</KineticText>
            <DiagonalArrow size={15} color="#090E17" />
          </Link>

          {/* Studio Mobile Menu Toggle Button (Lusion-style rotating .. / :) */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            style={{
              background: 'rgba(22, 34, 59, 0.85)',
              border: '1px solid rgba(197, 160, 89, 0.45)',
              borderRadius: '999px',
              color: '#F5EFE4',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              gap: '0.6rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              display: 'none',
            }}
            aria-expanded={mobileMenuOpen}
            aria-label="Menu openen of sluiten"
          >
            <span>{mobileMenuOpen ? 'Sluit' : 'Menu'}</span>
            <span className={`menu-dots-icon ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/* Asymmetric Cascade Mobile Drawer (Top-to-Bottom Open, Bottom-to-Top Close) */}
      <nav
        aria-label="Mobiele navigatie"
        aria-hidden={!mobileMenuOpen}
        className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
      >
        {navLinks.map((link, idx) => {
          const openDelay = `${idx * 32}ms`;
          const closeDelay = `${(navLinks.length - 1 - idx) * 20}ms`;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-drawer-item"
              style={({ isActive }) => ({
                '--open-delay': openDelay,
                '--close-delay': closeDelay,
                fontSize: '1.05rem',
                fontWeight: 600,
                color: isActive ? '#C5A059' : '#F5EFE4',
                textDecoration: 'none',
                padding: '0.55rem 0',
                borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
              })}
            >
              {link.name}
            </NavLink>
          );
        })}
        <Link
          to="/contact"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => setMobileMenuOpen(false)}
          className="btn-primary mobile-drawer-item"
          style={{
            '--open-delay': `${navLinks.length * 32}ms`,
            '--close-delay': '0ms',
            marginTop: '0.65rem',
            justifyContent: 'center',
            backgroundColor: '#C5A059',
            color: '#090E17',
            textDecoration: 'none',
          }}
        >
          <span>Project Bespreken</span>
          <DiagonalArrow size={16} color="#090E17" />
        </Link>
      </nav>
    </header>
  );
}
