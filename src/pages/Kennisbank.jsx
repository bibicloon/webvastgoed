import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { WHATSAPP_URL } from '../components/WhatsAppButton';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  handleSpotlightMove,
} from '../components/MotionPrimitives';
import { KENNISBANK_ARTICLES } from '../data/kennisbankArticles';

export { KENNISBANK_ARTICLES };

function formatDutchDate(isoDate) {
  if (!isoDate) return 'december 2026';
  const months = [
    'januari', 'februari', 'maart', 'april', 'mei', 'juni',
    'juli', 'augustus', 'september', 'oktober', 'november', 'december',
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return `${day} ${months[monthIdx] || parts[1]} ${year}`;
}

export default function Kennisbank() {
  const { slug } = useParams();
  const [activeFilter, setActiveFilter] = useState('alles');

  // If a specific article slug is requested, render the full article view
  if (slug) {
    if (slug === 'website-laten-maken-250-euro') {
      return <Navigate to="/kennisbank/website-laten-maken-300-euro" replace />;
    }
    const currentIndex = KENNISBANK_ARTICLES.findIndex((a) => a.slug === slug);
    const article = currentIndex >= 0 ? KENNISBANK_ARTICLES[currentIndex] : null;
    if (!article) {
      return <Navigate to="/kennisbank" replace />;
    }

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDesc,
      image: article.image,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      author: {
        '@type': 'Person',
        name: 'Stefan',
        jobTitle: 'Oprichter & Lead Developer',
        url: 'https://www.webvastgoed.nl/over-ons',
        worksFor: {
          '@type': 'Organization',
          name: 'Webvastgoed.nl',
          url: 'https://www.webvastgoed.nl',
        },
      },
      publisher: {
        '@type': 'Organization',
        name: 'Webvastgoed.nl',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.webvastgoed.nl/favicon-512x512.png',
          width: 512,
          height: 512,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://www.webvastgoed.nl/kennisbank/${article.slug}`,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.article-key-takeaways'],
      },
      inLanguage: 'nl-NL',
    };

    // Rotate 4 related articles deterministically so every Kennisbank guide receives balanced internal links
    const totalArticles = KENNISBANK_ARTICLES.length;
    const otherArticles = [1, 2, 3, 4]
      .map((offset) => KENNISBANK_ARTICLES[(currentIndex + offset) % totalArticles])
      .filter((a) => a && a.slug !== article.slug);

    const localImgSrc = article.image
      ? article.image.replace('https://www.webvastgoed.nl', '')
      : '/assets/marktplaats_1_onpoint_koeriers.jpg';

    return (
      <div
        className="ambient-glow-band"
        style={{
          color: '#F5EFE4',
          minHeight: '85vh',
          paddingTop: 'clamp(2.5rem, 5vw, 4.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
        }}
      >
        <SEO
          title={article.metaTitle}
          description={article.metaDesc}
          keywords={article.keywords}
          schema={articleSchema}
        />

        <div className="container" style={{ maxWidth: '940px' }}>
          {/* Back link */}
          <div style={{ marginBottom: '2rem' }}>
            <Link
              to="/kennisbank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#C5A059',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              <ArrowLeft size={16} />
              <span>Terug naar Kennisbank overzicht</span>
            </Link>
          </div>

          {/* Article Container */}
          <article
            style={{
              backgroundColor: 'rgba(22, 34, 59, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '12px',
              padding: 'clamp(1.75rem, 4vw, 3.25rem)',
              border: '1px solid rgba(197, 160, 89, 0.35)',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.5)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <span
                style={{
                  backgroundColor: 'rgba(9, 14, 23, 0.8)',
                  border: '1px solid rgba(197, 160, 89, 0.45)',
                  color: '#C5A059',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                }}
              >
                {article.category}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                {article.readTime}, bijgewerkt op{' '}
                <time dateTime={article.dateModified}>{formatDutchDate(article.dateModified)}</time>
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.65rem, 1.2rem + 1.8vw, 2.5rem)', color: '#F5EFE4', marginBottom: '1rem', lineHeight: 1.25 }}>
              {article.title}
            </h1>

            {/* Author Byline for E-E-A-T */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.5rem 1rem',
                fontSize: '0.88rem',
                color: '#94A3B8',
                marginBottom: '1.5rem',
              }}
            >
              <span>
                Geschreven door{' '}
                <Link to="/over-ons" style={{ color: '#C5A059', fontWeight: 600, textDecoration: 'underline' }}>
                  Stefan
                </Link>{' '}
                (Oprichter &amp; Lead Developer, Webvastgoed.nl)
              </span>
            </div>

            <p
              className="article-intro"
              style={{
                fontSize: '1.1rem',
                color: '#E2E8F0',
                lineHeight: 1.75,
                marginBottom: '1.85rem',
                paddingBottom: '1.65rem',
                borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                maxWidth: '75ch',
              }}
            >
              {article.intro}
            </p>

            {/* Visual Showcase matching Article JSON-LD Image */}
            <figure
              style={{
                margin: '0 0 2.25rem 0',
                maxWidth: '760px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(197, 160, 89, 0.32)',
                backgroundColor: '#090E17',
              }}
            >
              <img
                src={localImgSrc}
                alt={article.imageAlt || `${article.title} - Maatwerk website voorbeeld Webvastgoed.nl`}
                loading="eager"
                width="1280"
                height="853"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </figure>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem', maxWidth: '75ch' }}>
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 style={{ fontSize: 'clamp(1.25rem, 1rem + 0.9vw, 1.6rem)', color: '#C5A059', marginBottom: '0.85rem', lineHeight: 1.3 }}>
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} style={{ fontSize: '1.02rem', color: '#CBD5E1', lineHeight: 1.75, marginBottom: '0.9rem' }}>
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul
                      className="article-key-takeaways"
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem',
                        marginTop: '0.75rem',
                        padding: '1.25rem 1.4rem',
                        backgroundColor: 'rgba(9, 14, 23, 0.65)',
                        borderRadius: '8px',
                        border: '1px solid rgba(197, 160, 89, 0.22)',
                      }}
                    >
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.96rem', color: '#F1F5F9', lineHeight: 1.55 }}>
                          <CheckCircle2 size={17} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div
                      style={{
                        marginTop: '1.1rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(197, 160, 89, 0.3)',
                        backgroundColor: 'rgba(9, 14, 23, 0.8)',
                        overflow: 'hidden',
                      }}
                    >
                      {sec.table.caption && (
                        <div
                          style={{
                            padding: '0.85rem 1.05rem',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            color: '#CBD5E1',
                            backgroundColor: 'rgba(17, 26, 46, 0.92)',
                            borderBottom: '1px solid rgba(197, 160, 89, 0.24)',
                            lineHeight: 1.45,
                          }}
                        >
                          {sec.table.caption}
                        </div>
                      )}
                      <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '520px' }}>
                          <thead>
                            <tr style={{ backgroundColor: 'rgba(22, 34, 59, 0.95)' }}>
                              {sec.table.headers.map((head, hIdx) => (
                                <th
                                  key={hIdx}
                                  scope="col"
                                  style={{
                                    textAlign: 'left',
                                    padding: '0.85rem 1rem',
                                    color: '#C5A059',
                                    fontWeight: 700,
                                    borderBottom: '1px solid rgba(197, 160, 89, 0.3)',
                                  }}
                                >
                                  {head}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sec.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                style={{
                                  borderBottom: rIdx < sec.table.rows.length - 1 ? '1px solid rgba(148, 163, 184, 0.14)' : 'none',
                                }}
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    style={{
                                      padding: '0.85rem 1rem',
                                      color: cIdx === 0 ? '#F5EFE4' : '#CBD5E1',
                                      fontWeight: cIdx === 0 ? 600 : 400,
                                      lineHeight: 1.5,
                                      verticalAlign: 'top',
                                    }}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              ))}

              {/* Article-Specific Q&A Section (Scannable & AI-Citable) */}
              {article.faqs && article.faqs.length > 0 && (
                <section
                  style={{
                    marginTop: '0.5rem',
                    padding: '1.5rem 1.65rem',
                    backgroundColor: 'rgba(9, 14, 23, 0.72)',
                    border: '1px solid rgba(197, 160, 89, 0.28)',
                    borderRadius: '8px',
                  }}
                >
                  <h2 style={{ fontSize: 'clamp(1.2rem, 1rem + 0.8vw, 1.5rem)', color: '#C5A059', marginBottom: '1.15rem' }}>
                    Veelgestelde vragen over dit onderwerp
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                    {article.faqs.map((item, fIdx) => (
                      <div
                        key={fIdx}
                        style={{
                          paddingBottom: fIdx < article.faqs.length - 1 ? '1.1rem' : 0,
                          borderBottom: fIdx < article.faqs.length - 1 ? '1px solid rgba(148, 163, 184, 0.16)' : 'none',
                        }}
                      >
                        <h3 style={{ fontSize: '1.05rem', color: '#F5EFE4', marginBottom: '0.4rem', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
                          {item.q}
                        </h3>
                        <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.68 }}>
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Contextual Pillar Links (SEO Internal Linking) */}
            {article.relatedLinks && article.relatedLinks.length > 0 && (
              <div
                style={{
                  marginTop: '2.5rem',
                  padding: '1.35rem 1.5rem',
                  backgroundColor: 'rgba(9, 14, 23, 0.7)',
                  border: '1px solid rgba(197, 160, 89, 0.28)',
                  borderRadius: '8px',
                  maxWidth: '75ch',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.65rem' }}>
                  Relevante vervolgstappen
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {article.relatedLinks.map((lnk, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        to={lnk.to}
                        style={{
                          color: '#F5EFE4',
                          fontSize: '0.95rem',
                          fontWeight: 500,
                          textDecoration: 'underline',
                          textDecorationColor: '#C5A059',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                        }}
                      >
                        <ArrowRight size={15} color="#C5A059" style={{ flexShrink: 0 }} />
                        <span>{lnk.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Bottom CTA Box */}
            <div
              style={{
                marginTop: '2.5rem',
                paddingTop: '2.25rem',
                borderTop: '1px solid rgba(197, 160, 89, 0.28)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '540px' }}>
                <h3 style={{ fontSize: '1.45rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
                  {article.ctaTitle}
                </h3>
                <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                  {article.ctaText}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>WhatsApp Ons</span>
                </a>
                <Link to={article.ctaPackage ? `/contact?pakket=${article.ctaPackage}` : '/contact'} className="btn-primary">
                  <span>Vrijblijvend Aanvragen</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          <div style={{ marginTop: '3.5rem' }}>
            <h2 style={{ fontSize: '1.55rem', color: '#F5EFE4', marginBottom: '1.5rem', textAlign: 'center' }}>
              Meer artikelen uit onze Kennisbank
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {otherArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/kennisbank/${rel.slug}`}
                  className="portfolio-card"
                  style={{
                    backgroundColor: 'rgba(22, 34, 59, 0.92)',
                    border: '1px solid rgba(197, 160, 89, 0.28)',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#C5A059', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                      {rel.category}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', color: '#F5EFE4', marginBottom: '0.6rem', lineHeight: 1.35 }}>
                      {rel.title}
                    </h3>
                  </div>
                  <span style={{ color: '#C5A059', fontSize: '0.86rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.75rem' }}>
                    <span>Artikel bekijken</span>
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Overview page (/kennisbank)
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Kennisbank & Advies over Maatwerk Websites | Webvastgoed.nl',
    description: 'Praktische artikelen en gidsen voor ondernemers over maatwerk websites, kosten, het verschil met WordPress en branchegerichte weboplossingen.',
    url: 'https://www.webvastgoed.nl/kennisbank',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: KENNISBANK_ARTICLES.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: art.title,
        url: `https://www.webvastgoed.nl/kennisbank/${art.slug}`,
      })),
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
        title="Kennisbank Websites, Kosten & SEO"
        description="Praktische gidsen over een website laten maken of vernieuwen, React vs. WordPress, tarieven vanaf € 300,- en online vindbaarheid per branche."
        keywords="kennisbank webdesign, website laten maken advies, wat kost een website, maatwerk website voordelen, webvastgoed kennisbank"
        schema={collectionSchema}
      />

      {/* Architectural Library Hero Header */}
      <section
        className="luxury-hero-band"
        style={{
          paddingTop: 'clamp(3.5rem, 6.5vw, 5.5rem)',
          paddingBottom: 'clamp(2.5rem, 4.5vw, 3.75rem)',
        }}
      >
        <div
          className="luxury-hero-bg"
          data-parallax="0.18"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_kennisbank.jpg')`,
            backgroundPosition: 'center center',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.64) 0%, rgba(9, 14, 23, 0.58) 55%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Advies over maatwerk websites, kosten &amp; online groei
            </h1>
            <p style={{ fontSize: '1.08rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Praktische gidsen en rekenvoorbeelden voor ondernemers die een snelle, veilige website of webshop willen laten bouwen die ook echt klanten oplevert.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.25rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter kennisbank op categorie"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.65rem',
            marginBottom: '2.75rem',
          }}
        >
          {[
            { id: 'alles', label: `Alle Gidsen (${KENNISBANK_ARTICLES.length})` },
            { id: 'vernieuwen', label: 'Website Vernieuwen' },
            { id: 'branches', label: 'Per Branche' },
            { id: 'tarieven', label: 'Tarieven & Techniek' },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  padding: '0.55rem 1.1rem',
                  borderRadius: '6px',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  border: isActive ? '1px solid #C5A059' : '1px solid rgba(197, 160, 89, 0.28)',
                  backgroundColor: isActive ? '#C5A059' : 'rgba(22, 34, 59, 0.9)',
                  color: isActive ? '#090E17' : '#E2E8F0',
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '2rem',
          }}
        >
          {KENNISBANK_ARTICLES.filter((art) => {
            if (activeFilter === 'alles') return true;
            if (activeFilter === 'vernieuwen') return art.category.includes('Overstappen');
            if (activeFilter === 'branches') return art.category.startsWith('Branche:');
            if (activeFilter === 'tarieven') return !art.category.includes('Overstappen') && !art.category.startsWith('Branche:');
            return true;
          }).map((article, idx) => (
            <Reveal key={article.slug} variant="up" delay={(idx % 3) * 60}>
            <Link
              to={`/kennisbank/${article.slug}`}
              className="portfolio-card spotlight-card"
              onMouseMove={handleSpotlightMove}
              style={{
                backgroundColor: 'rgba(22, 34, 59, 0.92)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(197, 160, 89, 0.3)',
                borderRadius: '12px',
                padding: 'clamp(1.6rem, 3vw, 2.2rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                textDecoration: 'none',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '0.9rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                    minHeight: '38px',
                  }}
                >
                  <span style={{ fontSize: '0.73rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {article.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#94A3B8', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {article.readTime}
                  </span>
                </div>

                <h2 style={{ fontSize: '1.45rem', color: '#F5EFE4', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                  {article.title}
                </h2>

                <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  {article.excerpt}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                }}
              >
                <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
                  Bijgewerkt {formatDutchDate(article.dateModified)}
                </span>
                <span
                  style={{
                    color: '#C5A059',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <span>Artikel lezen</span>
                  <ArrowRight size={15} className="card-arrow" />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            marginTop: '4rem',
            backgroundColor: 'rgba(22, 34, 59, 0.92)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(197, 160, 89, 0.4)',
            borderRadius: '10px',
            padding: '2.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <h2 style={{ fontSize: '1.8rem', color: '#F5EFE4', marginBottom: '0.5rem' }}>
              Direct sparren over uw eigen website of webshop?
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.65 }}>
              Wij denken vrijblijvend met u mee en laten u graag zien wat er voor uw bedrijf mogelijk is.
            </p>
          </div>
          <Link to="/contact" className="btn-primary kinetic-trigger">
            <KineticText>Vrijblijvend Bespreken</KineticText>
            <DiagonalArrow size={16} color="#090E17" />
          </Link>
        </div>
      </div>
    </div>
  );
}
