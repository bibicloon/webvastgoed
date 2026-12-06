import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, X, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  Reveal,
  KineticText,
  DiagonalArrow,
  handleSpotlightMove,
} from '../components/MotionPrimitives';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';

export { PORTFOLIO_PROJECTS };

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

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
    if (!dialog) return;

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
    <div
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        minHeight: '85vh',
      }}
    >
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
              'description': proj.summary
            }))
          }
        }}
      />

      {/* Luxury Gallery Hero Header */}
      <section
        className="luxury-hero-band"
        style={{
          paddingTop: 'clamp(3.5rem, 6.5vw, 5.5rem)',
          paddingBottom: 'clamp(2.75rem, 5vw, 4rem)',
        }}
      >
        <div
          className="luxury-hero-bg"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_portfolio_luxury.jpg')`,
            backgroundPosition: 'center 60%',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.62) 0%, rgba(9, 14, 23, 0.48) 52%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Recente projecten uit ons portfolio
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Elke website hieronder is vanaf nul op maat ontworpen en gebouwd voor de branche van de ondernemer. Klik op een project voor de volledige preview.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        {/* 4 Real Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: '2.25rem',
          }}
          className="portfolio-grid-2col"
        >
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const isLive = project.id === 'onpoint' || project.id === 'smartstops';
            return (
            <Reveal key={project.id} variant="curtain" delay={(index % 2) * 90}>
            <article
              onClick={() => openModal(project)}
              onMouseMove={handleSpotlightMove}
              data-cursor="Open preview"
              style={{
                backgroundColor: '#0D1526',
                border: '1px solid rgba(197, 160, 89, 0.28)',
                borderRadius: '12px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                cursor: 'pointer',
              }}
              className="portfolio-card spotlight-card"
            >
              {/* Multi-Device Showcase Image */}
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '3 / 2',
                  overflow: 'hidden',
                  backgroundColor: '#090E17',
                }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} - Maatwerk website op laptop, telefoon en tablet`}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  loading={index === 0 ? undefined : 'lazy'}
                  decoding={index === 0 ? undefined : 'async'}
                  width="1280"
                  height="853"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.85rem 2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: '#C5A059', fontWeight: 600 }}>
                      {project.category}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 600, color: isLive ? '#86EFAC' : '#94A3B8', whiteSpace: 'nowrap' }}>
                      {isLive && <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#22C55E' }} />}
                      {isLive ? 'Live' : 'Showcase'}
                    </span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                    {project.summary}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                    paddingTop: '1.1rem',
                  }}
                >
                  <span style={{ fontSize: '0.84rem', color: '#94A3B8' }}>
                    {project.techSpecs[0]}
                  </span>
                  <span
                    style={{
                      color: '#C5A059',
                      fontWeight: 600,
                      fontSize: '0.92rem',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <span>Case bekijken</span>
                    <ArrowRight size={16} className="card-arrow" />
                  </span>
                </div>
              </div>
            </article>
            </Reveal>
            );
          })}
        </div>

        {/* Live Uitgewerkte Case Studies (Volledig zichtbaar in HTML voor bezoekers & Google — OnPoint Koeriers & Smart Stops Europe) */}
        <section
          aria-labelledby="live-cases-heading"
          style={{
            marginTop: '4.5rem',
            paddingTop: '3.5rem',
            borderTop: '1px solid rgba(197, 160, 89, 0.24)',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem auto' }}>
            <h2 id="live-cases-heading" style={{ color: '#F5EFE4', marginBottom: '0.85rem' }}>
              Uitgewerkte live projecten: van vraagstuk naar resultaat
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1.02rem', lineHeight: 1.7 }}>
              Hieronder lichten wij onze twee volledig live gelanceerde maatwerkprojecten in detail toe: <strong style={{ color: '#F5EFE4' }}>OnPoint Koeriers</strong> en <strong style={{ color: '#F5EFE4' }}>Smart Stops Europe</strong>. Zo ziet u precies hoe onze React en Next.js webarchitectuur in de praktijk werkt voor zowel zakelijke B2B dienstverlening als interactieve webapplicaties.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {PORTFOLIO_PROJECTS.filter((p) => p.id === 'onpoint' || p.id === 'smartstops').map((project) => {
              const extraContext =
                project.id === 'onpoint'
                  ? {
                      architectureNote:
                        'In de spoedlogistiek beslissen planners en zakelijke opdrachtgevers vaak binnen 10 seconden via hun mobiele telefoon. Daarom is de hele pagina-opbouw zonder zware PHP databases gecompileerd: directe statische HTML met geoptimaliseerde afbeeldingen, heldere sectorkaarten voor medisch, juridisch en automotive transport, en directe telefoon- en spoedaanvraagknoppen boven de vouw.',
                      seoFocus:
                        'Elke kerndienst (spoedkoerier Nederland, internationaal spoedtransport, medische zendingen en vertrouwelijke documenten) heeft een duidelijke semantische structuur met lokale en landelijke Schema.org markup, zodat zakelijke aanvragen rechtstreeks binnenkomen zonder tussenkomst van dure vrachtbeurzen.',
                    }
                  : {
                      architectureNote:
                        'Een interactieve Europese route- en tussenstopplanner vraagt om directe reactiesnelheid zonder haperende paginaverversingen. Dankzij Next.js en schone client-side state berekenen reizigers direct hun ideale stopafstand, voertuigtype (auto, camper, caravan of EV) en verplichte buitenlandse vignetten of milieustickers met minimale Interaction to Next Paint (INP).',
                      seoFocus:
                        'Het platform combineert interactieve functionaliteit met inhoudelijke routegidsen voor populaire vakantieroutes zoals de Route du Soleil, Brennerpas, Toscane en Costa Brava. Door alle routecontent schoon in SSR HTML aan te bieden, kan Google elke bestemmingspagina direct indexeren.',
                    };

              return (
                <Reveal key={`live-case-${project.id}`} variant="up">
                <article
                  id={`case-${project.id}`}
                  className="spotlight-card"
                  onMouseMove={handleSpotlightMove}
                  style={{
                    backgroundColor: 'rgba(17, 26, 46, 0.94)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(197, 160, 89, 0.35)',
                    borderRadius: '12px',
                    padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                    boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                      marginBottom: '1.5rem',
                      paddingBottom: '1.25rem',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                    }}
                  >
                    <div style={{ flex: '1 1 360px', minWidth: 0 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.45rem' }}>
                        <span
                          style={{
                            backgroundColor: 'rgba(197, 160, 89, 0.16)',
                            border: '1px solid rgba(197, 160, 89, 0.5)',
                            color: '#C5A059',
                            padding: '0.2rem 0.65rem',
                            borderRadius: '4px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.07em',
                          }}
                        >
                          Live Case Study
                        </span>
                        <span style={{ fontSize: '0.82rem', color: '#94A3B8', fontWeight: 500 }}>
                          {project.category} · {project.location}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.38rem, 2vw, 1.8rem)', color: '#F5EFE4' }}>
                        {project.title}: maatwerk architectuur en resultaat
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="btn-secondary"
                      style={{ padding: '0.65rem 1.2rem', fontSize: '0.85rem', flexShrink: 0 }}
                    >
                      <span>Grote preview openen</span>
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                      gap: '1.75rem',
                      marginBottom: '1.75rem',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.1rem', color: '#C5A059', marginBottom: '0.55rem' }}>
                        De vraag van de opdrachtgever
                      </h4>
                      <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.72, marginBottom: '1rem' }}>
                        {project.challenge}
                      </p>
                      <h4 style={{ fontSize: '1.1rem', color: '#C5A059', marginBottom: '0.55rem' }}>
                        Technische uitvoering &amp; snelheid
                      </h4>
                      <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.72 }}>
                        {extraContext.architectureNote}
                      </p>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '1.1rem', color: '#C5A059', marginBottom: '0.55rem' }}>
                        Onze maatwerk oplossing
                      </h4>
                      <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.72, marginBottom: '1rem' }}>
                        {project.solution}
                      </p>
                      <h4 style={{ fontSize: '1.1rem', color: '#C5A059', marginBottom: '0.55rem' }}>
                        Google vindbaarheid &amp; conversie
                      </h4>
                      <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.72 }}>
                        {extraContext.seoFocus}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: 'rgba(9, 14, 23, 0.72)',
                      border: '1px solid rgba(197, 160, 89, 0.24)',
                      borderRadius: '8px',
                      padding: '1.35rem 1.6rem',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <h4 style={{ fontSize: '1rem', color: '#F5EFE4', marginBottom: '0.75rem' }}>
                      Belangrijkste opgeleverde onderdelen voor {project.title}
                    </h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {project.results.map((res, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.94rem', color: '#E2E8F0', lineHeight: 1.55 }}>
                          <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#C5A059', flexShrink: 0, marginTop: '8px' }} />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {project.techSpecs.map((spec, idx) => (
                        <span
                          key={idx}
                          style={{
                            backgroundColor: '#090E17',
                            border: '1px solid rgba(197, 160, 89, 0.3)',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            color: '#F5EFE4',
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
                          fontSize: '0.92rem',
                          textDecoration: 'underline',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                        }}
                      >
                        <span>{project.guideLabel}</span>
                        <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <Reveal variant="up">
        <div
          className="spotlight-card"
          onMouseMove={handleSpotlightMove}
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
          <div>
            <h2 style={{ fontSize: '1.85rem', color: '#F5EFE4', marginBottom: '0.5rem' }}>
              Ook een snelle maatwerk website voor uw bedrijf?
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1rem' }}>
              Bekijk onze{' '}
              <Link to="/investeringsplannen" style={{ color: '#C5A059', textDecoration: 'underline', fontWeight: 600 }}>
                transparante tarieven en de € 300,- Portfolio Actie
              </Link>{' '}
              of vraag direct vrijblijvend een voorstel aan.
            </p>
          </div>
          <Link to="/contact" className="btn-primary kinetic-trigger">
            <KineticText>Vrijblijvend Bespreken</KineticText>
            <DiagonalArrow size={16} color="#090E17" />
          </Link>
        </div>
        </Reveal>
      </div>

      {/* Native HTML <dialog> Modal */}
      <dialog
        ref={dialogRef}
        className="case-study-dialog"
        closedby="any"
        aria-labelledby="case-study-title"
      >
        {selectedProject && (
          <div className="dialog-inner">
            {/* Close Form Button */}
            <form method="dialog" style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
              <button
                type="submit"
                value="close"
                autoFocus
                aria-label="Projectdetails sluiten"
                style={{
                  background: 'rgba(9, 14, 23, 0.85)',
                  border: '1px solid rgba(197, 160, 89, 0.5)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F5EFE4',
                }}
              >
                <X size={20} color="#C5A059" />
              </button>
            </form>

            {/* Header info */}
            <div style={{ marginBottom: '1.75rem', paddingRight: '3rem' }}>
              <h2 id="case-study-title" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                {selectedProject.title}
              </h2>
              <div style={{ fontSize: '0.92rem', color: '#94A3B8', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: '#C5A059', fontWeight: 600 }}>{selectedProject.category}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={15} color="#C5A059" />
                  {selectedProject.location}
                </span>
              </div>
            </div>

            {/* Showcase Preview Image */}
            <div
              style={{
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(197, 160, 89, 0.3)',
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

            {/* Case Study Details Breakdown */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.35rem', color: '#C5A059', marginBottom: '0.6rem' }}>
                  De Vraag van de Klant
                </h3>
                <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.7 }}>
                  {selectedProject.challenge}
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.35rem', color: '#C5A059', marginBottom: '0.6rem' }}>
                  Onze Maatwerk Oplossing
                </h3>
                <p style={{ fontSize: '0.96rem', color: '#CBD5E1', lineHeight: 1.7 }}>
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Results List */}
            <div
              style={{
                backgroundColor: '#111A2E',
                borderRadius: '8px',
                padding: '1.6rem 1.8rem',
                border: '1px solid rgba(197, 160, 89, 0.25)',
                marginBottom: '1.5rem',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', color: '#C5A059', marginBottom: '0.9rem' }}>
                Belangrijkste Kenmerken &amp; Resultaat
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {selectedProject.results.map((res, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem', color: '#E2E8F0' }}>
                    <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#C5A059', flexShrink: 0 }} />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contextual Link to Industry Kennisbank Guide */}
            {selectedProject.guideSlug && (
              <div
                style={{
                  backgroundColor: 'rgba(9, 14, 23, 0.7)',
                  border: '1px solid rgba(197, 160, 89, 0.28)',
                  borderRadius: '8px',
                  padding: '1rem 1.35rem',
                  marginBottom: '1.75rem',
                  fontSize: '0.92rem',
                  color: '#CBD5E1',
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

            {/* Tech Specs Badges */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '0.65rem', letterSpacing: '0.08em' }}>
                Toegepaste Techniek
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {selectedProject.techSpecs.map((spec, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: '#090E17',
                      border: '1px solid rgba(197, 160, 89, 0.3)',
                      padding: '0.35rem 0.8rem',
                      borderRadius: '4px',
                      fontSize: '0.82rem',
                      color: '#F5EFE4',
                    }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'flex-end', alignItems: 'center', borderTop: '1px solid rgba(148, 163, 184, 0.2)', paddingTop: '1.5rem' }}>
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
                <span>Vergelijkbaar Project Aanvragen</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
