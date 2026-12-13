import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { KineticText, DiagonalArrow } from '../MotionPrimitives';
import { clamp01, getStageState, windowProgress } from './blueprintTimeline';
import { useSectionProgress } from './useSectionProgress';
import BlueprintCanvas from './BlueprintCanvas';
import './blueprint.css';

const staggerFill = (fill, idx) => {
  const offset = idx * 0.12;
  return clamp01((fill - offset) / (1 - offset));
};

const applyLiftFade = (el, amount, maxOffset = 8) => {
  if (!el) return;
  el.style.opacity = amount.toFixed(3);
  el.style.transform = `translate3d(0, ${((1 - amount) * maxOffset).toFixed(2)}px, 0)`;
};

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

  const frameClip = useRef(null);
  const gridBg = useRef(null);
  const liveDot = useRef(null);
  const domainText = useRef(null);
  const desktopLayer = useRef(null);
  const mobileLayer = useRef(null);
  const blockNav = useRef(null);
  const blockHeroCopy = useRef(null);
  const skeletonGroup = useRef(null);
  const realCopyTitle = useRef(null);
  const realCopySub = useRef(null);
  const blockHeroBtn = useRef(null);
  const blockMedia = useRef(null);
  const photoMask = useRef(null);
  const blockCards = useRef(null);
  const blockFooter = useRef(null);
  const tapRing = useRef(null);
  const svgRoot = useRef(null);
  const paths = useRef([]);
  const tracer = useRef(null);
  const sheen = useRef(null);

  const canvasRefs = useMemo(
    () => ({
      frameClip,
      gridBg,
      liveDot,
      domainText,
      desktopLayer,
      mobileLayer,
      blockNav,
      blockHeroCopy,
      skeletonGroup,
      realCopyTitle,
      realCopySub,
      blockHeroBtn,
      blockMedia,
      photoMask,
      blockCards,
      blockFooter,
      tapRing,
      svgRoot,
      paths,
      tracer,
      sheen,
    }),
    []
  );

  const pathLengthsRef = useRef([]);
  const activeStepRef = useRef(3);

  // SSR and initial mount render the complete static final state cleanly
  const [isAnimated, setIsAnimated] = useState(false);
  const [activeStep, setActiveStep] = useState(3);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncPreference = () => {
      const allowMotion = !mq.matches;
      setIsAnimated(allowMotion);
      if (!allowMotion) {
        activeStepRef.current = 3;
        setActiveStep(3);
      }
    };

    syncPreference();
    mq.addEventListener('change', syncPreference);
    return () => mq.removeEventListener('change', syncPreference);
  }, []);

  // Measure SVG path lengths once after mounting in animated mode
  useEffect(() => {
    if (!isAnimated) return undefined;
    const lengths = paths.current.map((pathEl) => {
      if (!pathEl || typeof pathEl.getTotalLength !== 'function') return 0;
      const len = pathEl.getTotalLength();
      pathEl.style.strokeDasharray = String(len);
      pathEl.style.strokeDashoffset = String(len);
      return len;
    });
    pathLengthsRef.current = lengths;
    return undefined;
  }, [isAnimated]);

  const onFrame = useCallback((p, isDesktop) => {
    const s = getStageState(p, { isDesktop });

    if (gridBg.current) {
      gridBg.current.style.opacity = s.gridOpacity.toFixed(3);
    }

    if (svgRoot.current) {
      svgRoot.current.style.opacity = s.lineOpacity.toFixed(3);
    }

    let tracerPath = null;
    let tracerDist = 0;

    const pathEls = paths.current;
    const lengths = pathLengthsRef.current;
    for (let i = 0; i < pathEls.length; i += 1) {
      const pathEl = pathEls[i];
      const len = lengths[i] || 0;
      if (!pathEl || len <= 0) continue;
      const draw = s.lineDraw[i] ?? 0;
      pathEl.style.strokeDashoffset = (len * (1 - draw)).toFixed(2);
      if (draw > 0.001 && draw < 0.999) {
        tracerPath = pathEl;
        tracerDist = len * draw;
      }
    }

    if (tracer.current) {
      if (tracerPath && typeof tracerPath.getPointAtLength === 'function') {
        const pt = tracerPath.getPointAtLength(tracerDist);
        tracer.current.style.opacity = '1';
        tracer.current.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0)`;
      } else {
        tracer.current.style.opacity = '0';
      }
    }

    if (s.activeStep !== activeStepRef.current) {
      activeStepRef.current = s.activeStep;
      setActiveStep(s.activeStep);
    }

    // Phase 2: Design fills, placeholder -> real copy crossfade, photo clip-path unveil
    const f0 = staggerFill(s.fill, 0);
    const f1 = staggerFill(s.fill, 1);
    const f2 = staggerFill(s.fill, 2);
    const f3 = staggerFill(s.fill, 3);

    const skelAppear = windowProgress(p, 0.08, 0.18);
    const heroWrapOpacity = Math.max(skelAppear * 0.85, f0);

    applyLiftFade(blockNav.current, f0);
    applyLiftFade(blockHeroCopy.current, heroWrapOpacity);
    applyLiftFade(blockHeroBtn.current, f1);
    applyLiftFade(blockCards.current, f3);
    applyLiftFade(blockFooter.current, f3);

    if (skeletonGroup.current) {
      skeletonGroup.current.style.opacity = (skelAppear * (1 - f0)).toFixed(3);
    }
    if (realCopyTitle.current) {
      realCopyTitle.current.style.opacity = f0.toFixed(3);
    }
    if (realCopySub.current) {
      realCopySub.current.style.opacity = f0.toFixed(3);
    }

    if (blockMedia.current) {
      blockMedia.current.style.opacity = Math.min(1, f2 * 1.4).toFixed(3);
      blockMedia.current.style.transform = `translate3d(0, ${((1 - f2) * 8).toFixed(2)}px, 0)`;
    }
    if (photoMask.current) {
      photoMask.current.style.clipPath = `inset(${((1 - f2) * 100).toFixed(1)}% 0 0 0 round 10px)`;
    }

    if (!isDesktop) {
      applyLiftFade(mobileLayer.current, s.fill);
    }
  }, []);

  useSectionProgress(sectionRef, onFrame, { enabled: isAnimated });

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
