import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  handleSpotlightMove,
} from '../components/MotionPrimitives';

export default function OverOns() {
  return (
    <div
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        minHeight: '85vh',
      }}
    >
      <SEO
        title="Over Ons & Werkwijze Maatwerk Websites"
        description="Maak kennis met Stefan en Webvastgoed.nl: 100% maatwerk websites en webshops in React & Next.js zonder WordPress, PHP plugins of wurgcontracten."
        keywords="over webvastgoed, maatwerk webdesign zonder wordpress, react nextjs webbureau, veilige website laten bouwen"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          'name': 'Over Webvastgoed.nl & Onze Werkwijze',
          'description': 'Waarom Webvastgoed.nl kiest voor 100% maatwerk in React en Next.js zonder verouderde PHP plugins of standaard templates.',
          'url': 'https://www.webvastgoed.nl/over-ons',
          'mainEntity': {
            '@type': 'Person',
            'name': 'Stefan',
            'jobTitle': 'Oprichter & Lead Developer',
            'url': 'https://www.webvastgoed.nl/over-ons',
            'worksFor': {
              '@type': 'Organization',
              'name': 'Webvastgoed.nl',
              'url': 'https://www.webvastgoed.nl'
            }
          }
        }}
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
              'linear-gradient(180deg, rgba(9, 14, 23, 0.56) 0%, rgba(9, 14, 23, 0.54) 55%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Over Webvastgoed.nl
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Rechtstreeks schakelen met de bouwer, vaste prijzen vooraf en een website waar uw bedrijf jarenlang op kan groeien.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        {/* Main Grid: Vision Statement & Real Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3rem)',
            alignItems: 'center',
            marginBottom: '4.5rem',
          }}
        >
          {/* Left: Vision */}
          <Reveal variant="up">
          <div
            className="spotlight-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.94)',
              border: '1px solid rgba(197, 160, 89, 0.35)',
              borderRadius: '12px',
              padding: '2.5rem',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#C5A059' }}>
                Waarom Webvastgoed.nl
              </span>
            </div>

            <blockquote style={{ position: 'relative', marginBottom: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p
                style={{
                  fontSize: 'clamp(1.04rem, 1.2vw, 1.14rem)',
                  fontWeight: 400,
                  color: '#F5EFE4',
                  lineHeight: 1.75,
                }}
              >
                Voor de meeste klanten is uw website de eerste indruk van uw bedrijf. Net zoals u een bedrijfspand stevig fundeert, verdient uw website techniek die na een jaar nog steeds snel en veilig draait.
              </p>
              <p
                style={{
                  fontSize: 'clamp(1.04rem, 1.2vw, 1.14rem)',
                  fontWeight: 400,
                  color: '#CBD5E1',
                  lineHeight: 1.75,
                }}
              >
                Veel ondernemers betalen bij een traditioneel bureau duizenden euro&apos;s, of krijgen voor weinig geld een traag WordPress template dat na een paar updates problemen geeft. Met React en Next.js bouwen wij echt maatwerk zonder PHP, tegen vaste prijzen die ook voor ZZP en MKB kloppen.
              </p>
            </blockquote>

            <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.2)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                <div
                  aria-hidden="true"
                  className="font-serif"
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '8px',
                    backgroundColor: '#090E17',
                    border: '1px solid rgba(197, 160, 89, 0.65)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#C5A059',
                    flexShrink: 0,
                  }}
                >
                  S
                </div>
                <div>
                  <div className="font-serif" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#C5A059', lineHeight: 1.2 }}>
                    Stefan
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1', fontWeight: 600, marginTop: '0.2rem' }}>
                    Oprichter, Webvastgoed.nl
                  </div>
                </div>
              </div>

              <Link to="/portfolio" className="arch-link kinetic-trigger" style={{ color: '#C5A059', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
                <KineticText>Bekijk ons werk</KineticText>
                <DiagonalArrow size={15} color="#C5A059" />
              </Link>
            </div>
          </div>
          </Reveal>

          {/* Right: Concrete Guarantees & Real Project Preview */}
          <Reveal variant="curtain" delay={90}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                backgroundColor: '#090E17',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
              }}
            >
              <img
                src="/assets/marktplaats_4_brokling_afbouw.jpg"
                alt="Brökling Afbouw & Montage maatwerk website op laptop, telefoon en tablet"
                loading="lazy"
                decoding="async"
                width="1280"
                height="853"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '1rem',
              }}
            >
              {[
                { label: '100% Maatwerk', desc: 'Geen standaard thema’s' },
                { label: '100% Veilig', desc: 'Volledig vrij van PHP' },
                { label: 'Alle Schermen', desc: 'Mobiel, tablet & desktop' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'rgba(22, 34, 59, 0.92)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(197, 160, 89, 0.25)',
                    borderRadius: '8px',
                    padding: '1.15rem 1.2rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#C5A059', fontWeight: 700, fontSize: '0.94rem', marginBottom: '0.3rem', whiteSpace: 'nowrap' }}>
                    <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
                    <span>{stat.label}</span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#CBD5E1', lineHeight: 1.45 }}>{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
          </Reveal>
        </div>

        {/* 3 Core Technical Pillars */}
        <div>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
            <h2 style={{ color: '#F5EFE4', marginBottom: '0.5rem' }}>
              Onze drie beloftes aan elke ondernemer
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1.05rem' }}>
              Heldere afspraken, moderne techniek en een resultaat waar u jarenlang op kunt bouwen.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                label: 'Techniek',
                title: 'Moderne React & Next.js Code',
                text: 'Wij bouwen met dezelfde moderne technologie waar grote techbedrijven op draaien. Uw website voelt daardoor direct en vloeiend aan op elk toestel.',
              },
              {
                label: 'Resultaat',
                title: 'Gebouwd voor Google & Conversie',
                text: 'Een mooie website heeft pas waarde als deze klanten oplevert. Wij zorgen voor een logische opbouw, duidelijke actieknoppen en sterke technische SEO.',
              },
              {
                label: 'Samenwerking',
                title: 'Persoonlijk & Zonder Gedoe',
                text: 'Korte lijnen, heldere afspraken vooraf en snelle oplevering. U hoeft zich niet bezig te houden met ingewikkelde technische instellingen.',
              },
            ].map((item, idx) => (
              <Reveal key={idx} variant="scale" delay={idx * 85} style={{ display: 'flex' }}>
              <div
                className="spotlight-card interactive-card"
                onMouseMove={handleSpotlightMove}
                style={{
                  backgroundColor: 'rgba(17, 26, 46, 0.94)',
                  border: '1px solid rgba(197, 160, 89, 0.3)',
                  borderRadius: '12px',
                  padding: '2.25rem 2rem',
                  width: '100%',
                  boxShadow: '0 14px 32px rgba(0, 0, 0, 0.35)',
                }}
              >
                <div style={{ marginBottom: '0.85rem', paddingBottom: '0.7rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#C5A059' }}>
                    {item.label}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.45rem', color: '#F5EFE4', marginBottom: '0.65rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                  {item.text}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Transparante Vergelijking & Bedrijfszekerheden (E-E-A-T Trust Section) */}
        <section
          style={{
            marginTop: '4rem',
            backgroundColor: 'rgba(22, 34, 59, 0.94)',
            border: '1px solid rgba(197, 160, 89, 0.34)',
            borderRadius: '10px',
            padding: 'clamp(1.75rem, 4vw, 2.75rem)',
          }}
        >
          <div style={{ maxWidth: '760px', marginBottom: '1.75rem' }}>
            <h2 style={{ color: '#F5EFE4', fontSize: '1.7rem', marginBottom: '0.6rem' }}>
              Webvastgoed.nl vergeleken met traditionele webbureaus en zelfbouw
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.7 }}>
              U schakelt direct met de bouwer, krijgt snelle maatwerk techniek en betaalt vaste, eerlijke prijzen. Zonder duur kantoorpand of verplichte onderhoudscontracten.
            </p>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: '8px', border: '1px solid rgba(197, 160, 89, 0.25)', backgroundColor: 'rgba(9, 14, 23, 0.78)', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem', minWidth: '560px' }}>
              <thead>
                <tr style={{ backgroundColor: 'rgba(17, 26, 46, 0.96)' }}>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Kenmerk</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Webvastgoed.nl</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Traditioneel Bureau</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Zelfbouw (Wix / WP)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>
                  <td style={{ padding: '0.85rem 1rem', color: '#F5EFE4', fontWeight: 600 }}>Techniek &amp; Veiligheid</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#E2E8F0' }}>React &amp; Next.js maatwerk (0% PHP)</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Vaak WordPress met 20+ plugins</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Zware standaard templates</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>
                  <td style={{ padding: '0.85rem 1rem', color: '#F5EFE4', fontWeight: 600 }}>Investering</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#E2E8F0' }}>Eenmalig vanaf € 300,- of € 950,-</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>€ 2.500,- tot € 7.500,-</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Veel eigen tijd + maandkosten</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>
                  <td style={{ padding: '0.85rem 1rem', color: '#F5EFE4', fontWeight: 600 }}>Oplevertijd</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#E2E8F0' }}>5 tot 10 werkdagen</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>6 tot 12 weken</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Vaak weken naast uw werk</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.85rem 1rem', color: '#F5EFE4', fontWeight: 600 }}>Contact &amp; Eigendom</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#E2E8F0' }}>Direct met de bouwer, 100% uw eigendom</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Accountmanagers &amp; ticketsystemen</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#CBD5E1' }}>Vast aan het platform (niet verhuisbaar)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(148, 163, 184, 0.18)',
            }}
          >
            <div style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.65 }}>
              <strong style={{ color: '#F5EFE4' }}>Bedrijfsgegevens Webvastgoed.nl:</strong> KvK 42077914, BTW NL005478178B19, werkgebied Nederland &amp; België. Direct bereikbaar via{' '}
              <a href="mailto:info@webvastgoed.nl" style={{ color: '#C5A059', textDecoration: 'underline' }}>info@webvastgoed.nl</a>.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/investeringsplannen" className="btn-secondary">
                <span>Bekijk Tarieven</span>
              </Link>
              <Link to="/contact" className="btn-primary">
                <span>Vrijblijvend Kennismaken</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
