import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { KineticText, DiagonalArrow } from '../MotionPrimitives';
import BlueprintCanvas from './BlueprintCanvas';
import './blueprint.css';

const STEPS = [
  {
    id: 'blauwdruk',
    title: 'Eerst de blauwdruk.',
    body: 'We beginnen bij uw klant: wat zoekt die, en wat moet die direct zien? Daar tekenen we de indeling op.',
  },
  {
    id: 'ontwerp',
    title: 'Dan het ontwerp.',
    body: 'Kleuren, letters en beeld die bij uw vak passen, opgebouwd rond uw eigen werk.',
  },
  {
    id: 'mobiel',
    title: 'Klopt op elk scherm.',
    body: 'De meeste bezoekers kijken op hun telefoon. Daarom ontwerpen we elke pagina eerst voor het kleine scherm.',
  },
  {
    id: 'live',
    title: 'Live op uw eigen domein.',
    body: 'Binnen 5 tot 10 werkdagen staat alles online. Domein, code en inhoud zijn 100% van u.',
  },
];

export default function BlueprintBuild() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const mobileProgressRef = useRef(null);
  const ctaGroupRef = useRef(null);
  const captionRef = useRef(null);

  const canvasRefs = {
    frameClip: useRef(null),
    gridBg: useRef(null),
    liveDot: useRef(null),
    domainText: useRef(null),
    desktopLayer: useRef(null),
    mobileLayer: useRef(null),
    blockNav: useRef(null),
    blockHeroCopy: useRef(null),
    skeletonGroup: useRef(null),
    realCopyTitle: useRef(null),
    realCopySub: useRef(null),
    blockHeroBtn: useRef(null),
    blockMedia: useRef(null),
    photoMask: useRef(null),
    blockCards: useRef(null),
    blockFooter: useRef(null),
    tapRing: useRef(null),
    svgRoot: useRef(null),
    paths: useRef([]),
    tracer: useRef(null),
    sheen: useRef(null),
  };

  // SSR and initial mount render the complete static final state cleanly
  const [isAnimated] = useState(false);
  const [activeStep] = useState(3);

  return (
    <section
      ref={sectionRef}
      className="bp-section"
      aria-labelledby="blueprint-heading"
      data-animated={isAnimated ? 'true' : undefined}
    >
      <div className="bp-sticky">
        <div className="bp-container">
          <div className="bp-header">
            <h2 id="blueprint-heading" className="bp-heading">
              Van blauwdruk tot live website
            </h2>
            <p className="bp-intro">
              Zo bouwen we uw website, stap voor stap en zonder verrassingen.
            </p>
          </div>

          <div className="bp-stage">
            <div className="bp-left-col">
              <div className="bp-steps-wrap">
                <div className="bp-rail-track" aria-hidden="true">
                  <div ref={progressLineRef} className="bp-rail-fill" />
                </div>

                <div className="bp-mobile-rail" aria-hidden="true">
                  <div ref={mobileProgressRef} className="bp-mobile-rail-fill" />
                </div>

                <ol className="bp-steps-list">
                  {STEPS.map((step, index) => (
                    <li
                      key={step.id}
                      className="bp-step-item"
                      data-active={activeStep === index ? 'true' : 'false'}
                    >
                      <h3 className="bp-step-title">{step.title}</h3>
                      <p className="bp-step-body">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div ref={ctaGroupRef} className="bp-cta-group">
                <Link to="/contact" className="btn-primary kinetic-trigger">
                  <KineticText>Start uw blauwdruk</KineticText>
                  <DiagonalArrow size={17} color="#090E17" />
                </Link>
                <Link to="/investeringsplannen" className="btn-secondary kinetic-trigger">
                  <KineticText>Bekijk tarieven</KineticText>
                </Link>
              </div>
            </div>

            <div className="bp-right-col">
              <BlueprintCanvas canvasRefs={canvasRefs} />

              <div ref={captionRef} className="bp-caption-block">
                <p className="bp-demo-label">Voorbeeldontwerp</p>
                <Link to="/portfolio" className="bp-case-link">
                  Bekijk een echte case: OnPoint Koeriers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
