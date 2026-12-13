import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, KineticText, DiagonalArrow } from './MotionPrimitives';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';
import './portfolioShowcase.css';

const LIVE_PROJECT_IDS = new Set(['onpoint', 'smartstops']);

/**
 * Interactive single-frame portfolio showcase with accessible tab selection.
 * Keeps real case evidence front and center without a second sticky scroll lock.
 */
export default function PortfolioShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = PORTFOLIO_PROJECTS[activeIdx] || PORTFOLIO_PROJECTS[0];
  const isActiveLive = LIVE_PROJECT_IDS.has(activeProject.id);

  const handleKeyDown = (e, idx) => {
    const count = PORTFOLIO_PROJECTS.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((idx + 1) % count);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((idx - 1 + count) % count);
    }
  };

  return (
    <section className="luxury-hero-band ps-section" aria-labelledby="portfolio-showcase-heading">
      <div
        className="luxury-hero-bg"
        data-parallax="0.14"
        aria-hidden="true"
        style={{
          backgroundImage: `url('/assets/hero_portfolio_luxury.jpg')`,
          backgroundPosition: 'center center',
          opacity: 0.36,
        }}
      />
      <div
        className="luxury-hero-scrim"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(9, 14, 23, 0.94) 0%, rgba(12, 19, 34, 0.8) 50%, rgba(9, 14, 23, 0.96) 100%)',
        }}
      />

      <div className="container luxury-hero-content">
        <Reveal variant="up">
          <div className="ps-header">
            <div className="ps-header-copy">
              <h2 id="portfolio-showcase-heading" className="ps-heading">
                Echt werk uit ons portfolio
              </h2>
              <p className="ps-intro">
                Van zakelijk spoedtransport en Europese routeplanners tot maatwerk webshops. Elk ontwerp vanaf nul opgebouwd.
              </p>
            </div>
            <Link to="/portfolio" className="arch-link kinetic-trigger" style={{ fontSize: '0.96rem' }}>
              <KineticText>Alle cases en details</KineticText>
              <DiagonalArrow size={16} color="#C5A059" />
            </Link>
          </div>
        </Reveal>

        <div className="ps-grid">
          <div className="ps-tablist" role="tablist" aria-label="Projecten in ons portfolio">
            {PORTFOLIO_PROJECTS.map((project, idx) => {
              const isSelected = activeIdx === idx;
              const isLive = LIVE_PROJECT_IDS.has(project.id);
              return (
                <button
                  key={project.id}
                  id={`ps-tab-${project.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="ps-showcase-panel"
                  className="ps-tab-btn"
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="ps-tab-top">
                    <span className="ps-tab-title">{project.title}</span>
                    <span className={`ps-status-badge ${isLive ? 'is-live' : ''}`}>
                      {isLive && <span className="ps-status-dot" aria-hidden="true" />}
                      {isLive ? 'Live' : 'Showcase'}
                    </span>
                  </span>
                  <span className="ps-tab-cat">{project.category}</span>
                </button>
              );
            })}
          </div>

          <div
            id="ps-showcase-panel"
            role="tabpanel"
            aria-labelledby={`ps-tab-${activeProject.id}`}
            className="ps-frame"
          >
            <div className="ps-frame-bar">
              <div className="ps-frame-meta">
                <span className={`ps-status-badge ${isActiveLive ? 'is-live' : ''}`}>
                  {isActiveLive && <span className="ps-status-dot" aria-hidden="true" />}
                  {isActiveLive ? 'Live' : 'Showcase'}
                </span>
                <span className="ps-frame-title">{activeProject.title}</span>
              </div>
              <span className="ps-frame-location">{activeProject.location}</span>
            </div>

            <div className="ps-media-stage">
              <img
                key={activeProject.id}
                src={activeProject.image}
                alt={`${activeProject.title} website op laptop, telefoon en tablet`}
                loading="lazy"
                decoding="async"
                width="1280"
                height="853"
                className="ps-media-img"
              />
            </div>

            <div className="ps-frame-body">
              <p className="ps-summary">{activeProject.summary}</p>

              <div className="ps-specs">
                {activeProject.techSpecs.slice(0, 3).map((spec) => (
                  <span key={spec} className="ps-spec-tag">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="ps-actions">
                <Link to="/portfolio" className="arch-link kinetic-trigger" style={{ fontSize: '0.94rem' }}>
                  <KineticText>Case bekijken</KineticText>
                  <DiagonalArrow size={15} color="#C5A059" />
                </Link>
                {activeProject.guideSlug && (
                  <Link to={activeProject.guideSlug} className="ps-guide-link">
                    Lees aanpak voor deze branche
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
