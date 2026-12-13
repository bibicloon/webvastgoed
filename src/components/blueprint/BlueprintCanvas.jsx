import React from 'react';
import { DEMO_DOMAIN } from './blueprintTimeline';

const DEMO_CARDS = [
  { title: 'Advies', text: 'Heldere afspraken vooraf.' },
  { title: 'Uitvoering', text: 'Netjes gewerkt volgens planning.' },
  { title: 'Nazorg', text: 'Oplevering pas als alles klopt.' },
];

export default function BlueprintCanvas({ canvasRefs }) {
  return (
    <div className="bp-frame-outer">
      <div ref={canvasRefs.frameClip} className="bp-frame-clip">
        <div ref={canvasRefs.gridBg} className="bp-grid-bg" aria-hidden="true" />

        {/* Minimal address bar chrome (no decorative window dots) */}
        <div className="bp-chrome">
          <div className="bp-address-pill">
            <span ref={canvasRefs.liveDot} className="bp-live-dot" aria-hidden="true" />
            <span ref={canvasRefs.domainText} className="bp-domain-text">
              {DEMO_DOMAIN}
            </span>
          </div>
        </div>

        <div className="bp-viewport">
          {/* Desktop demo layout */}
          <div ref={canvasRefs.desktopLayer} className="bp-desktop-layer">
            <div ref={canvasRefs.blockNav} className="bp-demo-nav">
              <span className="bp-demo-brand">Uw bedrijf</span>
              <nav className="bp-demo-links" aria-label="Voorbeeldmenu">
                <span>Diensten</span>
                <span>Werk</span>
                <span>Contact</span>
              </nav>
            </div>

            <div className="bp-demo-hero">
              <div ref={canvasRefs.blockHeroCopy} className="bp-demo-copy-wrap">
                <div ref={canvasRefs.skeletonGroup} className="bp-skeleton-group" aria-hidden="true">
                  <div className="bp-skeleton-bar bp-skeleton-bar--wide" />
                  <div className="bp-skeleton-bar bp-skeleton-bar--med" />
                  <div className="bp-skeleton-bar bp-skeleton-bar--btn" />
                </div>

                <h3 ref={canvasRefs.realCopyTitle} className="bp-demo-title">
                  Vakwerk in uw regio
                </h3>
                <p ref={canvasRefs.realCopySub} className="bp-demo-sub">
                  Persoonlijk advies en strak werk bij u thuis.
                </p>
                <span ref={canvasRefs.blockHeroBtn} className="bp-demo-btn">
                  Bel direct
                </span>
              </div>

              <div ref={canvasRefs.blockMedia} className="bp-demo-media">
                <div ref={canvasRefs.photoMask} className="bp-demo-photo-mask">
                  <img
                    src="/assets/blueprint_demo_project.jpg"
                    alt="Voorbeeld van afgerond vakwerk bij een modern terras"
                    width="1200"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="bp-demo-photo"
                  />
                </div>
              </div>
            </div>

            <div ref={canvasRefs.blockCards} className="bp-demo-cards">
              {DEMO_CARDS.map((card) => (
                <div key={card.title} className="bp-demo-card">
                  <div className="bp-demo-card-title">{card.title}</div>
                  <p className="bp-demo-card-text">{card.text}</p>
                </div>
              ))}
            </div>

            <div ref={canvasRefs.blockFooter} className="bp-demo-footer">
              <span>Uw bedrijf</span>
              <span>{DEMO_DOMAIN}</span>
            </div>
          </div>

          {/* Mobile demo layout (shown on desktop Phase 3 morph and natively on <=960px) */}
          <div ref={canvasRefs.mobileLayer} className="bp-mobile-layer">
            <div className="bp-mob-head">
              <span className="bp-demo-brand">Uw bedrijf</span>
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 2H19M1 7H19M7 12H19"
                  stroke="#C5A059"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="bp-mob-photo-wrap">
              <img
                src="/assets/blueprint_demo_project.jpg"
                alt="Voorbeeld van afgerond vakwerk bij een modern terras op mobiel"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
                className="bp-demo-photo"
              />
            </div>

            <div className="bp-mob-copy">
              <div className="bp-demo-title">Vakwerk in uw regio</div>
              <p className="bp-demo-sub">
                Persoonlijk advies en strak werk bij u thuis.
              </p>
            </div>

            <div className="bp-mob-actions">
              <div className="bp-mob-call-wrap">
                <span ref={canvasRefs.tapRing} className="bp-tap-ring" aria-hidden="true" />
                <span className="bp-demo-btn">Bel direct</span>
              </div>
              <span className="bp-mob-btn-secondary">WhatsApp</span>
            </div>

            <div className="bp-mob-pillars">
              {DEMO_CARDS.map((card) => (
                <div key={card.title} className="bp-mob-pillar">
                  {card.title}
                </div>
              ))}
            </div>
          </div>

          {/* Blueprint 8-path architectural wireframe overlay (< 15KB, aria-hidden) */}
          <svg
            ref={canvasRefs.svgRoot}
            className="bp-svg-overlay"
            viewBox="0 0 1200 750"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* 1. Menubalk */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[0] = el;
              }}
              d="M 40 86 H 1160"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 2. Logovak links */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[1] = el;
              }}
              d="M 40 24 H 200 V 60 H 40 Z"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 3. Kopblok (2 balken links, 520 breed) */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[2] = el;
              }}
              d="M 40 184 H 560 M 40 236 H 450"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 4. Knopvorm */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[3] = el;
              }}
              d="M 48 310 H 196 A 8 8 0 0 1 204 318 V 358 A 8 8 0 0 1 196 366 H 48 A 8 8 0 0 1 40 358 V 318 A 8 8 0 0 1 48 310 Z"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 5. Beeldvlak rechts (520x300, ronde hoeken) */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[4] = el;
              }}
              d="M 654 114 H 1146 A 14 14 0 0 1 1160 128 V 400 A 14 14 0 0 1 1146 414 H 654 A 14 14 0 0 1 640 400 V 128 A 14 14 0 0 1 654 114 Z"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 6. 3 kaarten naast elkaar */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[5] = el;
              }}
              d="M 40 472 H 396 V 624 H 40 Z M 422 472 H 778 V 624 H 422 Z M 804 472 H 1160 V 624 H 804 Z"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 7. Scheidingslijn */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[6] = el;
              }}
              d="M 40 662 H 1160"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* 8. Footer */}
            <path
              ref={(el) => {
                canvasRefs.paths.current[7] = el;
              }}
              d="M 40 694 H 260 M 960 694 H 1160"
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />

            {/* Drafting tracer dot positioned along active drawing path */}
            <g ref={canvasRefs.tracer} style={{ opacity: 0 }}>
              <circle r="11" className="bp-tracer-glow" />
              <circle r="4.5" className="bp-tracer-core" />
            </g>
          </svg>
        </div>

        {/* Single diagonal gold sheen pass */}
        <div ref={canvasRefs.sheen} className="bp-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
