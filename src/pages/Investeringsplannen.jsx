import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import PackageConfigurator from '../components/PackageConfigurator';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  handleSpotlightMove,
} from '../components/MotionPrimitives';

export default function Investeringsplannen() {
  const plansSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'serviceType': 'Maatwerk Webdesign & Webdevelopment',
    'name': 'Website & Webshop Pakketten - Webvastgoed.nl',
    'description': 'Transparante eenmalige tarieven voor maatwerk websites en webshops op React & Next.js architectuur, met optionele onderhoudspakketten.',
    'url': 'https://www.webvastgoed.nl/investeringsplannen',
    'image': 'https://www.webvastgoed.nl/assets/og-webvastgoed.jpg',
    'telephone': '+31630037257',
    'email': 'info@webvastgoed.nl',
    'priceRange': '€300 - €2500',
    'areaServed': ['NL', 'BE'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Webvastgoed Pakketten & Onderhoud',
      'itemListElement': [
        {
          '@type': 'Service',
          'name': 'Starter Website (Portfolio Actie - € 300,- eenmalig)',
          'description': 'Maatwerk website tot maximaal 3 pagina’s, volledig responsive, inclusief contactformulier en basis SEO.',
          'url': 'https://www.webvastgoed.nl/investeringsplannen',
        },
        {
          '@type': 'Service',
          'name': 'Bedrijfswebsite op Maat (vanaf € 950,- eenmalig)',
          'description': 'Uitgebreide maatwerk website tot 8 pagina’s in React en Next.js, volledig afgestemd op uw bedrijf en Google SEO.',
          'url': 'https://www.webvastgoed.nl/investeringsplannen',
        },
        {
          '@type': 'Service',
          'name': 'Maatwerk Webshop (vanaf € 1.950,- eenmalig)',
          'description': 'Compleet ontworpen webshop tot 50 producten, iDEAL & betaalmethoden, voorraadbeheer en mobiele checkout.',
          'url': 'https://www.webvastgoed.nl/investeringsplannen',
        },
        {
          '@type': 'Service',
          'name': 'Onderhoud Basis (€ 49,- p/m)',
          'description': 'Snelle Europese cloud hosting, SSL-certificaat, dagelijkse back-ups, beveiligingsmonitoring en technische updates.',
          'url': 'https://www.webvastgoed.nl/investeringsplannen',
        },
        {
          '@type': 'Service',
          'name': 'Onderhoud & Content (€ 89,- p/m)',
          'description': 'Alles uit Onderhoud Basis plus doorlopende tekst- en fotowijzigingen, nieuwe projecten of producten plaatsen en directe support.',
          'url': 'https://www.webvastgoed.nl/investeringsplannen',
        },
      ],
    },
  };

  return (
    <div
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        minHeight: '85vh',
      }}
    >
      <SEO
        title="Website Laten Maken Tarieven (Vanaf € 300)"
        description="Heldere eenmalige tarieven: Starter Website € 300,-, Bedrijfswebsite vanaf € 950,- en Maatwerk Webshop vanaf € 1.950,-. Optioneel onderhoud vanaf € 49,- p/m."
        keywords="website laten maken kosten, website 300 euro, bedrijfswebsite 950 euro, maatwerk website tarieven, webshop laten bouwen prijs"
        schema={plansSchema}
      />

      {/* Minimalist Architectural Basalt Studio Hero Header */}
      <section
        className="luxury-hero-band"
        style={{
          paddingTop: 'clamp(3.5rem, 6.5vw, 5.5rem)',
          paddingBottom: 'clamp(2.75rem, 5vw, 4rem)',
        }}
      >
        <div
          className="luxury-hero-bg"
          data-parallax="0.18"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_studio_atelier.jpg')`,
            backgroundPosition: 'center center',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.56) 0%, rgba(9, 14, 23, 0.52) 55%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Website of webshop laten maken: tarieven &amp; pakketten
            </h1>
            <p style={{ fontSize: '1.08rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Heldere eenmalige bouwtarieven zonder verplichte onderhoudscontracten. Gebruik onze keuzehulp voor een directe indicatie of vergelijk alle pakketten hieronder.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        {/* Interactieve 2-stappen Prijs- & Pakket-Keuzehulp */}
        <PackageConfigurator />

        {/* Highlight Banner: Portfolio Actie € 300,- */}
        <Reveal variant="up">
        <div
          className="spotlight-card"
          onMouseMove={handleSpotlightMove}
          style={{
            backgroundColor: 'rgba(22, 34, 59, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '2px solid #C5A059',
            borderRadius: '10px',
            padding: '2.25rem 2.5rem',
            marginBottom: '3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div>
            <div style={{ display: 'inline-block', backgroundColor: '#C5A059', color: '#090E17', fontWeight: 700, fontSize: '0.75rem', padding: '0.3rem 0.75rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.85rem' }}>
              Tijdelijke Portfolio Actie
            </div>
            <h2 style={{ fontSize: '2rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
              Starter Website (max. 3 pagina&apos;s)
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.65, marginBottom: '1.1rem' }}>
              Omdat wij ons portfolio met onze nieuwste websoftware verder uitbreiden, bouwen wij tijdelijk een complete, professionele bedrijfswebsite tot maximaal 3 pagina&apos;s (bijv. <em>Home, Diensten &amp; Contact</em>) voor een eenmalige actieprijs. Meer pagina&apos;s of extra modules zijn altijd mogelijk tegen een eerlijke meerprijs.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.9rem', color: '#E2E8F0' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="#C5A059" /> 100% Maatwerk Design</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="#C5A059" /> Mobiel, Tablet &amp; Desktop</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="#C5A059" /> Geen PHP / Veilige Code</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="#C5A059" /> Contactformulier &amp; Basis SEO</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(9, 14, 23, 0.85)',
              border: '1px solid rgba(197, 160, 89, 0.4)',
              borderRadius: '8px',
              padding: '1.75rem',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.82rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
              Eenmalige investering
            </div>
            <div className="font-serif" style={{ fontSize: '3.2rem', fontWeight: 700, color: '#C5A059', lineHeight: 1.1, margin: '0.35rem 0' }}>
              € 300,-
            </div>
            <div style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '1.25rem' }}>
              Eenmalig (excl. btw), zonder verplichte maandkosten
            </div>
            <Link to="/contact?pakket=actie" className="btn-primary kinetic-trigger" style={{ width: '100%' }}>
              <KineticText>Actie Aanvragen</KineticText>
              <DiagonalArrow size={16} color="#090E17" />
            </Link>
          </div>
        </div>
        </Reveal>

        {/* 3 Standard Packages Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
            gap: '1.75rem',
            alignItems: 'stretch',
          }}
        >
          {/* CARD 1: BEDRIJFSWEBSITE */}
          <Reveal variant="scale" delay={0} style={{ display: 'flex', minWidth: 0 }}>
          <div
            className="spotlight-card interactive-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.94)',
              color: '#F5EFE4',
              borderRadius: '12px',
              padding: '2.25rem 1.85rem',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '100%',
              minWidth: 0,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ minHeight: '34px', display: 'flex', alignItems: 'center', marginBottom: '0.85rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059' }}>
                  Zakelijk &amp; Compleet
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.45rem, 1.8vw, 1.85rem)', color: '#F5EFE4', marginBottom: '0.75rem', minHeight: '2.4em', display: 'flex', alignItems: 'flex-end' }}>
                Bedrijfswebsite
              </h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', minHeight: '48px' }}>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>vanaf</span>
                  <span className="font-serif" style={{ fontSize: 'clamp(2.1rem, 2.5vw, 2.65rem)', fontWeight: 700, color: '#C5A059', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    € 950,-
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', fontWeight: 500 }}>
                  Eenmalige investering (excl. btw), 100% uw eigendom
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(148, 163, 184, 0.16)', marginBottom: '1.5rem' }} />

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                {[
                  'Volledig maatwerk ontwerp (tot 8 pagina’s)',
                  'Snelle maatwerk techniek (React & Next.js)',
                  'Geoptimaliseerd voor mobiel, tablet & desktop',
                  'Uitgebreide technische Google SEO & Schema.org opzet',
                  'Conversiegerichte offerte- & WhatsApp modules',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=bedrijfswebsite"
              className="btn-secondary kinetic-trigger"
              style={{ width: '100%' }}
            >
              <KineticText>Bedrijfswebsite Bespreken</KineticText>
              <DiagonalArrow size={16} color="#C5A059" />
            </Link>
          </div>
          </Reveal>

          {/* CARD 2: WEBSHOP */}
          <Reveal variant="scale" delay={90} style={{ display: 'flex', minWidth: 0 }}>
          <div
            className="spotlight-card interactive-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.98)',
              color: '#F5EFE4',
              borderRadius: '12px',
              padding: '2.25rem 1.85rem',
              border: '2px solid #C5A059',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '100%',
              minWidth: 0,
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
            }}
          >
            <div>
              <div style={{ minHeight: '34px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059', whiteSpace: 'nowrap' }}>
                  E-Commerce
                </span>
                <span
                  style={{
                    backgroundColor: '#C5A059',
                    color: '#090E17',
                    padding: '0.22rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Populair
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.45rem, 1.8vw, 1.85rem)', color: '#F5EFE4', marginBottom: '0.75rem', minHeight: '2.4em', display: 'flex', alignItems: 'flex-end' }}>
                Maatwerk Webshop
              </h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', minHeight: '48px' }}>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>vanaf</span>
                  <span className="font-serif" style={{ fontSize: 'clamp(2.1rem, 2.5vw, 2.65rem)', fontWeight: 700, color: '#C5A059', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    € 1.950,-
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', fontWeight: 500 }}>
                  Eenmalige investering (excl. btw), direct klaar voor verkoop
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(197, 160, 89, 0.3)', marginBottom: '1.5rem' }} />

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                {[
                  'Luxe webshop ontwerp op maat (zoals Pastry Company)',
                  'Tot 50 producten overzichtelijk ingericht',
                  'Directe koppeling met iDEAL, Bancontact & creditcard',
                  'Geoptimaliseerd voor mobiel bestellen & conversie',
                  'Product Schema.org opzet voor optimale Google vindbaarheid',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=webshop"
              className="btn-primary kinetic-trigger"
              style={{ width: '100%' }}
            >
              <KineticText>Webshop Bespreken</KineticText>
              <DiagonalArrow size={16} color="#090E17" />
            </Link>
          </div>
          </Reveal>

          {/* CARD 3: MAATWERK & WEBAPPLICATIES */}
          <Reveal variant="scale" delay={180} style={{ display: 'flex', minWidth: 0 }}>
          <div
            className="spotlight-card interactive-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.94)',
              color: '#F5EFE4',
              borderRadius: '12px',
              padding: '2.25rem 1.85rem',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '100%',
              minWidth: 0,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ minHeight: '34px', display: 'flex', alignItems: 'center', marginBottom: '0.85rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059' }}>
                  Specifieke Modules
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.45rem, 1.8vw, 1.85rem)', color: '#F5EFE4', marginBottom: '0.75rem', minHeight: '2.4em', display: 'flex', alignItems: 'flex-end' }}>
                Maatwerk &amp; Platforms
              </h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', minHeight: '48px' }}>
                  <span className="font-serif" style={{ fontSize: 'clamp(1.55rem, 1.9vw, 2rem)', fontWeight: 700, color: '#C5A059', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    Op aanvraag
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', fontWeight: 500 }}>
                  Vooraf vaste, transparante offerte op maat
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(148, 163, 184, 0.16)', marginBottom: '1.5rem' }} />

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                {[
                  'Interactieve route of prijsberekenaars (zoals Smart Stops)',
                  'Voor/Na projectsliders & interactieve keuzehulpen',
                  'Meertalige websites en internationale platforms',
                  'Koppelingen met externe API’s, CRM of boekingssystemen',
                  'Volledige begeleiding van ontwerp tot livegang',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=maatwerk"
              className="btn-secondary kinetic-trigger"
              style={{ width: '100%' }}
            >
              <KineticText>Vrijblijvende Offerte</KineticText>
              <DiagonalArrow size={16} color="#C5A059" />
            </Link>
          </div>
          </Reveal>
        </div>

        {/* OPTIONEEL LOSGEKOPPELD: HOSTING, BEVEILIGING & ONDERHOUD */}
        <Reveal variant="up">
        <div
          className="spotlight-card"
          onMouseMove={handleSpotlightMove}
          style={{
            marginTop: '4.5rem',
            backgroundColor: 'rgba(22, 34, 59, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(197, 160, 89, 0.35)',
            borderRadius: '12px',
            padding: 'clamp(1.85rem, 4vw, 3rem)',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.3vw, 2.25rem)', color: '#F5EFE4', marginBottom: '0.75rem' }}>
              Onderhoud, hosting &amp; doorlopende support
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.7 }}>
              Wij koppelen het onderhoud los van de bouwkosten van uw website. U betaalt voor de bouw eenmalig en kiest daarna zelf of u hosting, beveiliging en aanpassingen door ons laat regelen.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.75rem',
              alignItems: 'stretch',
            }}
          >
            {/* Optie 1: Onderhoud Basis (€ 49,- p/m) */}
            <div
              style={{
                backgroundColor: 'rgba(9, 14, 23, 0.78)',
                border: '1px solid rgba(197, 160, 89, 0.32)',
                borderRadius: '8px',
                padding: '2rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ minHeight: '28px', display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#C5A059' }}>
                    Technisch Beheer
                  </span>
                </div>
                <h3 style={{ fontSize: '1.42rem', color: '#F5EFE4', marginBottom: '0.6rem', whiteSpace: 'nowrap' }}>
                  Onderhoud Basis
                </h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1.1rem', minHeight: '42px' }}>
                  <span className="font-serif" style={{ fontSize: '2.35rem', fontWeight: 700, color: '#C5A059', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    €&nbsp;49,-
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8', whiteSpace: 'nowrap' }}>p/m (excl. btw)</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Voor ondernemers die willen dat hun website of webshop altijd snel, veilig en up-to-date in de lucht blijft zonder er zelf naar om te kijken.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem', color: '#E2E8F0', marginBottom: '1.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Snelle Europese cloud hosting &amp; SSL-certificaat</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Dagelijkse automatische back-ups &amp; 24/7 uptime-monitoring</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Doorlopende beveiligings- &amp; React/Next.js software-updates</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Technische storingsdienst &amp; domeinbeheer</span>
                  </li>
                </ul>
              </div>
              <Link to="/contact?pakket=onderhoud-basis" className="btn-secondary" style={{ width: '100%' }}>
                <span>Onderhoud Basis Kiezen</span>
                <ArrowRight size={15} color="#C5A059" />
              </Link>
            </div>

            {/* Optie 2: Onderhoud & Content (€ 89,- p/m) */}
            <div
              style={{
                backgroundColor: 'rgba(17, 26, 46, 0.98)',
                border: '2px solid #C5A059',
                borderRadius: '8px',
                padding: '2rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div>
                <div style={{ minHeight: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#C5A059' }}>
                    Beheer &amp; Aanpassingen
                  </span>
                  <span
                    style={{
                      backgroundColor: '#C5A059',
                      color: '#090E17',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Meest Gekozen
                  </span>
                </div>
                <h3 style={{ fontSize: '1.42rem', color: '#F5EFE4', marginBottom: '0.6rem', whiteSpace: 'nowrap' }}>
                  Onderhoud &amp; Content
                </h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1.1rem', minHeight: '42px' }}>
                  <span className="font-serif" style={{ fontSize: '2.35rem', fontWeight: 700, color: '#C5A059', lineHeight: 1, whiteSpace: 'nowrap' }}>
                    €&nbsp;89,-
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8', whiteSpace: 'nowrap' }}>p/m (excl. btw)</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Voor bedrijven die naast snelle hosting ook regelmatig teksten, foto&apos;s, projecten of producten willen laten aanpassen zonder losse uurtarieven.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem', color: '#E2E8F0', marginBottom: '1.5rem' }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span><strong>Alles uit Onderhoud Basis</strong> (hosting, SSL, back-ups &amp; updates)</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Doorlopende tekst- en fotowijzigingen op verzoek</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Nieuwe projecten, cases of producten laten plaatsen</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Directe prioriteitssupport via WhatsApp en e-mail</span>
                  </li>
                </ul>
              </div>
              <Link to="/contact?pakket=onderhoud-content" className="btn-primary" style={{ width: '100%' }}>
                <span>Onderhoud &amp; Content Kiezen</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Optie 3: Geen onderhoud? Eigen hosting */}
            <div
              style={{
                backgroundColor: 'rgba(9, 14, 23, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: '8px',
                padding: '2rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ minHeight: '28px', display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94A3B8' }}>
                    Zelf Beheerd
                  </span>
                </div>
                <h3 style={{ fontSize: '1.42rem', color: '#F5EFE4', marginBottom: '0.6rem', whiteSpace: 'nowrap' }}>
                  Geen onderhoud?
                </h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1.1rem', minHeight: '42px' }}>
                  <span className="font-serif" style={{ fontSize: '1.65rem', fontWeight: 700, color: '#F5EFE4', lineHeight: 1.2 }}>
                    Eigen hosting
                  </span>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  Wilt u geen maandelijks onderhoudspakket? Dan verzorgen wij de volledige oplevering op de eigen hosting van de klant tegen een eenmalige overdrachtstoeslag, zonder doorlopende support.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.55, marginBottom: '1.5rem' }}>
                  {[
                    'Volledige oplevering van uw website op uw eigen hosting',
                    'Eenmalige overdrachtstoeslag voor externe serverinrichting',
                    'Geen maandelijkse kosten bij Webvastgoed.nl',
                    'Zonder doorlopende technische updates of support',
                  ].map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <Check size={16} color="#94A3B8" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="btn-secondary" style={{ width: '100%' }}>
                <span>Vraag naar de Voorwaarden</span>
                <ArrowRight size={15} color="#C5A059" />
              </Link>
            </div>
          </div>
        </div>
        </Reveal>

        {/* EERLIJKE PRIJSVERGELIJKING & WAARDEVERANKERING */}
        <Reveal variant="up">
        <div
          style={{
            marginTop: '4rem',
            backgroundColor: 'rgba(22, 34, 59, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(197, 160, 89, 0.35)',
            borderRadius: '12px',
            padding: 'clamp(1.85rem, 4vw, 3rem)',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem auto' }}>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.2vw, 2.2rem)', color: '#F5EFE4', marginBottom: '0.75rem' }}>
              Waarom kunnen wij maatwerk aanbieden voor dit tarief?
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.7 }}>
              Veel ondernemers vragen zich af hoe het verschil tussen een traditioneel webbureau van duizenden euro&apos;s en onze tarieven ontstaat. Omdat u rechtstreeks met de bouwer schakelt zonder duur kantoorpand of accountmanagers, betaalt u alleen voor uw website zelf.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.5rem',
            }}
          >
            {/* Optie A: Traditioneel Webbureau */}
            <div
              style={{
                backgroundColor: 'rgba(9, 14, 23, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '8px',
                padding: '1.75rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94A3B8', marginBottom: '0.4rem' }}>
                Traditioneel Webbureau
              </div>
              <div className="font-serif" style={{ fontSize: '1.42rem', color: '#F5EFE4', fontWeight: 700, marginBottom: '1rem', whiteSpace: 'nowrap' }}>
                €&nbsp;2.500,- tot €&nbsp;7.500,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.55 }}>
                <li>• Hoge aanloopkosten door kantoorpanden, accountmanagers en vergaderingen</li>
                <li>• Doorlooptijd van gemiddeld 8 tot 14 weken</li>
                <li>• Vaak alsnog gebouwd op een zwaar WordPress of PHP systeem</li>
                <li>• Achteraf uurtarief van € 95,- tot € 135,- voor elke tekstaanpassing</li>
              </ul>
            </div>

            {/* Optie B: Standaard Template / Zelfbouw */}
            <div
              style={{
                backgroundColor: 'rgba(9, 14, 23, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '8px',
                padding: '1.75rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94A3B8', marginBottom: '0.4rem' }}>
                Standaard Template Bouwer
              </div>
              <div className="font-serif" style={{ fontSize: '1.42rem', color: '#F5EFE4', fontWeight: 700, marginBottom: '1rem', whiteSpace: 'nowrap' }}>
                €&nbsp;500,- tot €&nbsp;1.500,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.55 }}>
                <li>• Standaard thema dat al door duizenden andere bedrijven wordt gebruikt</li>
                <li>• Trage mobiele laadtijd door 20+ losse plugins van derden</li>
                <li>• Kwetsbaar voor verouderde plugins en geautomatiseerde inbraakpogingen</li>
                <li>• Beperkte Google vindbaarheid door vervuilde broncode</li>
              </ul>
            </div>

            {/* Optie C: Webvastgoed.nl */}
            <div
              style={{
                backgroundColor: 'rgba(17, 26, 46, 0.98)',
                border: '2px solid #C5A059',
                borderRadius: '8px',
                padding: '1.75rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#C5A059', marginBottom: '0.4rem' }}>
                Webvastgoed.nl Maatwerk
              </div>
              <div className="font-serif" style={{ fontSize: '1.42rem', color: '#C5A059', fontWeight: 700, marginBottom: '1rem', whiteSpace: 'nowrap' }}>
                €&nbsp;300,- actie / v.a. €&nbsp;950,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: '#F1F5F9', lineHeight: 1.55 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>100% op maat ontworpen in React &amp; Next.js zonder standaard templates</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Binnen 5 tot 10 werkdagen compleet opgeleverd</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Geen kwetsbare PHP databases of trage plugins</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Onderhoud &amp; hosting flexibel los te kiezen (vanaf € 49,- p/m)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contextual Internal Links */}
          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(148, 163, 184, 0.18)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '0.9rem',
              color: '#CBD5E1',
            }}
          >
            <span>
              Meer weten over de opbouw van onze tarieven en het losgekoppelde onderhoud? Lees onze gids:{' '}
              <Link to="/kennisbank/wat-kost-een-bedrijfswebsite" style={{ color: '#C5A059', textDecoration: 'underline', fontWeight: 600 }}>
                Wat kost een professionele bedrijfswebsite laten maken?
              </Link>
            </span>
            <Link to="/portfolio" className="arch-link kinetic-trigger" style={{ color: '#C5A059', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <KineticText>Bekijk opgeleverde voorbeelden</KineticText>
              <DiagonalArrow size={15} color="#C5A059" />
            </Link>
          </div>
        </div>
        </Reveal>
      </div>
    </div>
  );
}
