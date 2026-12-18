import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import { WHATSAPP_URL } from '../components/WhatsAppButton';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
} from '../components/MotionPrimitives';
import { KENNISBANK_ARTICLES } from '../data/kennisbankArticles';
import WordPressCostComparator from '../components/WordPressCostComparator';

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

const FILTER_TABS = [
  { id: 'alles', label: `Alle gidsen (${KENNISBANK_ARTICLES.length})` },
  { id: 'seo', label: 'SEO en vindbaarheid' },
  { id: 'vernieuwen', label: 'Website vernieuwen' },
  { id: 'branches', label: 'Per branche' },
  { id: 'tarieven', label: 'Tarieven en techniek' },
];

export default function Kennisbank() {
  const { slug } = useParams();
  const [activeFilter, setActiveFilter] = useState('alles');

  const currentIndex = slug ? KENNISBANK_ARTICLES.findIndex((a) => a.slug === slug) : -1;
  const article = currentIndex >= 0 ? KENNISBANK_ARTICLES[currentIndex] : null;

  const tocItems = useMemo(() => {
    if (!article) return [];
    const items = article.sections.map((sec, idx) => ({
      id: `sectie-${idx}`,
      label: sec.heading,
    }));
    if (article.faqs && article.faqs.length > 0) {
      items.push({ id: 'sectie-faq', label: 'Veelgestelde vragen' });
    }
    return items;
  }, [article]);

  const [activeSectionId, setActiveSectionId] = useState('sectie-0');

  useEffect(() => {
    if (!article) return undefined;
    setActiveSectionId('sectie-0');

    const sectionEls = Array.from(document.querySelectorAll('[data-kb-section]'));
    if (sectionEls.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [article]);

  // Gliding filter underline refs for overview page
  const filterBarRef = useRef(null);
  const tabButtonRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    if (slug) return undefined;

    const updateIndicator = () => {
      const activeBtn = tabButtonRefs.current[activeFilter];
      if (!activeBtn) return;
      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeFilter, slug]);

  // Article detail view (/kennisbank/:slug)
  if (slug) {
    if (slug === 'website-laten-maken-250-euro') {
      return <Navigate to="/kennisbank/website-laten-maken-300-euro" replace />;
    }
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
      <div className="sp-page">
        <SEO
          title={article.metaTitle}
          description={article.metaDesc}
          keywords={article.keywords}
          schema={articleSchema}
        />

        {/* Slim Breadcrumb Strip */}
        <div
          style={{
            backgroundColor: '#090E17',
            borderBottom: '1px solid rgba(245, 239, 228, 0.12)',
            padding: '1.15rem 0',
          }}
        >
          <div className="container">
            <Link
              to="/kennisbank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#F5EFE4',
                fontSize: '0.92rem',
                fontWeight: 600,
              }}
            >
              <ArrowLeft size={16} color="#C5A059" />
              <span>Terug naar Kennisbank overzicht</span>
            </Link>
          </div>
        </div>

        {/* Warm Ivory Editorial Reading Surface */}
        <section className="sp-band-ivory">
          <div className="container">
            <article>
              <div className="kb-article-layout">
                {/* Main Reading Column (max 68ch) */}
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.5rem 1.15rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#8A6520' }}>
                      {article.category}
                    </span>
                    <span style={{ fontSize: '0.88rem', color: '#2A3548' }}>
                      {article.readTime}, bijgewerkt op{' '}
                      <time dateTime={article.dateModified}>{formatDutchDate(article.dateModified)}</time>
                    </span>
                  </div>

                  <h1
                    style={{
                      fontSize: 'clamp(1.85rem, 1.25rem + 2vw, 2.8rem)',
                      color: '#090E17',
                      marginBottom: '1rem',
                      lineHeight: 1.14,
                      letterSpacing: '-0.024em',
                    }}
                  >
                    {article.title}
                  </h1>

                  {/* Author Byline for E-E-A-T */}
                  <div
                    style={{
                      fontSize: '0.9rem',
                      color: '#2A3548',
                      marginBottom: '1.65rem',
                    }}
                  >
                    Geschreven door{' '}
                    <Link to="/over-ons" className="sp-ivory-link">
                      Stefan
                    </Link>{' '}
                    (Oprichter &amp; Lead Developer, Webvastgoed.nl)
                  </div>

                  {article.directAnswer && (
                    <div
                      className="article-direct-answer"
                      style={{
                        padding: '1.2rem 1.4rem',
                        marginBottom: '1.6rem',
                        borderRadius: '0 8px 8px 0',
                        borderLeft: '3px solid #8A6520',
                        backgroundColor: 'rgba(138, 101, 32, 0.08)',
                      }}
                    >
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#8A6520', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Kort antwoord
                      </div>
                      <p style={{ fontSize: '1.02rem', color: '#090E17', lineHeight: 1.65, margin: 0, fontWeight: 500 }}>
                        {article.directAnswer}
                      </p>
                    </div>
                  )}

                  <p
                    className="article-intro"
                    style={{
                      fontSize: '1.12rem',
                      color: '#1E293B',
                      lineHeight: 1.72,
                      marginBottom: '2rem',
                      paddingBottom: '1.75rem',
                      borderBottom: '1px solid rgba(9, 14, 23, 0.14)',
                    }}
                  >
                    {article.intro}
                  </p>

                  {/* Visual Showcase matching Article JSON-LD Image */}
                  <figure
                    style={{
                      margin: '0 0 2.5rem 0',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '1px solid rgba(9, 14, 23, 0.14)',
                      backgroundColor: '#0D1526',
                    }}
                  >
                    <img
                      src={localImgSrc}
                      alt={article.imageAlt || `${article.title} maatwerk website voorbeeld Webvastgoed.nl`}
                      loading="eager"
                      width="1280"
                      height="853"
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  </figure>

                  {/* Article Body Sections */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    {article.sections.map((sec, idx) => (
                      <section
                        key={sec.heading}
                        id={`sectie-${idx}`}
                        data-kb-section
                        style={{ scrollMarginTop: '6rem' }}
                      >
                        <h2
                          style={{
                            fontSize: 'clamp(1.3rem, 1.05rem + 0.85vw, 1.68rem)',
                            color: '#090E17',
                            marginBottom: '0.85rem',
                            lineHeight: 1.28,
                          }}
                        >
                          {sec.heading}
                        </h2>
                        {sec.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            style={{
                              fontSize: '1.03rem',
                              color: '#2A3548',
                              lineHeight: 1.76,
                              marginBottom: '0.95rem',
                            }}
                          >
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
                              gap: '0.7rem',
                              marginTop: '1rem',
                              padding: '1.25rem 1.4rem',
                              backgroundColor: 'rgba(9, 14, 23, 0.04)',
                              borderLeft: '2px solid #8A6520',
                              borderRadius: '0 8px 8px 0',
                            }}
                          >
                            {sec.bullets.map((b, bIdx) => (
                              <li
                                key={bIdx}
                                style={{
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  gap: '0.7rem',
                                  fontSize: '0.98rem',
                                  color: '#090E17',
                                  lineHeight: 1.58,
                                }}
                              >
                                <Check size={17} color="#8A6520" style={{ flexShrink: 0, marginTop: '4px' }} />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {sec.table && (
                          <div style={{ marginTop: '1.35rem' }}>
                            {sec.table.caption && (
                              <div
                                style={{
                                  fontSize: '0.86rem',
                                  fontWeight: 600,
                                  color: '#2A3548',
                                  marginBottom: '0.65rem',
                                  lineHeight: 1.45,
                                }}
                              >
                                {sec.table.caption}
                              </div>
                            )}
                            <div style={{ width: '100%', overflowX: 'auto' }}>
                              <table
                                style={{
                                  width: '100%',
                                  borderCollapse: 'collapse',
                                  fontSize: '0.92rem',
                                  minWidth: '500px',
                                }}
                              >
                                <thead>
                                  <tr>
                                    {sec.table.headers.map((head, hIdx) => (
                                      <th
                                        key={hIdx}
                                        scope="col"
                                        style={{
                                          textAlign: 'left',
                                          padding: '0.85rem 0.9rem',
                                          color: '#090E17',
                                          fontWeight: 700,
                                          borderBottom: '1px solid rgba(9, 14, 23, 0.25)',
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
                                        borderBottom: '1px solid rgba(9, 14, 23, 0.12)',
                                      }}
                                    >
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          style={{
                                            padding: '0.85rem 0.9rem',
                                            color: cIdx === 0 ? '#090E17' : '#2A3548',
                                            fontWeight: cIdx === 0 ? 600 : 400,
                                            lineHeight: 1.52,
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

                    {/* Interactive 3-Year WordPress vs Maatwerk Cost Comparator */}
                    {['wordpress-website-vervangen-door-maatwerk', 'maatwerk-website-vs-wordpress', 'wordpress-website-traag-op-mobiel-oplossen'].includes(article.slug) && (
                      <WordPressCostComparator />
                    )}

                    {/* Article-Specific Q&A Section (Scannable & AI-Citable) */}
                    {article.faqs && article.faqs.length > 0 && (
                      <section
                        id="sectie-faq"
                        data-kb-section
                        style={{
                          scrollMarginTop: '6rem',
                          paddingTop: '1.75rem',
                          borderTop: '1px solid rgba(9, 14, 23, 0.16)',
                        }}
                      >
                        <h2
                          style={{
                            fontSize: 'clamp(1.25rem, 1.05rem + 0.75vw, 1.55rem)',
                            color: '#090E17',
                            marginBottom: '1.25rem',
                          }}
                        >
                          Veelgestelde vragen over dit onderwerp
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {article.faqs.map((item, fIdx) => (
                            <div
                              key={item.q}
                              style={{
                                paddingBottom: fIdx < article.faqs.length - 1 ? '1.15rem' : 0,
                                borderBottom: fIdx < article.faqs.length - 1 ? '1px solid rgba(9, 14, 23, 0.12)' : 'none',
                              }}
                            >
                              <h3
                                style={{
                                  fontSize: '1.06rem',
                                  color: '#090E17',
                                  marginBottom: '0.4rem',
                                  fontFamily: 'var(--font-sans)',
                                  fontWeight: 600,
                                }}
                              >
                                {item.q}
                              </h3>
                              <p style={{ fontSize: '0.97rem', color: '#2A3548', lineHeight: 1.68, margin: 0 }}>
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
                        paddingTop: '1.5rem',
                        borderTop: '1px solid rgba(9, 14, 23, 0.14)',
                      }}
                    >
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#090E17', marginBottom: '0.7rem' }}>
                        Relevante vervolgstappen
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', margin: 0, padding: 0 }}>
                        {article.relatedLinks.map((lnk) => (
                          <li key={lnk.to}>
                            <Link
                              to={lnk.to}
                              className="sp-ivory-link kinetic-trigger"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontSize: '0.96rem',
                              }}
                            >
                              <KineticText>{lnk.label}</KineticText>
                              <DiagonalArrow size={14} color="#8A6520" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Article Bottom CTA Bar on Ivory */}
                  <div
                    style={{
                      marginTop: '2.75rem',
                      paddingTop: '2.25rem',
                      borderTop: '1px solid rgba(9, 14, 23, 0.18)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1.5rem',
                    }}
                  >
                    <div style={{ maxWidth: '500px' }}>
                      <h3 style={{ fontSize: '1.45rem', color: '#090E17', marginBottom: '0.45rem' }}>
                        {article.ctaTitle}
                      </h3>
                      <p style={{ fontSize: '0.96rem', color: '#2A3548', lineHeight: 1.6, margin: 0 }}>
                        {article.ctaText}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0.85rem 1.45rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(9, 14, 23, 0.34)',
                          color: '#090E17',
                          fontWeight: 600,
                          fontSize: '0.94rem',
                          textDecoration: 'none',
                        }}
                      >
                        WhatsApp ons
                      </a>
                      <Link
                        to={article.ctaPackage ? `/contact?pakket=${article.ctaPackage}` : '/contact'}
                        className="btn-primary kinetic-trigger"
                      >
                        <KineticText>Vrijblijvend aanvragen</KineticText>
                        <DiagonalArrow size={16} color="#090E17" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Sticky Desktop Table of Contents */}
                {tocItems.length > 0 && (
                  <aside className="kb-toc" aria-label="Inhoudsopgave">
                    <div className="kb-toc-title">In dit artikel</div>
                    <ul className="kb-toc-list">
                      {tocItems.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`kb-toc-link ${activeSectionId === item.id ? 'is-current' : ''}`}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </aside>
                )}
              </div>
            </article>
          </div>
        </section>

        {/* Related Articles on Dark Band */}
        <section className="sp-band-dark">
          <div className="container">
            <div className="sp-section-head">
              <h2>Meer artikelen uit onze Kennisbank</h2>
              <p>Verder lezen over tarieven, branches en techniek voor ondernemers.</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
                gap: '2.25rem 3rem',
              }}
            >
              {otherArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/kennisbank/${rel.slug}`}
                  className="kinetic-trigger"
                  style={{
                    borderTop: '1px solid rgba(245, 239, 228, 0.14)',
                    paddingTop: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                    textDecoration: 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.84rem', color: '#C5A059', fontWeight: 600, marginBottom: '0.45rem' }}>
                      {rel.category}
                    </div>
                    <h3 style={{ fontSize: '1.22rem', color: '#F5EFE4', lineHeight: 1.32, margin: 0 }}>
                      {rel.title}
                    </h3>
                  </div>
                  <span style={{ color: '#F5EFE4', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <KineticText>Artikel bekijken</KineticText>
                    <DiagonalArrow size={14} color="#C5A059" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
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

  const filteredArticles = KENNISBANK_ARTICLES.filter((art) => {
    if (activeFilter === 'alles') return true;
    if (activeFilter === 'seo') return art.category === 'SEO & Vindbaarheid';
    if (activeFilter === 'vernieuwen') return art.category.includes('Overstappen');
    if (activeFilter === 'branches') return art.category.startsWith('Branche:');
    if (activeFilter === 'tarieven') return !art.category.includes('Overstappen') && !art.category.startsWith('Branche:') && art.category !== 'SEO & Vindbaarheid';
    return true;
  });

  const leadArticle = filteredArticles[0] || null;
  const remainingArticles = filteredArticles.slice(1);
  const leadImgSrc = leadArticle?.image
    ? leadArticle.image.replace('https://www.webvastgoed.nl', '')
    : '/assets/marktplaats_1_onpoint_koeriers.jpg';

  return (
    <div className="sp-page">
      <SEO
        title="Kennisbank Websites, Kosten & SEO"
        description="Praktische gidsen over een website laten maken of vernieuwen, React vs. WordPress, tarieven vanaf € 300,- en online vindbaarheid per branche."
        keywords="kennisbank webdesign, website laten maken advies, wat kost een website, maatwerk website voordelen, webvastgoed kennisbank"
        schema={collectionSchema}
      />

      <SubpageHeader
        title="Kennisbank en advies"
        lead="Praktische gidsen en rekenvoorbeelden voor ondernemers die een snelle, veilige website of webshop willen laten bouwen."
        image="/assets/hero_kennisbank.jpg"
        imagePosition="65% center"
      />

      <section className="sp-band-dark">
        <div className="container">
          {/* Gliding Category Filter Bar */}
          <div
            ref={filterBarRef}
            className="sp-filter-bar"
            role="group"
            aria-label="Filter kennisbank op categorie"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className="sp-filter-btn"
                >
                  {tab.label}
                </button>
              );
            })}
            <span
              className="sp-filter-indicator"
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${indicator.width})`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </div>

          <div key={activeFilter} className="sp-config-fade">
            {/* Featured Lead Guide */}
            {leadArticle && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                  gap: 'clamp(1.75rem, 4vw, 3.25rem)',
                  alignItems: 'center',
                  paddingBottom: '3rem',
                  marginBottom: '2.75rem',
                  borderBottom: '1px solid rgba(245, 239, 228, 0.14)',
                }}
              >
                <Link
                  to={`/kennisbank/${leadArticle.slug}`}
                  style={{
                    display: 'block',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(245, 239, 228, 0.16)',
                    backgroundColor: '#0D1526',
                  }}
                >
                  <img
                    src={leadImgSrc}
                    alt={leadArticle.imageAlt || leadArticle.title}
                    loading="eager"
                    width="1280"
                    height="853"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </Link>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 1.15rem', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#C5A059' }}>
                      {leadArticle.category}
                    </span>
                    <span style={{ fontSize: '0.86rem', color: 'rgba(245, 239, 228, 0.68)' }}>
                      {leadArticle.readTime}, bijgewerkt {formatDutchDate(leadArticle.dateModified)}
                    </span>
                  </div>

                  <h2 style={{ fontSize: 'clamp(1.55rem, 1.2rem + 1.1vw, 2.1rem)', color: '#F5EFE4', lineHeight: 1.22, marginBottom: '0.85rem' }}>
                    <Link
                      to={`/kennisbank/${leadArticle.slug}`}
                      style={{ color: '#F5EFE4', textDecoration: 'none' }}
                    >
                      {leadArticle.title}
                    </Link>
                  </h2>

                  <p style={{ fontSize: '1rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.68, marginBottom: '1.35rem', maxWidth: '58ch' }}>
                    {leadArticle.excerpt}
                  </p>

                  <Link
                    to={`/kennisbank/${leadArticle.slug}`}
                    className="arch-link kinetic-trigger"
                    style={{
                      color: '#F5EFE4',
                      fontWeight: 600,
                      fontSize: '0.96rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <KineticText>Artikel lezen</KineticText>
                    <DiagonalArrow size={15} color="#C5A059" />
                  </Link>
                </div>
              </div>
            )}

            {/* Remaining Filtered Articles (2-Column Editorial Hairline List) */}
            {remainingArticles.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
                  gap: '2.25rem 3rem',
                }}
              >
                {remainingArticles.map((art, idx) => (
                  <Reveal key={art.slug} variant="up" delay={(idx % 2) * 55}>
                    <article
                      style={{
                        borderBottom: '1px solid rgba(245, 239, 228, 0.12)',
                        paddingBottom: '1.85rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '100%',
                        gap: '1rem',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                            marginBottom: '0.55rem',
                          }}
                        >
                          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#C5A059' }}>
                            {art.category}
                          </span>
                          <span style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.64)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                            {art.readTime}
                          </span>
                        </div>

                        <h2 style={{ fontSize: '1.38rem', color: '#F5EFE4', marginBottom: '0.6rem', lineHeight: 1.28 }}>
                          <Link
                            to={`/kennisbank/${art.slug}`}
                            style={{ color: '#F5EFE4', textDecoration: 'none' }}
                          >
                            {art.title}
                          </Link>
                        </h2>

                        <p style={{ fontSize: '0.95rem', color: 'rgba(245, 239, 228, 0.76)', lineHeight: 1.65, margin: 0 }}>
                          {art.excerpt}
                        </p>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                          paddingTop: '0.5rem',
                        }}
                      >
                        <span style={{ fontSize: '0.84rem', color: 'rgba(245, 239, 228, 0.62)' }}>
                          Bijgewerkt {formatDutchDate(art.dateModified)}
                        </span>
                        <Link
                          to={`/kennisbank/${art.slug}`}
                          className="kinetic-trigger"
                          style={{
                            color: '#F5EFE4',
                            fontWeight: 600,
                            fontSize: '0.92rem',
                            whiteSpace: 'nowrap',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                          }}
                        >
                          <KineticText>Artikel lezen</KineticText>
                          <DiagonalArrow size={14} color="#C5A059" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Hairline CTA */}
          <div
            style={{
              marginTop: '3.5rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(245, 239, 228, 0.14)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                Direct sparren over uw eigen website of webshop?
              </h2>
              <p style={{ color: 'rgba(245, 239, 228, 0.78)', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
                Wij denken vrijblijvend met u mee en laten u graag zien wat er voor uw bedrijf mogelijk is.
              </p>
            </div>
            <Link to="/contact" className="btn-primary kinetic-trigger">
              <KineticText>Vrijblijvend bespreken</KineticText>
              <DiagonalArrow size={16} color="#090E17" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
