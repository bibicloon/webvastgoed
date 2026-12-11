import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSection from '../components/FAQSection';
import ArchitectureCompare from '../components/ArchitectureCompare';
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

      {/* 1. FULL-BLEED FILMICAL ARCHITECTURALE HERO (Nocturnal Pavilion + Brushed-Gold Reflection) */}
      <section className="luxury-hero-band home-cinematic-hero">
        <div
          className="luxury-hero-bg home-hero-pavilion"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_home_luxury.jpg')`,
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(96deg, rgba(9, 14, 23, 0.92) 0%, rgba(9, 14, 23, 0.74) 38%, rgba(9, 14, 23, 0.24) 68%, rgba(9, 14, 23, 0.14) 100%), linear-gradient(180deg, rgba(9, 14, 23, 0.42) 0%, rgba(9, 14, 23, 0.04) 44%, rgba(9, 14, 23, 0.88) 92%, rgba(9, 14, 23, 0.98) 100%)',
          }}
        />

        <div className="container luxury-hero-content home-hero-inner">
          {/* Monumental Left Editorial Statement — Right half stays 100% open for the architectural pavilion */}
          <div className="home-hero-stage">
            <h1 className="home-hero-title">
              <span className="hero-line-mask">
                <span className="hero-line-text" style={{ '--line-delay': '0ms' }}>
                  Maatwerk websites,
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-text" style={{ '--line-delay': '90ms' }}>
                  gebouwd als
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-text" style={{ '--line-delay': '180ms' }}>
                  digitaal vastgoed.
                </span>
              </span>
            </h1>

            <div
              className="hero-rule-draw"
              style={{
                width: '84px',
                height: '2px',
                backgroundColor: '#C5A059',
                margin: '1.5rem 0 1.6rem',
              }}
            />

            <p className="home-hero-lead hero-reveal">
              Zakelijke websites en webshops in moderne React en Next.js code, zonder WordPress of plugins. Binnen 5 tot 10 werkdagen live, vanaf €&nbsp;300,- eenmalig.
            </p>

            <div className="hero-btn-group hero-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/investeringsplannen" className="btn-primary kinetic-trigger">
                <KineticText>Bekijk Tarieven &amp; Keuzehulp</KineticText>
                <DiagonalArrow size={17} color="#090E17" />
              </Link>

              <Link to="/portfolio" className="btn-secondary kinetic-trigger">
                <KineticText>Bekijk Live Cases</KineticText>
              </Link>
            </div>
          </div>

          {/* Integrated Architectural Bottom Rail (anchored cleanly inside hero, zero separate heavy bar) */}
          <div className="home-hero-rail">
            <div className="home-hero-specs" aria-label="Kernfeiten Webvastgoed">
              {[
                { value: 'React & Next.js', label: 'Moderne code zonder PHP' },
                { value: '5–10 werkdagen', label: 'Gemiddeld live op uw domein' },
                { value: 'Vanaf €\u00A0300,-', label: 'Tijdelijke Portfolio Actie' },
                { value: '100% Eigendom', label: 'Zonder verplichte contracten' },
              ].map((item) => (
                <div key={item.value} className="home-hero-spec-item">
                  <span className="font-serif tabular-nums home-hero-spec-val">{item.value}</span>
                  <span className="home-hero-spec-label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="home-hero-scroll-cue">
              <BlueprintCrosshairs count={4} label="Scroll" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIEVE ARCHITECTUUR- & SNELHEIDSVERGELIJKER ("Show, Don't Tell") */}
      <ArchitectureCompare />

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

      {/* 5. WARME IVORY EDITORIAL FILOSOFIE SECTIE (Architecturaal contrast-ritme) */}
      <section
        className="ivory-editorial-band"
        style={{
          backgroundColor: '#F5EFE4',
          color: '#090E17',
          padding: 'clamp(4.5rem, 7.5vw, 6.75rem) 0',
          borderBottom: '1px solid rgba(9, 14, 23, 0.14)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2.5rem, 5vw, 4.75rem)',
              alignItems: 'start',
            }}
          >
            {/* Left: Editorial Manifesto */}
            <Reveal variant="up">
              <h2 style={{ color: '#090E17', marginBottom: '1.25rem', maxWidth: '17ch' }}>
                Meer dan een website: uw digitale bedrijfspand
              </h2>
              <p style={{ color: '#2A3548', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.75rem', maxWidth: '52ch' }}>
                Net als bij fysiek vastgoed bepaalt de fundering de waarde en levensduur. Veel aanbieders zetten in een middag een standaard WordPress thema online met twintig losse plugins. Dat oogt voordelig, totdat de site traag wordt, verspringt op mobiel of kwetsbaar blijkt.
              </p>
              <Link
                to="/over-ons"
                className="arch-link kinetic-trigger"
                style={{ fontSize: '0.96rem', color: '#8A6520', borderBottomColor: 'rgba(138, 101, 32, 0.45)' }}
              >
                <KineticText>Lees onze werkwijze &amp; filosofie</KineticText>
                <DiagonalArrow size={15} color="#8A6520" />
              </Link>
            </Reveal>

            {/* Right: Hairline-Separated Architectural Principles (Zero boxed cards) */}
            <div>
              <Reveal variant="line" style={{ height: '1px', backgroundColor: 'rgba(138, 101, 32, 0.5)' }} />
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
                    padding: '1.7rem 0',
                    borderBottom: '1px solid rgba(9, 14, 23, 0.14)',
                  }}
                >
                  <h3 style={{ color: '#090E17', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#334155', fontSize: '0.97rem', lineHeight: 1.72, maxWidth: '60ch' }}>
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
