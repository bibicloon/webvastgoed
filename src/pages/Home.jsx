import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSection from '../components/FAQSection';
import HeroSpecsRail from '../components/HeroSpecsRail';
import BlueprintBuild from '../components/blueprint/BlueprintBuild';
import PortfolioShowcase from '../components/PortfolioShowcase';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  handleSpotlightMove,
} from '../components/MotionPrimitives';

const handleMagneticMove = (e) => {
  if (e.pointerType !== 'mouse' || typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
  const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
  el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
};

const handleMagneticLeave = (e) => {
  e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
};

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
      'Snelle maatwerk websites (React & Next.js)',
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
          data-parallax="0.16"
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
              'linear-gradient(96deg, rgba(9, 14, 23, 0.94) 0%, rgba(9, 14, 23, 0.78) 42%, rgba(9, 14, 23, 0.44) 72%, rgba(9, 14, 23, 0.34) 100%), linear-gradient(180deg, rgba(9, 14, 23, 0.48) 0%, rgba(9, 14, 23, 0.12) 44%, rgba(9, 14, 23, 0.9) 92%, rgba(9, 14, 23, 0.98) 100%)',
          }}
        />

        <div className="container luxury-hero-content home-hero-inner">
          {/* Monumental Left Editorial Statement — Right half stays quiet for architectural depth */}
          <div className="home-hero-stage">
            <h1 className="home-hero-title">
              <span className="hero-line-mask">
                <span className="hero-line-inner" style={{ '--line-delay': '0ms' }}>
                  Een snelle website
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner" style={{ '--line-delay': '80ms' }}>
                  die klanten oplevert.
                </span>
              </span>
            </h1>

            <p className="home-hero-lead hero-reveal">
              Maatwerk websites en webshops zonder trage templates of verplichte contracten. Binnen 5 tot 10 werkdagen live op uw eigen domein, vanaf €&nbsp;300,- eenmalig.
            </p>

            <div className="hero-btn-group hero-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link
                to="/investeringsplannen"
                className="btn-primary btn-magnetic kinetic-trigger"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
              >
                <KineticText>Bekijk Tarieven &amp; Keuzehulp</KineticText>
                <DiagonalArrow size={17} color="#090E17" />
              </Link>

              <Link to="/portfolio" className="btn-secondary kinetic-trigger">
                <KineticText>Bekijk Live Cases</KineticText>
              </Link>
            </div>
          </div>

          <HeroSpecsRail />
        </div>
      </section>

      {/* 2. VAN BLAUWDRUK TOT LIVE WEBSITE (Scroll Story) */}
      <BlueprintBuild />

      {/* 3. INTERACTIEVE PORTFOLIO SHOWCASE */}
      <PortfolioShowcase />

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
              <h2 style={{ color: '#090E17', marginBottom: '1.25rem', maxWidth: '18ch' }}>
                Waarom ondernemers kiezen voor maatwerk
              </h2>
              <p style={{ color: '#2A3548', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.75rem', maxWidth: '52ch' }}>
                Veel bureaus zetten in een middag een standaard WordPress-thema online met twintig losse plugins. Dat lijkt voordelig, totdat uw website traag wordt, op mobiel verspringt of na een update stukgaat. Wij bouwen elke website schoon en op maat, zodat uw bedrijf direct professioneel voor de dag komt.
              </p>
              <Link
                to="/over-ons"
                className="arch-link kinetic-trigger"
                style={{ fontSize: '0.96rem', color: '#8A6520', borderBottomColor: 'rgba(138, 101, 32, 0.45)' }}
              >
                <KineticText>Lees onze werkwijze</KineticText>
                <DiagonalArrow size={15} color="#8A6520" />
              </Link>
            </Reveal>

            {/* Right: Hairline-Separated Architectural Principles (Zero boxed cards) */}
            <div>
              <Reveal variant="line" style={{ height: '1px', backgroundColor: 'rgba(138, 101, 32, 0.5)' }} />
              {[
                {
                  title: 'Direct een professionele eerste indruk',
                  text: 'Uw website is vaak het eerste wat een nieuwe klant van u ziet. Wij ontwerpen elke pagina rond uw bedrijf en uw klanten, zodat bezoekers direct vertrouwen hebben en contact opnemen.',
                },
                {
                  title: 'Veilig en zorgeloos zonder losse plugins',
                  text: 'Omdat wij geen WordPress of kwetsbare plugins gebruiken, hoeft u niet bang te zijn voor kapotte updates, trage laadtijden of gehackte websites.',
                },
                {
                  title: 'Goed vindbaar in Google vanaf dag 1',
                  text: 'Elke pagina wordt schoon en technisch sterk opgebouwd, zodat uw website direct laadt op mobiel en goed wordt opgepakt door Google.',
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

      {/* 6. INTERACTIEVE TIJDLIJN (Clean Nocturnal Ambient Surface — zero noisy stripes) */}
      <section
        className="ambient-glow-band"
        style={{
          color: '#F5EFE4',
          padding: 'clamp(4.25rem, 7.5vw, 6.25rem) 0',
          borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
        }}
      >
        <div className="container luxury-hero-content">
          <Reveal variant="up">
            <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
              <h2 style={{ color: '#F5EFE4', marginBottom: '0.75rem' }}>
                Hoe wij uw website bouwen en live zetten
              </h2>
              <p style={{ color: '#CBD5E1', fontSize: '1.04rem', lineHeight: 1.68 }}>
                Korte lijnen en vaste prijzen vooraf. Gemiddeld staat uw nieuwe website binnen 5 tot 10 werkdagen op uw eigen domeinnaam.
              </p>
            </div>
          </Reveal>

          <div className="timeline-grid" style={{ marginBottom: '3rem' }}>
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
              <Reveal key={step.title} variant="scale" delay={idx * 90}>
                <div
                  className="timeline-step-card spotlight-card"
                  onMouseMove={handleSpotlightMove}
                  style={{ height: '100%' }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span className="timeline-step-dot" aria-hidden="true" />
                    <span
                      style={{
                        fontSize: '0.88rem',
                        color: '#C5A059',
                        fontWeight: 600,
                      }}
                    >
                      {step.timing}
                    </span>
                  </div>
                  <h3 style={{ color: '#F5EFE4', fontSize: '1.32rem', marginBottom: '0.6rem' }}>
                    {step.title}
                  </h3>
                  <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    {step.text}
                  </p>
                </div>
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
                    { to: '/kennisbank/wordpress-website-vervangen-door-maatwerk', label: 'Nieuwe WordPress Website Bouwen Naast de Oude' },
                    { to: '/digitale-groei', label: 'SEO & Hoger in Google' },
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
