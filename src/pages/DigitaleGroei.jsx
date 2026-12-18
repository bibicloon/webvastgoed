import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
} from '../components/MotionPrimitives';
import { KENNISBANK_ARTICLES } from '../data/kennisbankArticles';
import { REGIO_PAGES } from '../data/regioPages';

export default function DigitaleGroei() {
  const seoPlansSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'serviceType': 'Zoekmachine Optimalisatie (SEO)',
    'name': 'SEO & Organische Groei Pakketten - Webvastgoed.nl',
    'description': 'Structurele zoekmachine optimalisatie (SEO) voor bedrijven in Nederland en België: technische SEO, contentstrategie, lokale vindbaarheid en AI-zoekzichtbaarheid.',
    'url': 'https://www.webvastgoed.nl/digitale-groei',
    'image': 'https://www.webvastgoed.nl/assets/og-webvastgoed.jpg',
    'telephone': '+31630037257',
    'email': 'info@webvastgoed.nl',
    'priceRange': '€149 - €549',
    'areaServed': ['NL', 'BE'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'SEO Pakketten',
      'itemListElement': [
        {
          '@type': 'Service',
          'name': 'SEO Start (€ 149,- p/m)',
          'description': 'Technische SEO check, zoekwoordenonderzoek, metadata, H1/H2 structuur, interne linkstructuur en Google Search Console inrichting.',
          'url': 'https://www.webvastgoed.nl/digitale-groei',
        },
        {
          '@type': 'Service',
          'name': 'SEO Grow (€ 299,- p/m)',
          'description': 'Doorlopende zoekwoordanalyse, contentoptimalisatie, nieuwe gerichte SEO landingspagina’s, interne linkbuilding en concurrentieanalyse.',
          'url': 'https://www.webvastgoed.nl/digitale-groei',
        },
        {
          '@type': 'Service',
          'name': 'SEO Dominate (€ 549,- p/m)',
          'description': 'Uitgebreide content- en autoriteitsstrategie, meerdere nieuwe landingspagina’s per maand, actieve linkbuilding, CRO en maandelijkse strategiesessie.',
          'url': 'https://www.webvastgoed.nl/digitale-groei',
        },
      ],
    },
  };

  return (
    <div className="sp-page">
      <SEO
        title="SEO Pakketten & Hoger in Google"
        description="Structurele SEO pakketten (vanaf € 149,- p/m) voor hogere posities in Google en AI zoekmachines. Techniek, landingspagina’s, lokale SEO en autoriteit."
        keywords="SEO pakketten, hoger in google komen, zoekmachine optimalisatie mkb, lokale seo uitbesteden"
        schema={seoPlansSchema}
      />

      <SubpageHeader
        title="SEO en hoger in Google komen"
        lead="Een snelle website is de basis. Met gerichte zoekmachineoptimalisatie vinden nieuwe klanten uw bedrijf direct in Google."
        image="/assets/hero_modern_lounge.jpg"
        imagePosition="68% 45%"
      />

      {/* Band 1: 3 SEO Pakketten */}
      <section className="sp-band-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch',
            }}
          >
            {/* CARD 1: SEO START */}
            <Reveal variant="scale" delay={0} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                    SEO Start
                  </h2>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.55, marginBottom: '1.4rem' }}>
                    Voor bedrijven die hun technische en lokale SEO-basis goed op orde willen hebben.
                  </p>

                  <div style={{ marginBottom: '1.4rem', paddingBottom: '1.35rem', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                      <span className="font-serif tabular-nums" style={{ fontSize: '2.5rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                        €&nbsp;149,-
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.66)' }}>p/m</span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.72)', marginTop: '0.4rem' }}>
                      Eenmalige SEO setup: € 299,-
                    </div>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Technische SEO check en optimalisatie',
                      'Zoekwoordenonderzoek voor uw branche',
                      'Metadata en paginatitels optimalisatie',
                      'Logische H1/H2 koppenstructuur',
                      'Interne linkstructuur verbeteren',
                      'Google Search Console en Analytics inrichting',
                      'Heldere maandelijkse voortgangsrapportage',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.84)' }}>
                        <Check size={17} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact?pakket=seo-start"
                  className="btn-secondary kinetic-trigger"
                  style={{ width: '100%' }}
                >
                  <KineticText>Start met SEO Start</KineticText>
                  <DiagonalArrow size={16} color="#F5EFE4" />
                </Link>
              </div>
            </Reveal>

            {/* CARD 2: SEO GROW (Featured accent) */}
            <Reveal variant="scale" delay={80} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface sp-surface--featured" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.45rem' }}>
                    <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', margin: 0 }}>
                      SEO Grow
                    </h2>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C5A059', whiteSpace: 'nowrap' }}>
                      Meest gekozen
                    </span>
                  </div>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.55, marginBottom: '1.4rem' }}>
                    Voor bedrijven die maandelijks actief willen stijgen op winstgevende zoektermen.
                  </p>

                  <div style={{ marginBottom: '1.35rem', paddingBottom: '1.35rem', borderBottom: '1px solid rgba(245, 239, 228, 0.14)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                      <span className="font-serif tabular-nums" style={{ fontSize: '2.5rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                        €&nbsp;299,-
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.66)' }}>p/m</span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.74)', marginTop: '0.4rem' }}>
                      Eenmalige SEO setup: € 499,-
                    </div>
                  </div>

                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#C5A059', marginBottom: '0.85rem' }}>
                    Alles uit SEO Start, plus:
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Maandelijkse zoekwoordanalyse en kansen',
                      'Doorlopende contentoptimalisatie',
                      'Nieuwe gerichte SEO landingspagina’s',
                      'Uitgebreide interne linkbuilding',
                      'Concurrentieanalyse in uw regio en branche',
                      'Doorlopende technische optimalisaties',
                      'Maandelijkse rapportage en bijsturing',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.9)' }}>
                        <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact?pakket=seo-grow"
                  className="btn-primary kinetic-trigger"
                  style={{ width: '100%' }}
                >
                  <KineticText>Kies SEO Grow</KineticText>
                  <DiagonalArrow size={16} color="#090E17" />
                </Link>
              </div>
            </Reveal>

            {/* CARD 3: SEO DOMINATE */}
            <Reveal variant="scale" delay={160} style={{ display: 'flex', minWidth: 0 }}>
              <div className="sp-surface" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                    SEO Dominate
                  </h2>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.55, marginBottom: '1.4rem' }}>
                    Voor bedrijven die landelijk of regionaal een dominante positie in Google willen opbouwen.
                  </p>

                  <div style={{ marginBottom: '1.35rem', paddingBottom: '1.35rem', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                      <span className="font-serif tabular-nums" style={{ fontSize: '2.5rem', fontWeight: 500, color: '#F5EFE4', lineHeight: 1 }}>
                        €&nbsp;549,-
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'rgba(245, 239, 228, 0.66)' }}>p/m</span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#F5EFE4', marginTop: '0.4rem', fontWeight: 600 }}>
                      SEO setup volledig inbegrepen
                    </div>
                  </div>

                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'rgba(245, 239, 228, 0.86)', marginBottom: '0.85rem' }}>
                    Alles uit SEO Grow, plus:
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {[
                      'Uitgebreide content- en autoriteitsstrategie',
                      'Meerdere nieuwe SEO landingspagina’s per maand',
                      'Diepgaande concurrentie- en zoekintentie-analyse',
                      'Actieve kwalitatieve linkbuilding',
                      'Conversie-optimalisatie van bestaande pagina’s',
                      'Maandelijkse persoonlijke SEO strategiesessie',
                      'Uitgebreide resultaat- en ROI-rapportage',
                    ].map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.84)' }}>
                        <Check size={17} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact?pakket=seo-dominate"
                  className="btn-secondary kinetic-trigger"
                  style={{ width: '100%' }}
                >
                  <KineticText>Kies SEO Dominate</KineticText>
                  <DiagonalArrow size={16} color="#F5EFE4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 2: Warm Ivory Reading Surface — 4 Onderdelen SEO & GEO */}
      <section className="sp-band-ivory">
        <div className="container">
          <div className="sp-section-head">
            <h2>Hoe wij uw bedrijf blijvend hoger in Google en AI-zoekmachines brengen</h2>
            <p>
              Hoger ranken in Google draait om vier concrete onderdelen die samen zorgen voor blijvende aanvragen, zonder doorlopende advertentiekosten per klik.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
              gap: '2.25rem 3rem',
            }}
          >
            {[
              {
                label: 'Techniek',
                title: 'Core Web Vitals & Schone SSR HTML',
                text: 'Google beoordeelt uw website op mobiele laadsnelheid (LCP onder 2,5s), directe reactietijd (INP onder 200ms) en stabiele opmaak (CLS). Wij leveren vooraf gerenderde HTML zonder vertragende plugins.',
              },
              {
                label: 'Zoekintentie',
                title: 'Gerichte Diensten- & Regiopagina’s',
                text: 'Wij schrijven specifieke pagina’s rond de exacte zoekopdrachten waar uw klanten op zoeken, met overzichtelijke tabellen, concrete prijzen en directe offerteknoppen.',
              },
              {
                label: 'Autoriteit',
                title: 'Interne Structuur, Schema & Backlinks',
                text: 'Met valide Schema.org JSON-LD (Service, Organization, BreadcrumbList), logische interne links en sterke externe vermeldingen ziet Google direct waar uw bedrijf in uitblinkt.',
              },
              {
                label: 'AI Search (GEO)',
                title: 'Zichtbaar in Google AI Overviews & ChatGPT',
                text: 'Steeds meer ondernemers en consumenten stellen hun vraag direct aan Google AI Mode, ChatGPT Search of Perplexity. Met heldere antwoorden en feitelijke tabellen wordt uw bedrijf vaker genoemd.',
              },
            ].map((item, idx) => (
              <Reveal key={item.label} variant="up" delay={idx * 65}>
                <div style={{ borderTop: '1px solid rgba(9, 14, 23, 0.16)', paddingTop: '1.35rem' }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#8A6520', marginBottom: '0.45rem' }}>
                    {item.label}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.55rem' }}>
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

      {/* Band 3: Realistische Tijdlijn + Link Bar */}
      <section className="sp-band-dark">
        <div className="container">
          <div className="sp-section-head">
            <h2>Wat kunt u realistisch verwachten? (Maand 1 tot en met 6)</h2>
            <p>
              Goede SEO groeit stap voor stap. Wij beloven geen nummer-1 positie binnen 48 uur; u volgt alle stijgingen transparant mee in uw eigen Google Search Console.
            </p>
          </div>

          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th scope="col">Fase</th>
                  <th scope="col">Werkzaamheden</th>
                  <th scope="col">Meetbaar resultaat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ whiteSpace: 'nowrap' }}>Maand 1</td>
                  <td>Volledige technische audit, zoekwoordenonderzoek, opschonen indexatie/redirects, herschrijven titels en meta descriptions.</td>
                  <td>Schone indexatie in Google, hogere klikratio (CTR) en eerste stijging in vertoningen.</td>
                </tr>
                <tr>
                  <td style={{ whiteSpace: 'nowrap' }}>Maand 2 tot 3</td>
                  <td>Publiceren nieuwe commerciële landingspagina’s, interne linkstructuur versterken, optimaliseren Google Bedrijfsprofiel en Schema.org.</td>
                  <td>Eerste top-10 posities op specifieke branche- en regionale zoektermen; toename gerichte bezoekers.</td>
                </tr>
                <tr>
                  <td style={{ whiteSpace: 'nowrap' }}>Maand 4 tot 6</td>
                  <td>Doorlopende uitbreiding contentclusters, kwalitatieve autoriteitsopbouw (backlinks en vermeldingen) en conversie-optimalisatie.</td>
                  <td>Stabiele topposities op winstgevende kernzoekwoorden en structurele instroom van eigen offerteaanvragen.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* SEO & GEO Kennisbank Cluster Links */}
          <div
            style={{
              marginTop: '3.25rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(245, 239, 228, 0.14)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '1.55rem', color: '#F5EFE4', margin: 0 }}>
                Verdiepende gidsen over SEO en vindbaarheid
              </h2>
              <Link
                to="/kennisbank"
                className="kinetic-trigger"
                style={{ color: '#C5A059', fontSize: '0.92rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <KineticText>Alle kennisbankgidsen</KineticText>
                <DiagonalArrow size={14} color="#C5A059" />
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
                gap: '1.75rem 3rem',
              }}
            >
              {KENNISBANK_ARTICLES.filter((art) => art.category === 'SEO & Vindbaarheid')
                .slice(0, 4)
                .map((art) => (
                  <article
                    key={art.slug}
                    style={{
                      borderTop: '1px solid rgba(245, 239, 228, 0.12)',
                      paddingTop: '1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.7rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.84rem', color: '#C5A059', fontWeight: 600, marginBottom: '0.35rem' }}>
                        {art.readTime}
                      </div>
                      <h3 style={{ fontSize: '1.2rem', color: '#F5EFE4', lineHeight: 1.32, marginBottom: '0.45rem' }}>
                        <Link
                          to={`/kennisbank/${art.slug}`}
                          style={{ color: '#F5EFE4', textDecoration: 'none' }}
                        >
                          {art.title}
                        </Link>
                      </h3>
                      <p style={{ fontSize: '0.93rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.6, margin: 0 }}>
                        {art.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/kennisbank/${art.slug}`}
                      className="kinetic-trigger"
                      style={{ color: '#F5EFE4', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', width: 'fit-content' }}
                    >
                      <KineticText>Lees artikel</KineticText>
                      <DiagonalArrow size={14} color="#C5A059" />
                    </Link>
                  </article>
                ))}
            </div>
          </div>

          {/* Regionale SEO Focussteden */}
          <div
            style={{
              marginTop: '3.25rem',
              paddingTop: '2.25rem',
              borderTop: '1px solid rgba(245, 239, 228, 0.14)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.45rem', color: '#F5EFE4', margin: 0 }}>
                Actief in sterke MKB-regio&apos;s
              </h2>
              <span style={{ fontSize: '0.9rem', color: '#C5A059', fontWeight: 600 }}>
                Sneller op pagina 1 met gerichte regionale pagina&apos;s
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {REGIO_PAGES.map((r) => (
                <Link
                  key={r.slug}
                  to={`/regio/${r.slug}`}
                  className="kinetic-trigger"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.6rem 1.05rem',
                    borderRadius: '6px',
                    backgroundColor: '#16223B',
                    border: '1px solid rgba(197, 160, 89, 0.28)',
                    color: '#F5EFE4',
                    textDecoration: 'none',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                  }}
                >
                  <KineticText>Website laten maken {r.city}</KineticText>
                  <DiagonalArrow size={14} color="#C5A059" />
                </Link>
              ))}
            </div>
          </div>

          {/* Clean Hairline Contextual Link Strip */}
          <div
            style={{
              marginTop: '3rem',
              paddingTop: '2.25rem',
              borderTop: '1px solid rgba(245, 239, 228, 0.14)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <h2 style={{ fontSize: '1.55rem', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                Heeft uw bedrijf eerst een snellere website nodig als basis?
              </h2>
              <p style={{ fontSize: '0.96rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.65, margin: 0 }}>
                Zoekmachineoptimalisatie werkt het krachtigst op een schone, snelle website. Bekijk waarom een{' '}
                <Link
                  to="/kennisbank/maatwerk-website-vs-wordpress"
                  style={{ color: '#F5EFE4', textDecoration: 'underline', textUnderlineOffset: '4px', fontWeight: 600 }}
                >
                  maatwerk React &amp; Next.js website beter presteert in Google dan WordPress
                </Link>{' '}
                of bekijk onze{' '}
                <Link
                  to="/investeringsplannen"
                  style={{ color: '#F5EFE4', textDecoration: 'underline', textUnderlineOffset: '4px', fontWeight: 600 }}
                >
                  website pakketten vanaf € 300,-
                </Link>
                .
              </p>
            </div>
            <Link to="/investeringsplannen" className="btn-secondary kinetic-trigger">
              <KineticText>Bekijk website pakketten</KineticText>
              <DiagonalArrow size={16} color="#F5EFE4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
