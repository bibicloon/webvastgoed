import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSection from '../components/FAQSection';
import ArchitectureCompare from '../components/ArchitectureCompare';
import LiveSpeedCheck from '../components/LiveSpeedCheck';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  BlueprintCrosshairs,
  handleSpotlightMove,
} from '../components/MotionPrimitives';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';

const LIVE_PROJECT_IDS = new Set(['onpoint', 'smartstops']);

export default function Home() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'name': 'Webvastgoed.nl',
    'description': 'Maatwerk websites en webshops gebouwd met React en Next.js. Geen standaard templates of kwetsbare PHP plugins. Heldere eenmalige tarieven vanaf € 300,-.',
    'url': 'https://www.webvastgoed.nl',
    'telephone': '+31630037257',
    'email': 'info@webvastgoed.nl',
    'areaServed': ['NL', 'BE'],
    'priceRange': '€300 - €2500',
    'knowsAbout': [
      'Maatwerk website laten maken',
      'Webshop laten bouwen',
      'React & Next.js webarchitectuur',
      'Zoekmachine optimalisatie (SEO)',
    ],
  };

  return (
    <div>
      <SEO
        title="Maatwerk Websites & Webshops (Vanaf € 300)"
        description="Snelle maatwerk websites en webshops in React & Next.js zonder WordPress of PHP. Starter website € 300,- eenmalig, binnen 5 tot 10 werkdagen live."
        keywords="maatwerk website laten maken, website zonder wordpress, react webdesign, zakelijke website laten bouwen, webvastgoed"
        schema={homeSchema}
      />

      {/* 1. ARCHITECTURALE HERO (Nocturnal Pavilion + Brushed Bronze Parallax Backdrop) */}
      <section
        className="luxury-hero-band"
        style={{
          color: '#F5EFE4',
          paddingTop: 'clamp(3rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3rem, 5.5vw, 4.75rem)',
        }}
      >
        <div
          className="luxury-hero-bg"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_home_luxury.jpg')`,
            backgroundPosition: '68% center',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(96deg, rgba(9, 14, 23, 0.90) 0%, rgba(9, 14, 23, 0.72) 48%, rgba(9, 14, 23, 0.44) 100%), linear-gradient(180deg, rgba(9, 14, 23, 0.35) 0%, rgba(9, 14, 23, 0.12) 55%, rgba(12, 19, 34, 0.98) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2.25rem, 4.5vw, 4rem)',
              alignItems: 'center',
            }}
          >
            {/* Left Column: Monumental Statement (No eyebrow pill, no single-word accent tell) */}
            <div className="hero-reveal">
              <h1
                style={{
                  color: '#F5EFE4',
                  fontSize: 'clamp(1.8rem, 1.25rem + 2.15vw, 3.05rem)',
                  marginBottom: '1.25rem',
                  lineHeight: 1.14,
                  letterSpacing: '0.015em',
                }}
              >
                Maatwerk websites en webshops, gebouwd als digitaal vastgoed.
              </h1>

              <div
                className="hero-rule-draw"
                style={{
                  width: '72px',
                  height: '2px',
                  backgroundColor: '#C5A059',
                  marginBottom: '1.35rem',
                }}
              />

              <p
                style={{
                  fontSize: 'clamp(1rem, 0.94rem + 0.25vw, 1.08rem)',
                  color: '#CBD5E1',
                  lineHeight: 1.72,
                  marginBottom: '1.5rem',
                  maxWidth: '58ch',
                }}
              >
                Wij bouwen zakelijke websites en webshops in moderne React en Next.js code, zonder WordPress templates of kwetsbare PHP plugins. Scherp op laptop, telefoon en tablet en binnen 5 tot 10 werkdagen live.
              </p>

              {/* Concise Key Facts */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
                {[
                  'Tijdelijke Portfolio Actie: starter website (tot 3 pagina’s) voor €\u00A0300,- eenmalig',
                  'Bedrijfswebsite vanaf €\u00A0950,- eenmalig · Maatwerk Webshop vanaf €\u00A01.950,-',
                  '100% uw eigendom, zonder verplichte onderhoudscontracten',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.95rem', color: '#F1F5F9', fontWeight: 500 }}>
                    <CheckCircle2 size={18} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="hero-btn-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/investeringsplannen" className="btn-primary kinetic-trigger">
                  <KineticText>Bekijk Tarieven &amp; Keuzehulp</KineticText>
                  <DiagonalArrow size={17} color="#090E17" />
                </Link>

                <Link to="/portfolio" className="btn-secondary kinetic-trigger">
                  <KineticText>Bekijk Live Cases</KineticText>
                </Link>
              </div>
            </div>

            {/* Right Column: Architectural Framed Showcase (LCP Image) */}
            <div className="hero-reveal-delay">
              <Link
                to="/portfolio"
                className="portfolio-card spotlight-card"
                data-cursor="Bekijk case"
                onMouseMove={handleSpotlightMove}
                style={{
                  display: 'block',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(197, 160, 89, 0.42)',
                  backgroundColor: '#0D1526',
                }}
              >
                <div style={{ overflow: 'hidden', backgroundColor: '#090E17' }}>
                  <img
                    src="/assets/marktplaats_1_onpoint_koeriers.jpg"
                    alt="OnPoint Koeriers live maatwerk Next.js website weergave op laptop, telefoon en tablet"
                    fetchPriority="high"
                    width="1280"
                    height="853"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
                <div
                  style={{
                    padding: '1.05rem 1.35rem',
                    backgroundColor: '#0D1526',
                    borderTop: '1px solid rgba(197, 160, 89, 0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    fontSize: '0.88rem',
                    color: '#CBD5E1',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#22C55E',
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      <strong style={{ color: '#F5EFE4' }}>OnPoint Koeriers</strong> · Live in Next.js
                    </span>
                  </span>
                  <span
                    style={{
                      color: '#C5A059',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <span>Case bekijken</span>
                    <ArrowRight size={15} className="card-arrow" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <BlueprintCrosshairs count={4} label="Scroll · Ontdek het verschil" />
          </div>
        </div>
      </section>

      {/* 2. RANDLOZE ARCHITECTURALE TRUST- & KERNFEITENBALK */}
      <section aria-label="Kernfeiten Webvastgoed" style={{ backgroundColor: '#0C1322' }}>
        <div className="container">
          <div className="trust-strip-grid">
            {[
              { value: 'React & Next.js', label: 'Moderne webarchitectuur' },
              { value: '0% PHP', label: 'Geen lekke plugins of wp-admin' },
              { value: '5–10 dagen', label: 'Gemiddelde oplevertijd' },
              { value: '€\u00A0300,-', label: 'Eenmalige starter actie' },
              { value: '100% Eigendom', label: 'Geen verplichte contracten' },
            ].map((item, idx) => (
              <div key={idx} className="trust-strip-item">
                <div
                  className="font-serif tabular-nums"
                  style={{
                    fontSize: 'clamp(1.05rem, 0.95rem + 0.45vw, 1.3rem)',
                    fontWeight: 700,
                    color: '#C5A059',
                    marginBottom: '0.25rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.value}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#CBD5E1', lineHeight: 1.4 }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIEVE ARCHITECTUUR- & SNELHEIDSVERGELIJKER ("Show, Don't Tell") */}
      <ArchitectureCompare />

      {/* 3B. LIVE WEBSITE SNELHEIDSCHECK (Echte 4G- & Technische Scan via /api/speed-check) */}
      <LiveSpeedCheck />

      {/* 4. FLAGSHIP PORTFOLIO SHOWCASE (Gallery Stone Backdrop) */}
      <section
        className="luxury-hero-band"
        style={{
          color: '#F5EFE4',
          padding: 'clamp(4rem, 7vw, 6.25rem) 0',
          borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
        }}
      >
        <div
          className="luxury-hero-bg"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_portfolio_luxury.jpg')`,
            backgroundPosition: 'center center',
            opacity: 0.42,
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.92) 0%, rgba(12, 19, 34, 0.74) 48%, rgba(9, 14, 23, 0.95) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <Reveal variant="up">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1.5rem',
                marginBottom: '3rem',
              }}
            >
              <div style={{ maxWidth: '640px' }}>
                <h2 style={{ color: '#F5EFE4', marginBottom: '0.7rem' }}>
                  Recente projecten uit ons portfolio
                </h2>
                <p style={{ color: '#CBD5E1', fontSize: '1.02rem', lineHeight: 1.65 }}>
                  Van zakelijk spoedtransport en internationale routeplanners tot luxe webshops en vakbedrijven. Elk ontwerp is vanaf een leeg canvas gebouwd.
                </p>
              </div>
              <Link to="/portfolio" className="arch-link kinetic-trigger" style={{ fontSize: '0.96rem' }}>
                <KineticText>Alle cases &amp; technische details</KineticText>
                <DiagonalArrow size={16} color="#C5A059" />
              </Link>
            </div>
          </Reveal>

          <div
            className="portfolio-grid-2col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
              gap: '2.25rem',
            }}
          >
            {PORTFOLIO_PROJECTS.map((project, idx) => {
              const isLive = LIVE_PROJECT_IDS.has(project.id);
              return (
                <Reveal key={project.id} variant="curtain" delay={(idx % 2) * 90}>
                  <Link
                    to="/portfolio"
                    className="portfolio-card spotlight-card"
                    data-cursor="Bekijk case"
                    onMouseMove={handleSpotlightMove}
                    style={{
                      backgroundColor: '#0D1526',
                      border: '1px solid rgba(197, 160, 89, 0.24)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      textDecoration: 'none',
                    }}
                  >
                    <div style={{ aspectRatio: '3 / 2', overflow: 'hidden', backgroundColor: '#090E17' }}>
                      <img
                        src={project.image}
                        alt={`${project.title} website op laptop, telefoon en tablet`}
                        loading="lazy"
                        decoding="async"
                        width="1280"
                        height="853"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <div style={{ padding: 'clamp(1.35rem, 3vw, 1.9rem)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.8rem', color: '#C5A059', fontWeight: 600 }}>
                            {project.category}
                          </span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              color: isLive ? '#86EFAC' : '#94A3B8',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {isLive && (
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#22C55E' }} />
                            )}
                            {isLive ? 'Live' : 'Showcase'}
                          </span>
                        </div>
                        <h3 style={{ fontSize: 'clamp(1.35rem, 2vw, 1.65rem)', color: '#F5EFE4', marginBottom: '0.55rem' }}>
                          {project.title}
                        </h3>
                        <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                          {project.summary}
                        </p>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                          paddingTop: '1rem',
                          borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                          fontSize: '0.86rem',
                        }}
                      >
                        <span style={{ color: '#94A3B8', fontWeight: 500 }}>
                          {project.techSpecs[0]}
                        </span>
                        <span
                          style={{
                            color: '#C5A059',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span>Case bekijken</span>
                          <ArrowRight size={15} className="card-arrow" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ASYMMETRISCHE EDITORIAL FILOSOFIE SECTIE (Geen 3 gelijke doosjes meer!) */}
      <section
        style={{
          backgroundColor: '#090E17',
          color: '#F5EFE4',
          padding: 'clamp(4rem, 7vw, 6.25rem) 0',
          borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2.5rem, 5vw, 4.5rem)',
              alignItems: 'start',
            }}
          >
            {/* Left: Editorial Manifesto */}
            <Reveal variant="up">
              <h2 style={{ color: '#F5EFE4', marginBottom: '1.15rem', maxWidth: '18ch' }}>
                Meer dan een website: uw digitale bedrijfspand
              </h2>
              <p style={{ color: '#CBD5E1', fontSize: '1.04rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: '52ch' }}>
                Net als bij fysiek vastgoed bepaalt de fundering de waarde en levensduur. Veel aanbieders zetten in een middag een standaard WordPress thema online met twintig losse plugins. Dat oogt voordelig, totdat de site traag wordt, verspringt op mobiel of kwetsbaar blijkt.
              </p>
              <Link to="/over-ons" className="arch-link kinetic-trigger" style={{ fontSize: '0.96rem' }}>
                <KineticText>Lees onze werkwijze &amp; filosofie</KineticText>
                <DiagonalArrow size={15} color="#C5A059" />
              </Link>
            </Reveal>

            {/* Right: Hairline-Separated Architectural Principles (Zero boxed cards) */}
            <div>
              <Reveal variant="line" style={{ height: '1px', backgroundColor: 'rgba(197, 160, 89, 0.42)' }} />
              {[
                {
                  title: 'Een sterke fundering vanaf een leeg canvas',
                  text: 'Uw website is vaak het allereerste contactmoment met een nieuwe opdrachtgever. Wij ontwerpen elk project rond uw merk en branche zodat uw bedrijf direct autoriteit uitstraalt.',
                },
                {
                  title: '100% veilig zonder PHP of kwetsbare plugins',
                  text: 'Doordat wij bouwen met gecompileerde React en Next.js websoftware zonder open SQL databases of publieke wp-admin schermen, staat uw digitale pand als een huis.',
                },
                {
                  title: 'Gebouwd voor Google en blijvend rendement',
                  text: 'Schone SSR HTML, snelle Core Web Vitals en gestructureerde Schema.org data zorgen voor directe mobiele laadtijden en structureel meer eigen aanvragen.',
                },
              ].map((item, idx) => (
                <Reveal
                  key={idx}
                  variant="up"
                  delay={idx * 75}
                  style={{
                    padding: '1.6rem 0',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                  }}
                >
                  <h3 style={{ color: '#F5EFE4', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#CBD5E1', fontSize: '0.96rem', lineHeight: 1.7, maxWidth: '60ch' }}>
                    {item.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OPEN ARCHITECTURALE TIJDLIJN (Smoked-Oak & Brass Material Backdrop) */}
      <section
        className="luxury-hero-band"
        style={{
          color: '#F5EFE4',
          padding: 'clamp(4rem, 7vw, 6rem) 0',
          borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
        }}
      >
        <div
          className="luxury-hero-bg"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_tarieven_luxury.jpg')`,
            backgroundPosition: 'right center',
            opacity: 0.3,
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(100deg, rgba(9, 14, 23, 0.94) 0%, rgba(9, 14, 23, 0.78) 60%, rgba(9, 14, 23, 0.62) 100%), linear-gradient(180deg, rgba(9, 14, 23, 0.85) 0%, rgba(9, 14, 23, 0.2) 50%, rgba(12, 19, 34, 0.95) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <Reveal variant="up">
            <div style={{ maxWidth: '720px', marginBottom: '3.25rem' }}>
              <h2 style={{ color: '#F5EFE4', marginBottom: '0.75rem' }}>
                Hoe wij uw website bouwen en live zetten
              </h2>
              <p style={{ color: '#CBD5E1', fontSize: '1.04rem', lineHeight: 1.68 }}>
                Korte lijnen en vaste prijzen vooraf. Gemiddeld staat uw nieuwe website binnen 5 tot 10 werkdagen op uw eigen domeinnaam.
              </p>
            </div>
          </Reveal>

          <div className="timeline-grid" style={{ marginBottom: '3.25rem' }}>
            {[
              {
                timing: 'Dezelfde dag reactie',
                title: 'Kennismaking & Plan',
                text: 'U laat kort weten wat uw bedrijf doet. Wij denken vrijblijvend mee en geven direct aan of uw project binnen de €\u00A0300,- Portfolio Actie valt of welk pakket beter past.',
              },
              {
                timing: 'Binnen 5 tot 10 werkdagen',
                title: 'Ontwerp & Bouw',
                text: 'Wij bouwen uw nieuwe website op een besloten testlink naast uw eventuele huidige site. U bekijkt en test alles rustig op uw eigen telefoon en laptop.',
              },
              {
                timing: 'Zonder downtime live',
                title: 'Oplevering & Volledig Eigendom',
                text: 'Pas na uw goedkeuring koppelen wij uw domeinnaam, richten we 301 doorverwijzingen in voor oude pagina’s en melden we de site aan bij Google.',
              },
            ].map((step, idx) => (
              <Reveal key={step.title} variant="up" delay={idx * 85} style={{ position: 'relative' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: '#090E17',
                    paddingRight: '1rem',
                    marginBottom: '0.9rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.82rem',
                      color: '#C5A059',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {step.timing}
                  </span>
                </div>
                <h3 style={{ color: '#F5EFE4', fontSize: '1.38rem', marginBottom: '0.6rem' }}>
                  {step.title}
                </h3>
                <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.7 }}>
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Strakke CTA & Specialismen Balk */}
          <Reveal variant="up">
            <div
              className="spotlight-card"
              onMouseMove={handleSpotlightMove}
              style={{
                backgroundColor: '#0D1526',
                border: '1px solid rgba(197, 160, 89, 0.34)',
                borderRadius: '12px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  paddingBottom: '1.5rem',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.92rem', color: '#F1F5F9', fontWeight: 500 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={17} color="#C5A059" /> Vooraf vaste prijsafspraak
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={17} color="#C5A059" /> 100% eigenaar van domein &amp; content
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={17} color="#C5A059" /> Technische Google SEO basis inbegrepen
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <Link to="/contact?pakket=actie" className="btn-primary kinetic-trigger">
                    <KineticText>Start voor €&nbsp;300,-</KineticText>
                    <DiagonalArrow size={16} color="#090E17" />
                  </Link>
                  <Link to="/kennisbank" className="btn-secondary kinetic-trigger">
                    <KineticText>Bekijk Kennisbank</KineticText>
                  </Link>
                </div>
              </div>

              {/* Directe SEO Snelkoppelingen */}
              <div
                style={{
                  paddingTop: '1.35rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#C5A059' }}>
                  Veelgezochte specialismen:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {[
                    { to: '/kennisbank/bestaande-website-laten-vernieuwen', label: 'Bestaande Website Vernieuwen' },
                    { to: '/kennisbank/wordpress-website-vervangen-door-maatwerk', label: 'WordPress Website Vernieuwen' },
                    { to: '/kennisbank/maatwerk-webshop-laten-maken', label: 'Maatwerk Webshop met iDEAL' },
                    { to: '/kennisbank/website-voor-transport-en-koeriers', label: 'Website Koerier & Transport' },
                    { to: '/kennisbank/website-voor-zakelijke-dienstverlening-en-advies', label: 'Website Zakelijke Dienstverlening' },
                    { to: '/kennisbank/website-voor-hovenier-en-groenvoorziening', label: 'Website Hovenier' },
                    { to: '/kennisbank/website-voor-installatiebedrijf-en-techniek', label: 'Website Elektricien & Installatie' },
                    { to: '/kennisbank/website-voor-kapsalon-en-barbershop', label: 'Website Kapsalon & Barbershop' },
                    { to: '/kennisbank/website-laten-maken-zzp', label: 'Website Laten Maken ZZP' },
                  ].map((link, idx) => (
                    <Link
                      key={idx}
                      to={link.to}
                      className="kinetic-trigger"
                      style={{
                        fontSize: '0.86rem',
                        color: '#E2E8F0',
                        backgroundColor: '#090E17',
                        border: '1px solid rgba(197, 160, 89, 0.25)',
                        borderRadius: '6px',
                        padding: '0.45rem 0.85rem',
                        textDecoration: 'none',
                        fontWeight: 500,
                      }}
                    >
                      <KineticText>{link.label}</KineticText>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. VEELGESTELDE VRAGEN (FAQ) */}
      <FAQSection />
    </div>
  );
}
