import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import PackageConfigurator from '../components/PackageConfigurator';
import WordPressCostComparator from '../components/WordPressCostComparator';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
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
    <div className="sp-page">
      <SEO
        title="Website Laten Maken Tarieven (Vanaf € 300)"
        description="Heldere eenmalige tarieven: Starter Website € 300,-, Bedrijfswebsite vanaf € 950,- en Maatwerk Webshop vanaf € 1.950,-. Optioneel onderhoud vanaf € 49,- p/m."
        keywords="website laten maken kosten, website 300 euro, bedrijfswebsite 950 euro, maatwerk website tarieven, webshop laten bouwen prijs"
        schema={plansSchema}
      />

      <SubpageHeader
        title="Tarieven en pakketten"
        lead="Heldere eenmalige bouwtarieven zonder verplichte onderhoudscontracten. Gebruik de keuzehulp of vergelijk de pakketten hieronder."
        image="/assets/hero_tarieven_luxury.jpg"
        imagePosition="right center"
      />

      {/* Band 1: Interactive Keuzehulp */}
      <section className="sp-band-dark">
        <div className="container">
          <PackageConfigurator />
        </div>
      </section>

      {/* Band 2: Portfolio Actie Strip + 3 Pakketten */}
      <section className="sp-band-navy">
        <div className="container">
          <Reveal variant="up">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '2rem',
                alignItems: 'center',
                paddingBottom: '2.75rem',
                marginBottom: '2.75rem',
                borderBottom: '1px solid rgba(245, 239, 228, 0.14)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#C5A059', marginBottom: '0.45rem' }}>
                  Tijdelijke Portfolio Actie
                </div>
                <h2 style={{ color: '#F5EFE4', marginBottom: '0.65rem' }}>
                  Starter Website (max. 3 pagina&apos;s)
                </h2>
                <p style={{ color: 'rgba(245, 239, 228, 0.78)', fontSize: '0.98rem', lineHeight: 1.65, maxWidth: '58ch', marginBottom: '1.1rem' }}>
                  Omdat wij ons portfolio verder uitbreiden, bouwen wij tijdelijk een complete bedrijfswebsite tot 3 pagina&apos;s (bijv. <em>Home, Diensten en Contact</em>) voor een eenmalige actieprijs. Meer pagina&apos;s zijn altijd mogelijk tegen een eerlijke meerprijs.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.82)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="rgba(245, 239, 228, 0.72)" /> 100% Maatwerk Design</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="rgba(245, 239, 228, 0.72)" /> Mobiel, Tablet &amp; Desktop</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="rgba(245, 239, 228, 0.72)" /> Geen PHP / Veilige Code</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Check size={16} color="rgba(245, 239, 228, 0.72)" /> Contactformulier &amp; Basis SEO</span>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  justifySelf: 'start',
                }}
              >
                <div className="font-serif tabular-nums" style={{ fontSize: 'clamp(2.5rem, 3.6vw, 3.4rem)', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                  €&nbsp;300,-
                </div>
                <div style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.72)' }}>
                  Eenmalig (excl. btw), zonder verplichte maandkosten
                </div>
                <Link to="/contact?pakket=actie" className="btn-primary kinetic-trigger" style={{ marginTop: '0.25rem' }}>
                  <KineticText>Actie aanvragen</KineticText>
                  <DiagonalArrow size={16} color="#090E17" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch',
            }}
          >
            {/* Bedrijfswebsite */}
            <Reveal variant="scale" delay={0} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <h3 style={{ fontSize: '1.55rem', color: '#F5EFE4', marginBottom: '0.75rem' }}>
                    Bedrijfswebsite
                  </h3>
                  <div style={{ marginBottom: '1.35rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.66)' }}>vanaf</span>
                      <span className="font-serif tabular-nums" style={{ fontSize: '2.35rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                        €&nbsp;950,-
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.72)', marginTop: '0.4rem' }}>
                      Eenmalige investering (excl. btw), 100% uw eigendom
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Volledig maatwerk ontwerp (tot 8 pagina’s)',
                      'Snelle maatwerk techniek (React & Next.js)',
                      'Geoptimaliseerd voor mobiel, tablet & desktop',
                      'Uitgebreide technische Google SEO & Schema.org opzet',
                      'Conversiegerichte offerte- & WhatsApp modules',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.84)' }}>
                        <Check size={17} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact?pakket=bedrijfswebsite" className="btn-secondary kinetic-trigger" style={{ width: '100%' }}>
                  <KineticText>Bedrijfswebsite bespreken</KineticText>
                  <DiagonalArrow size={16} color="#F5EFE4" />
                </Link>
              </div>
            </Reveal>

            {/* Maatwerk Webshop (Featured accent) */}
            <Reveal variant="scale" delay={80} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface sp-surface--featured" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.55rem', color: '#F5EFE4', margin: 0 }}>
                      Maatwerk Webshop
                    </h3>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C5A059', whiteSpace: 'nowrap' }}>
                      Meest gekozen
                    </span>
                  </div>
                  <div style={{ marginBottom: '1.35rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(245, 239, 228, 0.14)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.66)' }}>vanaf</span>
                      <span className="font-serif tabular-nums" style={{ fontSize: '2.35rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                        €&nbsp;1.950,-
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.72)', marginTop: '0.4rem' }}>
                      Eenmalige investering (excl. btw), direct klaar voor verkoop
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Luxe webshop ontwerp op maat (zoals Pastry Company)',
                      'Tot 50 producten overzichtelijk ingericht',
                      'Directe koppeling met iDEAL, Bancontact & creditcard',
                      'Geoptimaliseerd voor mobiel bestellen & conversie',
                      'Product Schema.org opzet voor optimale Google vindbaarheid',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.88)' }}>
                        <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact?pakket=webshop" className="btn-primary kinetic-trigger" style={{ width: '100%' }}>
                  <KineticText>Webshop bespreken</KineticText>
                  <DiagonalArrow size={16} color="#090E17" />
                </Link>
              </div>
            </Reveal>

            {/* Maatwerk & Platforms */}
            <Reveal variant="scale" delay={160} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <h3 style={{ fontSize: '1.55rem', color: '#F5EFE4', marginBottom: '0.75rem' }}>
                    Maatwerk &amp; Platforms
                  </h3>
                  <div style={{ marginBottom: '1.35rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div className="font-serif" style={{ fontSize: '2.05rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1.15 }}>
                      Op aanvraag
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.72)', marginTop: '0.45rem' }}>
                      Vooraf vaste, transparante offerte op maat
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Interactieve route of prijsberekenaars (zoals Smart Stops)',
                      'Voor/Na projectsliders & interactieve keuzehulpen',
                      'Meertalige websites en internationale platforms',
                      'Koppelingen met externe API’s, CRM of boekingssystemen',
                      'Volledige begeleiding van ontwerp tot livegang',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.84)' }}>
                        <Check size={17} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact?pakket=maatwerk" className="btn-secondary kinetic-trigger" style={{ width: '100%' }}>
                  <KineticText>Vrijblijvende offerte</KineticText>
                  <DiagonalArrow size={16} color="#F5EFE4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 3: Losgekoppeld Onderhoud */}
      <section className="sp-band-dark">
        <div className="container">
          <div className="sp-section-head">
            <h2 style={{ color: '#F5EFE4' }}>Onderhoud, hosting &amp; doorlopende support</h2>
            <p>
              Wij koppelen het onderhoud los van de bouwkosten van uw website. U betaalt voor de bouw eenmalig en kiest daarna zelf of u hosting, beveiliging en aanpassingen door ons laat regelen.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch',
            }}
          >
            {/* Optie 1 */}
            <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', color: '#F5EFE4', marginBottom: '0.5rem' }}>Onderhoud Basis</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1rem' }}>
                  <span className="font-serif tabular-nums" style={{ fontSize: '2.1rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                    €&nbsp;49,-
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.68)' }}>p/m (excl. btw)</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.76)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Voor ondernemers die willen dat hun website of webshop altijd snel, veilig en up-to-date in de lucht blijft.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.84)', marginBottom: '1.65rem' }}>
                  {[
                    'Snelle Europese cloud hosting & SSL-certificaat',
                    'Dagelijkse automatische back-ups & 24/7 monitoring',
                    'Doorlopende beveiligings- & software-updates',
                    'Technische storingsdienst & domeinbeheer',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <Check size={16} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/contact?pakket=onderhoud-basis" className="btn-secondary kinetic-trigger" style={{ width: '100%' }}>
                <KineticText>Onderhoud Basis kiezen</KineticText>
                <DiagonalArrow size={15} color="#F5EFE4" />
              </Link>
            </div>

            {/* Optie 2 (Featured accent) */}
            <div className="sp-surface sp-surface--featured" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.4rem', color: '#F5EFE4', margin: 0 }}>Onderhoud &amp; Content</h3>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#C5A059', whiteSpace: 'nowrap' }}>Meest gekozen</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1rem' }}>
                  <span className="font-serif tabular-nums" style={{ fontSize: '2.1rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                    €&nbsp;89,-
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.68)' }}>p/m (excl. btw)</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Voor bedrijven die naast hosting ook regelmatig teksten, foto&apos;s, projecten of producten willen laten bijwerken.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.88)', marginBottom: '1.65rem' }}>
                  {[
                    'Alles uit Onderhoud Basis (hosting, SSL & updates)',
                    'Doorlopende tekst- en fotowijzigingen op verzoek',
                    'Nieuwe projecten, cases of producten laten plaatsen',
                    'Directe support via WhatsApp en e-mail',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/contact?pakket=onderhoud-content" className="btn-primary kinetic-trigger" style={{ width: '100%' }}>
                <KineticText>Onderhoud &amp; Content kiezen</KineticText>
                <DiagonalArrow size={15} color="#090E17" />
              </Link>
            </div>

            {/* Optie 3 */}
            <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', color: '#F5EFE4', marginBottom: '0.5rem' }}>Eigen hosting</h3>
                <div className="font-serif" style={{ fontSize: '1.85rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1.15, marginBottom: '1rem' }}>
                  €&nbsp;0,- p/m
                </div>
                <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.76)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Wilt u geen maandelijks onderhoudspakket? Dan leveren wij uw website volledig op uw eigen hosting op tegen een eenmalige overdrachtstoeslag.
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.8)', marginBottom: '1.65rem' }}>
                  {[
                    'Volledige oplevering op uw eigen hosting',
                    'Eenmalige overdrachtstoeslag voor serverinrichting',
                    'Geen maandelijkse kosten bij Webvastgoed.nl',
                    'Zonder doorlopende technische updates of support',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <Check size={16} color="rgba(245, 239, 228, 0.62)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="btn-secondary kinetic-trigger" style={{ width: '100%' }}>
                <KineticText>Vraag naar de voorwaarden</KineticText>
                <DiagonalArrow size={15} color="#F5EFE4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Warm Ivory Contrast Band — Waarom dit tarief kan */}
      <section className="sp-band-ivory">
        <div className="container">
          <div className="sp-section-head">
            <h2>Waarom kunnen wij maatwerk aanbieden voor dit tarief?</h2>
            <p>
              Veel ondernemers vragen zich af hoe het verschil tussen een traditioneel webbureau en onze tarieven ontstaat. Omdat u rechtstreeks met de bouwer schakelt zonder duur kantoorpand of accountmanagers, betaalt u alleen voor uw website zelf.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '2rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(9, 14, 23, 0.16)',
            }}
          >
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#2A3548', marginBottom: '0.3rem' }}>
                Traditioneel webbureau
              </div>
              <div className="font-serif tabular-nums" style={{ fontSize: '1.55rem', fontWeight: 500, color: '#090E17', marginBottom: '0.9rem' }}>
                €&nbsp;2.500,- tot €&nbsp;7.500,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.94rem', color: '#2A3548', lineHeight: 1.55 }}>
                <li>Hoge aanloopkosten door kantoorpanden, accountmanagers en vergaderingen</li>
                <li>Doorlooptijd van gemiddeld 8 tot 14 weken</li>
                <li>Vaak alsnog gebouwd op een zwaar WordPress of PHP systeem</li>
                <li>Achteraf uurtarief van € 95,- tot € 135,- voor tekstaanpassingen</li>
              </ul>
            </div>

            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#2A3548', marginBottom: '0.3rem' }}>
                Standaard templatebouwer
              </div>
              <div className="font-serif tabular-nums" style={{ fontSize: '1.55rem', fontWeight: 500, color: '#090E17', marginBottom: '0.9rem' }}>
                €&nbsp;500,- tot €&nbsp;1.500,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.94rem', color: '#2A3548', lineHeight: 1.55 }}>
                <li>Standaard thema dat door duizenden andere bedrijven wordt gebruikt</li>
                <li>Trage mobiele laadtijd door 20+ losse plugins van derden</li>
                <li>Kwetsbaar voor verouderde plugins en geautomatiseerde inbraakpogingen</li>
                <li>Beperkte Google-vindbaarheid door vervuilde broncode</li>
              </ul>
            </div>

            <div style={{ borderTop: '2px solid #8A6520', paddingTop: '0.85rem', marginTop: '-0.85rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#8A6520', marginBottom: '0.3rem' }}>
                Webvastgoed.nl maatwerk
              </div>
              <div className="font-serif tabular-nums" style={{ fontSize: '1.55rem', fontWeight: 600, color: '#090E17', marginBottom: '0.9rem' }}>
                €&nbsp;300,- actie / v.a. €&nbsp;950,-
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.94rem', color: '#090E17', lineHeight: 1.55 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#8A6520" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>100% op maat ontworpen in React en Next.js zonder standaard templates</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#8A6520" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>Binnen 5 tot 10 werkdagen compleet opgeleverd</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#8A6520" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>Geen kwetsbare PHP-databases of trage plugins</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Check size={16} color="#8A6520" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>Onderhoud en hosting flexibel los te kiezen (vanaf € 49,- p/m)</span>
                </li>
              </ul>
            </div>
          </div>

          <WordPressCostComparator />

          <div
            style={{
              marginTop: '2.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(9, 14, 23, 0.14)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '0.94rem',
              color: '#2A3548',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem 1.25rem', alignItems: 'center' }}>
              <span>Meer lezen:</span>
              <Link to="/kennisbank/wat-kost-een-bedrijfswebsite" className="sp-ivory-link">
                Kosten bedrijfswebsite
              </Link>
              <Link to="/kennisbank/website-laten-maken-zzp" className="sp-ivory-link">
                Website laten maken als ZZP’er
              </Link>
              <Link to="/kennisbank/wordpress-website-vervangen-door-maatwerk" className="sp-ivory-link">
                Nieuwe WordPress website bouwen naast de oude
              </Link>
              <Link to="/digitale-groei" className="sp-ivory-link">
                SEO &amp; hoger in Google
              </Link>
            </div>
            <Link to="/portfolio" className="sp-ivory-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Bekijk opgeleverde voorbeelden</span>
              <DiagonalArrow size={15} color="#8A6520" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
