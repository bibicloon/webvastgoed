import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import { WHATSAPP_URL } from '../components/WhatsAppButton';
import { Reveal, KineticText, DiagonalArrow } from '../components/MotionPrimitives';
import { REGIO_PAGES } from '../data/regioPages';

export default function RegioPage() {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(0);

  const regio = REGIO_PAGES.find((r) => r.slug === slug);
  if (!regio) {
    return <Navigate to="/digitale-groei" replace />;
  }

  const nearbyPages = regio.nearbySlugs
    .map((ns) => REGIO_PAGES.find((r) => r.slug === ns))
    .filter(Boolean);

  const canonicalUrl = `https://www.webvastgoed.nl/regio/${regio.slug}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `Webvastgoed.nl (${regio.regionLabel})`,
    serviceType: `Website laten maken in ${regio.city}`,
    description: regio.metaDesc,
    url: canonicalUrl,
    image: `https://www.webvastgoed.nl${regio.heroImage}`,
    telephone: '+31630037257',
    email: 'info@webvastgoed.nl',
    priceRange: '€300 - €2500',
    areaServed: [regio.city, ...regio.surrounding].map((place) => ({
      '@type': 'City',
      name: place,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: regio.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="sp-page">
      <SEO
        title={regio.metaTitle}
        description={regio.metaDesc}
        keywords={regio.keywords}
        schema={[serviceSchema, faqSchema]}
      />

      <SubpageHeader title={regio.h1} lead={regio.lead} image={regio.heroImage} imagePosition="center 40%">
        <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
          <Link to="/contact?pakket=bedrijfswebsite" className="btn-primary kinetic-trigger">
            <KineticText>Vrijblijvend voorstel aanvragen</KineticText>
            <DiagonalArrow size={16} color="#090E17" />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary kinetic-trigger"
          >
            <KineticText>Direct WhatsApp contact</KineticText>
          </a>
        </div>
      </SubpageHeader>

      {/* Band 1 (Dark): Lokale hoogtepunten & omliggende plaatsen */}
      <section className="sp-band-dark">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <Link
              to="/digitale-groei"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#C5A059',
                fontSize: '0.9rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={16} />
              <span>Terug naar SEO &amp; Organische Groei</span>
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            {regio.localHighlights.map((item, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div className="sp-surface sp-surface--featured" style={{ padding: '1.75rem', height: '100%' }}>
                  <div style={{ fontSize: '0.82rem', color: '#C5A059', fontWeight: 600, marginBottom: '0.35rem' }}>
                    {item.label}
                  </div>
                  <h2 style={{ fontSize: '1.35rem', color: '#F5EFE4', marginBottom: '0.65rem' }}>
                    {item.value}
                  </h2>
                  <p style={{ fontSize: '0.93rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.65, margin: 0 }}>
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderRadius: '10px',
              backgroundColor: 'rgba(22, 34, 59, 0.45)',
              border: '1px solid rgba(197, 160, 89, 0.2)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.75rem 1rem',
            }}
          >
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#C5A059' }}>
              Ook actief voor ondernemers in:
            </span>
            {regio.surrounding.map((town) => (
              <span
                key={town}
                style={{
                  fontSize: '0.86rem',
                  color: '#E2E8F0',
                  backgroundColor: '#090E17',
                  border: '1px solid rgba(245, 239, 228, 0.14)',
                  borderRadius: '6px',
                  padding: '0.35rem 0.75rem',
                }}
              >
                {town}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2 (Warm Ivory): Inhoudelijke regio-secties & vergelijkingstabel */}
      <section className="sp-band-ivory">
        <div className="container" style={{ maxWidth: '920px' }}>
          {regio.sections.map((sec, idx) => (
            <div key={idx} style={{ marginBottom: idx === regio.sections.length - 1 ? 0 : '3.25rem' }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', marginBottom: '1.15rem', lineHeight: 1.2 }}>
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  style={{
                    fontSize: '1.03rem',
                    lineHeight: 1.75,
                    color: '#2A3548',
                    marginBottom: '1rem',
                  }}
                >
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.25rem' }}>
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        fontSize: '0.98rem',
                        color: '#090E17',
                        lineHeight: 1.6,
                      }}
                    >
                      <Check size={18} color="#8A6520" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div
                  className="sp-table-wrap"
                  style={{
                    marginTop: '1.65rem',
                    backgroundColor: '#090E17',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    border: '1px solid rgba(9, 14, 23, 0.14)',
                  }}
                >
                  <table className="sp-table">
                    <caption style={{ captionSide: 'top', textAlign: 'left', fontSize: '0.88rem', color: '#C5A059', marginBottom: '0.75rem', fontWeight: 600 }}>
                      {sec.table.caption}
                    </caption>
                    <thead>
                      <tr>
                        {sec.table.headers.map((h, hIdx) => (
                          <th key={hIdx}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Band 3 (Navy): Veelgestelde vragen voor deze regio */}
      <section className="sp-band-navy">
        <div className="container" style={{ maxWidth: '920px' }}>
          <div className="sp-section-head">
            <h2>Veelgestelde vragen voor regio {regio.city}</h2>
            <p>Praktische antwoorden over bouw, levertijd, kosten en Google vindbaarheid.</p>
          </div>

          <div className="sp-faq-list">
            {regio.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="sp-faq-item">
                  <button
                    type="button"
                    className="sp-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="sp-faq-plus" aria-hidden="true" />
                  </button>
                  <div className={`sp-faq-panel ${isOpen ? 'is-open' : ''}`}>
                    <div className="sp-faq-panel-inner">
                      <p className="sp-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4 (Dark): Direct aanvragen + gerelateerde gidsen & omliggende regio's */}
      <section className="sp-band-dark">
        <div className="container">
          <div
            className="sp-surface sp-surface--featured"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              marginBottom: '3.25rem',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <h2 style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.1rem)', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                Nieuwe website voor uw bedrijf in {regio.city}?
              </h2>
              <p style={{ fontSize: '0.98rem', color: 'rgba(245, 239, 228, 0.8)', lineHeight: 1.65, margin: 0 }}>
                Stuur ons uw huidige site of een korte omschrijving van uw bedrijf in {regio.regionLabel}. U ontvangt vandaag nog een eerlijk voorstel met vaste eenmalige prijs vooraf.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/contact?pakket=actie" className="btn-primary kinetic-trigger">
                <KineticText>Start voor € 300,-</KineticText>
                <DiagonalArrow size={16} color="#090E17" />
              </Link>
              <Link to="/investeringsplannen" className="btn-secondary kinetic-trigger">
                <KineticText>Bekijk alle tarieven</KineticText>
              </Link>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '2.25rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#C5A059', marginBottom: '1rem' }}>
                Handige kennisbank gidsen
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {regio.relatedKennisbank.map((kb) => (
                  <li key={kb.slug}>
                    <Link
                      to={`/kennisbank/${kb.slug}`}
                      style={{ color: '#F5EFE4', textDecoration: 'underline', textUnderlineOffset: '4px', fontSize: '0.95rem', lineHeight: 1.5 }}
                    >
                      {kb.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#C5A059', marginBottom: '1rem' }}>
                Ook actief in omliggende regio&apos;s
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {nearbyPages.map((np) => (
                  <Link
                    key={np.slug}
                    to={`/regio/${np.slug}`}
                    className="kinetic-trigger"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.55rem 1rem',
                      borderRadius: '6px',
                      backgroundColor: '#16223B',
                      border: '1px solid rgba(197, 160, 89, 0.28)',
                      color: '#F5EFE4',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                    }}
                  >
                    <KineticText>Website laten maken {np.city}</KineticText>
                    <DiagonalArrow size={14} color="#C5A059" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
