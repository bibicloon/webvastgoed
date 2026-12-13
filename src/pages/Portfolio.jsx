import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, X, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
} from '../components/MotionPrimitives';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';

export { PORTFOLIO_PROJECTS };

const EXTRA_LIVE_CONTEXT = {
  onpoint: {
    architectureNote:
      'In de spoedlogistiek beslissen planners en zakelijke opdrachtgevers vaak binnen 10 seconden via hun mobiele telefoon. Daarom is de hele pagina-opbouw zonder zware PHP-databases gecompileerd: directe statische HTML, heldere sectorkaarten voor medisch, juridisch en automotive transport, en directe bel- en spoedaanvraagknoppen boven de vouw.',
    seoFocus:
      'Elke kerndienst (spoedkoerier Nederland, internationaal spoedtransport, medische zendingen en vertrouwelijke documenten) heeft een duidelijke semantische structuur met lokale en landelijke Schema.org markup, zodat aanvragen rechtstreeks binnenkomen.',
  },
  smartstops: {
    architectureNote:
      'Een interactieve Europese route- en tussenstopplanner vraagt om directe reactiesnelheid zonder haperende paginaverversingen. Dankzij Next.js en schone client-side state berekenen reizigers direct hun ideale stopafstand, voertuigtype (auto, camper, caravan of EV) en verplichte buitenlandse vignetten of milieustickers.',
    seoFocus:
      'Het platform combineert interactieve functionaliteit met inhoudelijke routegidsen voor populaire vakantieroutes zoals de Route du Soleil, Brennerpas, Toscane en Costa Brava. Doordat alle routecontent schoon in SSR HTML staat, indexeert Google elke bestemmingspagina direct.',
  },
};

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  const liveProjects = PORTFOLIO_PROJECTS.filter((p) => p.id === 'onpoint' || p.id === 'smartstops');
  const showcaseProjects = PORTFOLIO_PROJECTS.filter((p) => p.id !== 'onpoint' && p.id !== 'smartstops');

  const openModal = (project) => {
    setSelectedProject(project);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeModal = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedProject(null);
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e, dialog);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);

      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  return (
    <div className="sp-page">
      <SEO
        title="Portfolio & Live Cases Maatwerk Websites"
        description="Bekijk onze live Next.js cases OnPoint Koeriers en Smart Stops Europe, plus recente maatwerk webdesign projecten. 100% zonder WordPress of templates."
        keywords="portfolio webdesign, maatwerk websites voorbeelden, OnPoint Koeriers, Smart Stops Europe, nextjs portfolio"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          'name': 'Portfolio & Live Case Studies - Webvastgoed.nl',
          'description': 'Overzicht van live maatwerk websites en webapplicaties gerealiseerd door Webvastgoed.nl in React en Next.js, waaronder OnPoint Koeriers en Smart Stops Europe.',
          'url': 'https://www.webvastgoed.nl/portfolio',
          'mainEntity': {
            '@type': 'ItemList',
            'itemListElement': PORTFOLIO_PROJECTS.map((proj, i) => ({
              '@type': 'ListItem',
              'position': i + 1,
              'name': proj.title,
              'description': proj.summary,
            })),
          },
        }}
      />

      <SubpageHeader
        title="Projecten uit ons portfolio"
        lead="Elke website hieronder is vanaf nul op maat ontworpen en gebouwd voor de branche van de ondernemer. Klik op een project voor de volledige preview."
        image="/assets/hero_portfolio_luxury.jpg"
        imagePosition="68% center"
      />

      {/* Band 1: Uitgewerkte Live Cases (OnPoint Koeriers & Smart Stops Europe, zero duplication) */}
      <section className="sp-band-dark" aria-labelledby="live-cases-heading">
        <div className="container">
          <div className="sp-section-head">
            <h2 id="live-cases-heading" style={{ color: '#F5EFE4' }}>
              Live projecten in detail
            </h2>
            <p>
              Onze twee volledig live gelanceerde maatwerkprojecten: OnPoint Koeriers en Smart Stops Europe. Klik op een scherm om direct de grote preview te openen.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3.25rem, 6vw, 5rem)' }}>
            {liveProjects.map((project, index) => {
              const ctx = EXTRA_LIVE_CONTEXT[project.id];
              const isReversed = index % 2 === 1;

              return (
                <Reveal key={project.id} variant="up">
                  <article
                    id={`case-${project.id}`}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                      gap: 'clamp(1.75rem, 4vw, 3.25rem)',
                      alignItems: 'start',
                      paddingTop: index > 0 ? 'clamp(2.5rem, 5vw, 3.5rem)' : 0,
                      borderTop: index > 0 ? '1px solid rgba(245, 239, 228, 0.12)' : 'none',
                    }}
                  >
                    <div style={{ order: isReversed ? 2 : 1 }} className="portfolio-case-media">
                      <button
                        type="button"
                        onClick={() => openModal(project)}
                        className="portfolio-card"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          backgroundColor: '#10192D',
                          border: '1px solid rgba(245, 239, 228, 0.14)',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          display: 'block',
                        }}
                      >
                        <div style={{ aspectRatio: '3 / 2', overflow: 'hidden', backgroundColor: '#090E17' }}>
                          <img
                            src={project.image}
                            alt={`${project.title} - Maatwerk website op laptop, telefoon en tablet`}
                            fetchPriority={index === 0 ? 'high' : undefined}
                            loading={index === 0 ? undefined : 'lazy'}
                            decoding={index === 0 ? undefined : 'async'}
                            width="1280"
                            height="853"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </div>
                        <div
                          style={{
                            padding: '0.85rem 1.15rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            borderTop: '1px solid rgba(245, 239, 228, 0.1)',
                            fontSize: '0.86rem',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#86EFAC', fontWeight: 600 }}>
                            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#22C55E' }} />
                            Live project ({project.location})
                          </span>
                          <span style={{ color: '#C5A059', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                            <span>Preview openen</span>
                            <ArrowRight size={14} className="card-arrow" />
                          </span>
                        </div>
                      </button>
                    </div>

                    <div style={{ order: isReversed ? 1 : 2, display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                      <div>
                        <div style={{ fontSize: '0.84rem', color: 'rgba(245, 239, 228, 0.68)', marginBottom: '0.35rem' }}>
                          {project.category}
                        </div>
                        <h3 style={{ fontSize: 'clamp(1.65rem, 2.3vw, 2.15rem)', color: '#F5EFE4', margin: 0 }}>
                          {project.title}
                        </h3>
                      </div>

                      <p style={{ fontSize: '1rem', color: 'rgba(245, 239, 228, 0.84)', lineHeight: 1.65, margin: 0 }}>
                        {project.summary}
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(245, 239, 228, 0.1)' }}>
                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#F5EFE4', marginBottom: '0.25rem' }}>
                            Vraagstuk &amp; techniek
                          </div>
                          <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.65, margin: 0 }}>
                            {project.challenge} {ctx?.architectureNote}
                          </p>
                        </div>

                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#F5EFE4', marginBottom: '0.25rem' }}>
                            Oplossing &amp; vindbaarheid
                          </div>
                          <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.65, margin: 0 }}>
                            {project.solution} {ctx?.seoFocus}
                          </p>
                        </div>
                      </div>

                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: 0, padding: '0.75rem 0', borderTop: '1px solid rgba(245, 239, 228, 0.1)' }}>
                        {project.results.map((res) => (
                          <li key={res} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.84)' }}>
                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#C5A059', flexShrink: 0, marginTop: '8px' }} />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>

                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                          {project.techSpecs.slice(0, 3).map((spec) => (
                            <span
                              key={spec}
                              style={{
                                backgroundColor: '#10192D',
                                border: '1px solid rgba(245, 239, 228, 0.14)',
                                padding: '0.28rem 0.68rem',
                                borderRadius: '6px',
                                fontSize: '0.78rem',
                                color: 'rgba(245, 239, 228, 0.82)',
                              }}
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                        {project.guideSlug && (
                          <Link
                            to={project.guideSlug}
                            style={{
                              color: '#C5A059',
                              fontWeight: 600,
                              fontSize: '0.88rem',
                              textDecoration: 'underline',
                              textUnderlineOffset: '4px',
                            }}
                          >
                            {project.guideLabel}
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Warm Ivory Contrast Band — Showcase Ontwerpen */}
      <section className="sp-band-ivory" aria-labelledby="showcases-heading">
        <div className="container">
          <div className="sp-section-head">
            <h2 id="showcases-heading">Concept- en showcaseprojecten</h2>
            <p>
              Naast onze live klanten bouwen wij branche-specifieke ontwerpen die laten zien wat mogelijk is in React voor webshops en bouwspecialisten.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '2.5rem',
            }}
          >
            {showcaseProjects.map((project) => (
              <article key={project.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => openModal(project)}
                  className="portfolio-card"
                  style={{
                    width: '100%',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(9, 14, 23, 0.14)',
                    backgroundColor: '#090E17',
                    display: 'block',
                  }}
                >
                  <div style={{ aspectRatio: '3 / 2', overflow: 'hidden' }}>
                    <img
                      src={project.image}
                      alt={`${project.title} showcase weergave`}
                      loading="lazy"
                      decoding="async"
                      width="1280"
                      height="853"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                </button>

                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#8A6520', marginBottom: '0.25rem' }}>
                    Showcase ({project.category})
                  </div>
                  <h3 style={{ fontSize: '1.55rem', color: '#090E17', marginBottom: '0.5rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: '#2A3548', lineHeight: 1.62, marginBottom: '0.9rem' }}>
                    {project.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => openModal(project)}
                    className="sp-ivory-link"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.92rem' }}
                  >
                    <span>Grote preview bekijken</span>
                    <ArrowRight size={15} color="#8A6520" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Bottom CTA Strip */}
      <section className="sp-band-dark">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.55rem, 2.2vw, 2.05rem)', color: '#F5EFE4', marginBottom: '0.5rem' }}>
                Ook een snelle maatwerk website voor uw bedrijf?
              </h2>
              <p style={{ color: 'rgba(245, 239, 228, 0.78)', fontSize: '1rem', margin: 0 }}>
                Bekijk onze{' '}
                <Link to="/investeringsplannen" style={{ color: '#C5A059', textDecoration: 'underline', fontWeight: 600 }}>
                  transparante tarieven en de € 300,- Portfolio Actie
                </Link>{' '}
                of vraag direct vrijblijvend een voorstel aan.
              </p>
            </div>
            <Link to="/contact" className="btn-primary kinetic-trigger">
              <KineticText>Vrijblijvend bespreken</KineticText>
              <DiagonalArrow size={16} color="#090E17" />
            </Link>
          </div>
        </div>
      </section>

      {/* Native HTML <dialog> Modal */}
      <dialog
        ref={dialogRef}
        className="case-study-dialog"
        closedby="any"
        aria-labelledby="case-study-title"
      >
        {selectedProject && (
          <div className="dialog-inner">
            <form method="dialog" style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
              <button
                type="submit"
                value="close"
                autoFocus
                aria-label="Projectdetails sluiten"
                style={{
                  background: 'rgba(9, 14, 23, 0.85)',
                  border: '1px solid rgba(245, 239, 228, 0.28)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F5EFE4',
                }}
              >
                <X size={20} color="#F5EFE4" />
              </button>
            </form>

            <div style={{ marginBottom: '1.75rem', paddingRight: '3rem' }}>
              <h2 id="case-study-title" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                {selectedProject.title}
              </h2>
              <div style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.72)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: '#C5A059', fontWeight: 600 }}>{selectedProject.category}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={15} color="#C5A059" />
                  {selectedProject.location}
                </span>
              </div>
            </div>

            <div
              style={{
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(245, 239, 228, 0.16)',
                marginBottom: '2rem',
                backgroundColor: '#090E17',
              }}
            >
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} weergave op laptop, telefoon en tablet`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.28rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                  De vraag van de klant
                </h3>
                <p style={{ fontSize: '0.96rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.7 }}>
                  {selectedProject.challenge}
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.28rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                  Onze maatwerkoplossing
                </h3>
                <p style={{ fontSize: '0.96rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.7 }}>
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(245, 239, 228, 0.14)', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#F5EFE4', marginBottom: '0.85rem' }}>
                Belangrijkste kenmerken en resultaat
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {selectedProject.results.map((res, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem', color: 'rgba(245, 239, 228, 0.86)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#C5A059', flexShrink: 0 }} />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.guideSlug && (
              <div
                style={{
                  padding: '0.95rem 0',
                  borderTop: '1px solid rgba(245, 239, 228, 0.12)',
                  marginBottom: '1.25rem',
                  fontSize: '0.92rem',
                  color: 'rgba(245, 239, 228, 0.76)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span>Verdieping in deze branche:</span>
                <Link
                  to={selectedProject.guideSlug}
                  onClick={closeModal}
                  style={{ color: '#C5A059', fontWeight: 600, textDecoration: 'underline' }}
                >
                  {selectedProject.guideLabel}
                </Link>
              </div>
            )}

            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(245, 239, 228, 0.68)', marginBottom: '0.6rem' }}>
                Toegepaste techniek
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {selectedProject.techSpecs.map((spec, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: '#090E17',
                      border: '1px solid rgba(245, 239, 228, 0.16)',
                      padding: '0.35rem 0.8rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      color: '#F5EFE4',
                    }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'flex-end', alignItems: 'center', borderTop: '1px solid rgba(245, 239, 228, 0.14)', paddingTop: '1.5rem' }}>
              <form method="dialog">
                <button
                  type="submit"
                  value="close"
                  className="btn-secondary"
                  style={{ padding: '0.8rem 1.4rem', fontSize: '0.86rem' }}
                >
                  Sluiten
                </button>
              </form>

              <Link
                to={selectedProject.id === 'pastrycompany' ? '/contact?pakket=webshop' : '/contact?pakket=bedrijfswebsite'}
                className="btn-primary"
                onClick={closeModal}
                style={{ padding: '0.8rem 1.5rem', fontSize: '0.86rem' }}
              >
                <span>Vergelijkbaar project aanvragen</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
