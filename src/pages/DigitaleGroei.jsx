import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

export default function DigitaleGroei() {
  const seoPlansSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Zoekmachine Optimalisatie (SEO)',
    'name': 'SEO & Organische Groei Pakketten - Webvastgoed.nl',
    'description': 'Structurele zoekmachine optimalisatie (SEO) voor bedrijven in Nederland en België: technische SEO, contentstrategie, lokale vindbaarheid en AI-zoekzichtbaarheid.',
    'provider': {
      '@type': 'Organization',
      'name': 'Webvastgoed.nl',
      'url': 'https://www.webvastgoed.nl',
    },
    'areaServed': ['NL', 'BE'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'SEO Pakketten',
      'itemListElement': [
        {
          '@type': 'Offer',
          'name': 'SEO Start',
          'description': 'Technische SEO check, zoekwoordenonderzoek, metadata, H1/H2 structuur, interne linkstructuur en Google Search Console inrichting.',
          'price': '149.00',
          'priceCurrency': 'EUR',
          'priceSpecification': {
            '@type': 'UnitPriceSpecification',
            'price': '149.00',
            'priceCurrency': 'EUR',
            'unitCode': 'MON',
          },
        },
        {
          '@type': 'Offer',
          'name': 'SEO Grow',
          'description': 'Doorlopende zoekwoordanalyse, contentoptimalisatie, nieuwe gerichte SEO landingspagina’s, interne linkbuilding en concurrentieanalyse.',
          'price': '299.00',
          'priceCurrency': 'EUR',
          'priceSpecification': {
            '@type': 'UnitPriceSpecification',
            'price': '299.00',
            'priceCurrency': 'EUR',
            'unitCode': 'MON',
          },
        },
        {
          '@type': 'Offer',
          'name': 'SEO Dominate',
          'description': 'Uitgebreide content- en autoriteitsstrategie, meerdere nieuwe landingspagina’s per maand, actieve linkbuilding, CRO en maandelijkse strategiesessie.',
          'price': '549.00',
          'priceCurrency': 'EUR',
          'priceSpecification': {
            '@type': 'UnitPriceSpecification',
            'price': '549.00',
            'priceCurrency': 'EUR',
            'unitCode': 'MON',
          },
        },
      ],
    },
  };

  return (
    <div
      className="bg-luxury-cover"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(9, 14, 23, 0.88) 0%, rgba(17, 26, 46, 0.82) 50%, rgba(9, 14, 23, 0.92) 100%), url('/assets/hero_digitale_groei.jpg?v=2')`,
        color: '#F5EFE4',
        minHeight: '85vh',
        paddingTop: 'clamp(3rem, 6vw, 5rem)',
        paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
      }}
    >
      <SEO
        title="SEO Pakketten & Hoger in Google"
        description="Structurele SEO pakketten (vanaf € 149,- p/m) voor hogere posities in Google en AI zoekmachines. Techniek, landingspagina’s, lokale SEO en autoriteit."
        keywords="SEO pakketten, hoger in google komen, zoekmachine optimalisatie mkb, lokale seo uitbesteden"
        schema={seoPlansSchema}
      />

      <div className="container">
        {/* Centered Page Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-tag" style={{ marginBottom: '1rem' }}>
            <span>Meer Bezoekers uit Google</span>
          </div>

          <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
            SEO &amp; Organische Groei
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#CBD5E1', lineHeight: 1.65 }}>
            Een snelle website is de eerste stap. Met structurele zoekmachine optimalisatie zorgen wij ervoor dat klanten die in Google zoeken naar uw diensten direct bij uw bedrijf uitkomen.
          </p>
        </div>

        {/* 3 SEO Pricing Cards (Donkere Luxe Stijl, Geen Wit) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* CARD 1: SEO START */}
          <div
            style={{
              backgroundColor: 'rgba(22, 34, 59, 0.92)',
              backdropFilter: 'blur(12px)',
              color: '#F5EFE4',
              borderRadius: '10px',
              padding: '2.5rem 2rem',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              borderTop: '3px solid #C5A059',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ marginBottom: '0.85rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059' }}>
                  Basis Vindbaarheid
                </span>
              </div>

              <h2 style={{ fontSize: '2rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
                SEO Start
              </h2>

              <p style={{ fontSize: '0.94rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Voor bedrijven die hun technische en lokale SEO basis goed op orde willen hebben.
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                  <span className="font-serif" style={{ fontSize: '3rem', fontWeight: 700, color: '#C5A059', lineHeight: 1 }}>
                    € 149,-
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>p/m</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', fontWeight: 500 }}>
                  Eenmalige SEO setup: € 299,-
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(148, 163, 184, 0.16)', marginBottom: '1.5rem' }} />

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                {[
                  'Technische SEO check & optimalisatie',
                  'Zoekwoordenonderzoek voor uw branche',
                  'Metadata & paginatitels optimalisatie',
                  'Logische H1/H2 koppenstructuur',
                  'Interne linkstructuur verbeteren',
                  'Google Search Console & Analytics inrichting',
                  'Heldere maandelijkse voortgangsrapportage',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=seo-start"
              className="btn-secondary"
              style={{ width: '100%' }}
            >
              <span>Start met SEO Start</span>
              <ArrowRight size={16} color="#C5A059" />
            </Link>
          </div>

          {/* CARD 2: SEO GROW */}
          <div
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.96)',
              backdropFilter: 'blur(12px)',
              color: '#F5EFE4',
              borderRadius: '10px',
              padding: '2.5rem 2rem',
              border: '2px solid #C5A059',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059' }}>
                  Structurele Groei
                </span>
                <span
                  style={{
                    backgroundColor: '#C5A059',
                    color: '#090E17',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  Meest Gekozen
                </span>
              </div>

              <h2 style={{ fontSize: '2.1rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
                SEO Grow
              </h2>

              <p style={{ fontSize: '0.94rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Voor bedrijven die maandelijks actief willen stijgen op winstgevende zoektermen.
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                  <span className="font-serif" style={{ fontSize: '3rem', fontWeight: 700, color: '#C5A059', lineHeight: 1 }}>
                    € 299,-
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>p/m</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', fontWeight: 500 }}>
                  Eenmalige SEO setup: € 499,-
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(197, 160, 89, 0.3)', marginBottom: '1.25rem' }} />

              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
                Alles uit SEO Start +
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                {[
                  'Maandelijkse zoekwoordanalyse & kansen',
                  'Doorlopende contentoptimalisatie',
                  'Nieuwe gerichte SEO landingspagina’s',
                  'Uitgebreide interne linkbuilding',
                  'Concurrentieanalyse in uw regio/branche',
                  'Doorlopende technische optimalisaties',
                  'Maandelijkse rapportage & bijsturing',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=seo-grow"
              className="btn-primary"
              style={{ width: '100%' }}
            >
              <span>Kies SEO Grow</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* CARD 3: SEO DOMINATE */}
          <div
            style={{
              backgroundColor: 'rgba(22, 34, 59, 0.92)',
              backdropFilter: 'blur(12px)',
              color: '#F5EFE4',
              borderRadius: '10px',
              padding: '2.5rem 2rem',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              borderTop: '3px solid #C5A059',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ marginBottom: '0.85rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C5A059' }}>
                  Maximale Autoriteit
                </span>
              </div>

              <h2 style={{ fontSize: '2rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
                SEO Dominate
              </h2>

              <p style={{ fontSize: '0.94rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Voor bedrijven die landelijk of regionaal een dominante positie in Google willen opbouwen.
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                  <span className="font-serif" style={{ fontSize: '3rem', fontWeight: 700, color: '#C5A059', lineHeight: 1 }}>
                    € 549,-
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>p/m</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#C5A059', marginTop: '0.4rem', fontWeight: 700 }}>
                  SEO setup volledig inbegrepen
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'rgba(148, 163, 184, 0.16)', marginBottom: '1.25rem' }} />

              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
                Alles uit SEO Grow +
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                {[
                  'Uitgebreide content & autoriteitsstrategie',
                  'Meerdere nieuwe SEO landingspagina’s per maand',
                  'Diepgaande concurrentie & zoekintentie analyse',
                  'Actieve kwalitatieve linkbuilding',
                  'Conversie optimalisatie van bestaande pagina’s',
                  'Maandelijkse persoonlijke SEO strategiesessie',
                  'Uitgebreide resultaat & ROI rapportage',
                ].map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0' }}>
                    <Check size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact?pakket=seo-dominate"
              className="btn-secondary"
              style={{ width: '100%' }}
            >
              <span>Kies SEO Dominate</span>
              <ArrowRight size={16} color="#C5A059" />
            </Link>
          </div>
        </div>

        {/* 4 Pijlers van Structurele SEO & AI-Vindbaarheid */}
        <section style={{ marginTop: '4.25rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem auto' }}>
            <div className="badge-tag" style={{ marginBottom: '0.85rem' }}>
              <span>Onze Aanpak</span>
            </div>
            <h2 style={{ color: '#F5EFE4', marginBottom: '0.65rem' }}>
              Hoe wij uw bedrijf blijvend hoger in Google en AI zoekmachines brengen
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.7 }}>
              Hoger ranken in Google is geen trucje, maar het structureel goed inrichten van vier pijlers die samen zorgen voor duurzame aanvragen zonder doorlopende advertentiekosten per klik.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                label: 'Pijler 1 · Techniek',
                title: 'Core Web Vitals & Schone SSR HTML',
                text: 'Google beoordeelt uw website op mobiele laadsnelheid (LCP onder 2,5s), directe reactietijd (INP onder 200ms) en stabiele opmaak (CLS). Wij zorgen voor schone, vooraf gerenderde HTML zonder vertragende plugins.',
              },
              {
                label: 'Pijler 2 · Zoekintentie',
                title: 'Gerichte Diensten- & Regiopagina’s',
                text: 'In plaats van algemene teksten bouwen wij diepgaande pagina’s rondom exacte commerciële zoekopdrachten waar uw ideale klant op zoekt, compleet met duidelijke tabellen, antwoorden en directe offerteknoppen.',
              },
              {
                label: 'Pijler 3 · Autoriteit',
                title: 'Interne Structuur, Schema & Backlinks',
                text: 'Met valide Schema.org JSON-LD (Service, Organization, BreadcrumbList), slimme interne linkstructuren en kwalitatieve externe verwijzingen bewijzen wij aan Google dat uw bedrijf een autoriteit is in uw vakgebied.',
              },
              {
                label: 'Pijler 4 · AI Search (GEO)',
                title: 'Zichtbaar in Google AI Overviews & ChatGPT',
                text: 'Steeds meer ondernemers en consumenten stellen hun vraag direct aan Google AI Mode, ChatGPT Search of Perplexity. Door heldere antwoordblokken, feitelijke tabellen en sterke entiteitssignalen wordt uw merk vaker aanbevolen.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(17, 26, 46, 0.94)',
                  border: '1px solid rgba(197, 160, 89, 0.28)',
                  borderTop: '3px solid #C5A059',
                  borderRadius: '10px',
                  padding: '1.75rem',
                }}
              >
                <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#C5A059', marginBottom: '0.55rem' }}>
                  {item.label}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.93rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Realistische Tijdlijn: Maand 1, 3 en 6 */}
        <section
          style={{
            marginTop: '3.5rem',
            backgroundColor: 'rgba(22, 34, 59, 0.94)',
            border: '1px solid rgba(197, 160, 89, 0.32)',
            borderRadius: '10px',
            padding: 'clamp(1.75rem, 4vw, 2.5rem)',
          }}
        >
          <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
            Wat kunt u realistisch verwachten? (Maand 1 tot en met 6)
          </h2>
          <p style={{ color: '#CBD5E1', fontSize: '0.96rem', lineHeight: 1.68, marginBottom: '1.5rem', maxWidth: '75ch' }}>
            Eerlijke SEO werkt opbouwend. Wij beloven geen magische nummer-1 posities binnen 48 uur, maar werken transparant en meetbaar via uw eigen Google Search Console:
          </p>

          <div style={{ overflowX: 'auto', borderRadius: '8px', border: '1px solid rgba(197, 160, 89, 0.25)', backgroundColor: 'rgba(9, 14, 23, 0.78)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem', minWidth: '540px' }}>
              <thead>
                <tr style={{ backgroundColor: 'rgba(17, 26, 46, 0.96)' }}>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Fase</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Werkzaamheden</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '0.85rem 1rem', color: '#C5A059', borderBottom: '1px solid rgba(197, 160, 89, 0.3)' }}>Meetbaar resultaat</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>
                  <td style={{ padding: '0.9rem 1rem', color: '#F5EFE4', fontWeight: 600, whiteSpace: 'nowrap' }}>Maand 1</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Volledige technische audit, zoekwoordenonderzoek, opschonen indexatie/redirects, herschrijven titels &amp; meta descriptions.</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Schone indexatie in Google, hogere klikratio (CTR) en eerste stijging in vertoningen.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>
                  <td style={{ padding: '0.9rem 1rem', color: '#F5EFE4', fontWeight: 600, whiteSpace: 'nowrap' }}>Maand 2 – 3</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Publiceren nieuwe commerciële landingspagina’s, interne linkstructuur versterken, optimaliseren Google Bedrijfsprofiel &amp; Schema.org.</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Eerste top-10 posities op specifieke branche- en regionale zoektermen; toename gerichte bezoekers.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.9rem 1rem', color: '#F5EFE4', fontWeight: 600, whiteSpace: 'nowrap' }}>Maand 4 – 6</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Doorlopende uitbreiding contentclusters, kwalitatieve autoriteitsopbouw (backlinks &amp; vermeldingen) en conversie-optimalisatie.</td>
                  <td style={{ padding: '0.9rem 1rem', color: '#CBD5E1', lineHeight: 1.55 }}>Stabiele topposities op winstgevende kernzoekwoorden en structurele instroom van eigen offerteaanvragen.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Contextual Link Bar to Website Packages & Kennisbank */}
        <div
          style={{
            marginTop: '3.5rem',
            backgroundColor: 'rgba(22, 34, 59, 0.92)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(197, 160, 89, 0.35)',
            borderRadius: '10px',
            padding: '2rem 2.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <h2 style={{ fontSize: '1.55rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
              Heeft uw bedrijf eerst een snellere website nodig als technisch fundament?
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.65 }}>
              Zoekmachine optimalisatie werkt het krachtigst op een schone, snelle broncode. Bekijk waarom een{' '}
              <Link to="/kennisbank/maatwerk-website-vs-wordpress" style={{ color: '#C5A059', textDecoration: 'underline', fontWeight: 600 }}>
                maatwerk React &amp; Next.js website beter presteert in Google dan WordPress
              </Link>{' '}
              of bekijk onze{' '}
              <Link to="/investeringsplannen" style={{ color: '#C5A059', textDecoration: 'underline', fontWeight: 600 }}>
                website pakketten vanaf € 300,-
              </Link>
              .
            </p>
          </div>
          <Link to="/investeringsplannen" className="btn-secondary">
            <span>Bekijk Website Pakketten</span>
            <ArrowRight size={16} color="#C5A059" />
          </Link>
        </div>
      </div>
    </div>
  );
}
