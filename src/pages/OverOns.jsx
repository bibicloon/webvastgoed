import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
} from '../components/MotionPrimitives';

export default function OverOns() {
  return (
    <div className="sp-page">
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

      <SubpageHeader
        title="Over Webvastgoed.nl"
        lead="Rechtstreeks schakelen met de bouwer, vaste prijzen vooraf en een website waar uw bedrijf jarenlang op kan groeien."
        image="/assets/hero_studio_atelier.jpg"
        imagePosition="70% center"
      />

      {/* Band 1: Open Vision Spread & Real Project Showcase */}
      <section className="sp-band-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2.25rem, 5vw, 4.5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left: Open editorial statement without card wrapper or avatar */}
            <Reveal variant="up">
              <div>
                <blockquote
                  style={{
                    margin: 0,
                    paddingLeft: '1.5rem',
                    borderLeft: '2px solid rgba(197, 160, 89, 0.55)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.1rem',
                  }}
                >
                  <p
                    className="font-serif"
                    style={{
                      fontSize: 'clamp(1.22rem, 1.08rem + 0.45vw, 1.48rem)',
                      fontWeight: 500,
                      color: '#F5EFE4',
                      lineHeight: 1.45,
                      letterSpacing: '-0.014em',
                      margin: 0,
                    }}
                  >
                    Voor de meeste klanten is uw website de eerste indruk van uw bedrijf. Net zoals u een bedrijfspand stevig fundeert, verdient uw website techniek die na een jaar nog steeds snel en veilig draait.
                  </p>
                  <p
                    style={{
                      fontSize: '1.02rem',
                      color: 'rgba(245, 239, 228, 0.78)',
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    Veel ondernemers betalen bij een traditioneel bureau duizenden euro&apos;s, of krijgen voor weinig geld een traag WordPress-template dat na een paar updates problemen geeft. Met React en Next.js bouwen wij echt maatwerk zonder PHP, tegen vaste prijzen die ook voor ZZP en MKB kloppen.
                  </p>
                </blockquote>

                <div
                  style={{
                    marginTop: '2rem',
                    paddingTop: '1.35rem',
                    borderTop: '1px solid rgba(245, 239, 228, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <div
                      className="font-serif"
                      style={{ fontSize: '1.3rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1.2 }}
                    >
                      Stefan
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.7)', marginTop: '0.2rem' }}>
                      Oprichter, Webvastgoed.nl
                    </div>
                  </div>

                  <Link
                    to="/portfolio"
                    className="arch-link kinetic-trigger"
                    style={{
                      color: '#F5EFE4',
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <KineticText>Bekijk ons werk</KineticText>
                    <DiagonalArrow size={15} color="#C5A059" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Right: Real Showcase Image + Hairline Facts */}
            <Reveal variant="curtain" delay={90}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(245, 239, 228, 0.16)',
                    backgroundColor: '#0D1526',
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
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '1.25rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(245, 239, 228, 0.12)',
                  }}
                >
                  {[
                    { label: '100% Maatwerk', desc: 'Geen standaard thema’s' },
                    { label: '100% Veilig', desc: 'Volledig vrij van PHP' },
                    { label: 'Alle schermen', desc: 'Mobiel, tablet en desktop' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div style={{ color: '#F5EFE4', fontWeight: 600, fontSize: '0.96rem', marginBottom: '0.2rem' }}>
                        {stat.label}
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.72)', lineHeight: 1.45 }}>
                        {stat.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 2: Warm Ivory Reading Surface — 3 Beloftes */}
      <section className="sp-band-ivory">
        <div className="container">
          <div className="sp-section-head">
            <h2>Onze drie beloftes aan elke ondernemer</h2>
            <p>
              Heldere afspraken, moderne techniek en een resultaat waar u jarenlang op kunt bouwen.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
              gap: '2.25rem',
            }}
          >
            {[
              {
                label: 'Techniek',
                title: 'Moderne React & Next.js code',
                text: 'Wij bouwen met dezelfde moderne technologie waar grote techbedrijven op draaien. Uw website voelt daardoor direct en vloeiend aan op elk toestel.',
              },
              {
                label: 'Resultaat',
                title: 'Gebouwd voor Google & conversie',
                text: 'Een mooie website heeft pas waarde als deze klanten oplevert. Wij zorgen voor een logische opbouw, duidelijke actieknoppen en sterke technische SEO.',
              },
              {
                label: 'Samenwerking',
                title: 'Persoonlijk & zonder gedoe',
                text: 'Korte lijnen, heldere afspraken vooraf en snelle oplevering. U hoeft zich niet bezig te houden met ingewikkelde technische instellingen.',
              },
            ].map((item, idx) => (
              <Reveal key={item.label} variant="up" delay={idx * 70}>
                <div style={{ borderTop: '1px solid rgba(9, 14, 23, 0.16)', paddingTop: '1.35rem' }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#8A6520', marginBottom: '0.5rem' }}>
                    {item.label}
                  </div>
                  <h3 style={{ fontSize: '1.42rem', marginBottom: '0.6rem' }}>
                    {item.title}
                  </h3>
                  <p className="sp-ivory-muted" style={{ fontSize: '0.96rem', lineHeight: 1.65, margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Transparante Vergelijking & Bedrijfszekerheden */}
      <section className="sp-band-dark">
        <div className="container">
          <div className="sp-section-head">
            <h2>Webvastgoed.nl vergeleken met traditionele webbureaus en zelfbouw</h2>
            <p>
              U schakelt direct met de bouwer, krijgt snelle maatwerk techniek en betaalt vaste, eerlijke prijzen. Zonder duur kantoorpand of verplichte onderhoudscontracten.
            </p>
          </div>

          <div className="sp-table-wrap" style={{ marginBottom: '2.5rem' }}>
            <table className="sp-table">
              <thead>
                <tr>
                  <th scope="col">Kenmerk</th>
                  <th scope="col" style={{ color: '#F5EFE4' }}>Webvastgoed.nl</th>
                  <th scope="col">Traditioneel bureau</th>
                  <th scope="col">Zelfbouw (Wix / WP)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Techniek &amp; Veiligheid</td>
                  <td style={{ color: '#F5EFE4' }}>React &amp; Next.js maatwerk (0% PHP)</td>
                  <td>Vaak WordPress met 20+ plugins</td>
                  <td>Zware standaard templates</td>
                </tr>
                <tr>
                  <td>Investering</td>
                  <td style={{ color: '#F5EFE4' }}>Eenmalig vanaf € 300,- of € 950,-</td>
                  <td>€ 2.500,- tot € 7.500,-</td>
                  <td>Veel eigen tijd + maandkosten</td>
                </tr>
                <tr>
                  <td>Oplevertijd</td>
                  <td style={{ color: '#F5EFE4' }}>5 tot 10 werkdagen</td>
                  <td>6 tot 12 weken</td>
                  <td>Vaak weken naast uw werk</td>
                </tr>
                <tr>
                  <td>Contact &amp; Eigendom</td>
                  <td style={{ color: '#F5EFE4' }}>Direct met de bouwer, 100% uw eigendom</td>
                  <td>Accountmanagers &amp; ticketsystemen</td>
                  <td>Vast aan het platform (niet verhuisbaar)</td>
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
              gap: '1.5rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(245, 239, 228, 0.14)',
            }}
          >
            <div style={{ fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.65 }}>
              <strong style={{ color: '#F5EFE4' }}>Bedrijfsgegevens Webvastgoed.nl:</strong> KvK 42077914, BTW NL005478178B19, werkgebied Nederland &amp; België. Direct bereikbaar via{' '}
              <a href="mailto:info@webvastgoed.nl" style={{ color: '#F5EFE4', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                info@webvastgoed.nl
              </a>
              .
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/investeringsplannen" className="btn-secondary">
                <span>Bekijk tarieven</span>
              </Link>
              <Link to="/contact" className="btn-primary kinetic-trigger">
                <KineticText>Vrijblijvend kennismaken</KineticText>
                <DiagonalArrow size={16} color="#090E17" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
