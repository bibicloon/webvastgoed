import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, RotateCcw, Check, AlertTriangle } from 'lucide-react';
import { Reveal, KineticText, DiagonalArrow, handleSpotlightMove } from './MotionPrimitives';

const COMPARISON_ROWS = [
  {
    metric: 'Mobiele laadtijd (4G)',
    wordpress: '3,5 – 5,5 sec',
    webvastgoed: '< 0,5 sec',
    wpPct: 22,
    wvPct: 96,
  },
  {
    metric: 'Losse plugins',
    wordpress: '18 – 30 plugins',
    webvastgoed: '0 plugins',
    wpPct: 18,
    wvPct: 100,
  },
  {
    metric: 'Google snelheidsscore',
    wordpress: 'Vaak oranje of rood',
    webvastgoed: 'Groen op alle punten',
    wpPct: 44,
    wvPct: 98,
  },
  {
    metric: 'Beveiliging & updates',
    wordpress: 'Kwetsbaar voor plugin-lekken',
    webvastgoed: 'Geen lekke inlog of database',
    wpPct: 28,
    wvPct: 99,
  },
];

export default function ArchitectureCompare() {
  const [activeMode, setActiveMode] = useState('webvastgoed');
  const [simState, setSimState] = useState('idle'); // 'idle' | 'running' | 'done'
  const [elapsedMs, setElapsedMs] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runSimulation = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setSimState('running');
    setElapsedMs(0);
    const start = performance.now();
    const totalDuration = 3400;

    const tick = (now) => {
      const diff = Math.min(now - start, totalDuration);
      setElapsedMs(Math.round(diff));
      if (diff < totalDuration) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setSimState('done');
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const wvReady = simState === 'idle' || elapsedMs >= 380;
  const wpReady = simState === 'done' || elapsedMs >= 3250;
  const wvProgress = simState === 'idle' ? 100 : Math.min(100, Math.round((elapsedMs / 380) * 100));
  const wpProgress = simState === 'idle' ? 100 : Math.min(100, Math.round((elapsedMs / 3250) * 100));

  return (
    <section
      className="blueprint-surface"
      aria-labelledby="architecture-compare-heading"
      style={{
        color: '#F5EFE4',
        padding: 'clamp(4rem, 7vw, 6.25rem) 0',
        borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
      }}
    >
      <div className="container">
        {/* Section Header (Clean, no eyebrow pill) */}
        <Reveal variant="up">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.75rem',
            paddingBottom: '1.75rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <h2
              id="architecture-compare-heading"
              style={{
                color: '#F5EFE4',
                marginBottom: '0.7rem',
              }}
            >
              Zie hoe snel uw website echt kan zijn
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1.02rem', lineHeight: 1.68 }}>
              Trage WordPress-sites kosten u dagelijks bezoekers op mobiel. Start de test en zie direct het verschil met een maatwerk website.
            </p>
          </div>

          <button
            type="button"
            onClick={runSimulation}
            className="btn-primary"
            style={{ minWidth: '220px' }}
          >
            {simState === 'running' ? (
              <>
                <RotateCcw size={16} />
                <span className="tabular-nums">Bezig ({(elapsedMs / 1000).toFixed(1)}s)...</span>
              </>
            ) : simState === 'done' ? (
              <>
                <RotateCcw size={16} />
                <span>Simulatie opnieuw testen</span>
              </>
            ) : (
              <>
                <Play size={16} />
                <KineticText>Test laadsnelheid live</KineticText>
              </>
            )}
          </button>
        </div>
        </Reveal>

        {/* Main 2-Column Interactive Blueprint Panel */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2.25rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Live Side-by-Side Load Race Monitor */}
          <Reveal variant="up">
          <div
            className="spotlight-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(13, 21, 38, 0.94)',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              borderRadius: '12px',
              padding: 'clamp(1.5rem, 3vw, 2rem)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.5rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 600, color: '#F5EFE4' }}>
                Illustratieve mobiele laadsnelheid (4G)
              </h3>
              <span className="tabular-nums" style={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                {simState === 'idle' ? 'Klik op Test laadsnelheid' : `${(elapsedMs / 1000).toFixed(2)}s`}
              </span>
            </div>

            {/* Track 1: Webvastgoed */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.94rem', fontWeight: 600, color: '#F5EFE4', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={16} color="#C5A059" style={{ flexShrink: 0 }} />
                  Webvastgoed.nl (Maatwerk)
                </span>
                <span className="tabular-nums" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#C5A059', whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {simState === 'idle' ? '0,38 sec' : wvReady ? '0,38 sec, geladen' : `${(elapsedMs / 1000).toFixed(2)}s`}
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(148, 163, 184, 0.16)',
                  overflow: 'hidden',
                  marginBottom: '0.75rem',
                }}
              >
                <div
                  style={{
                    width: `${wvProgress}%`,
                    height: '100%',
                    backgroundColor: '#C5A059',
                    transition: simState === 'running' ? 'none' : 'width 0.35s ease',
                  }}
                />
              </div>
              <div
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(197, 160, 89, 0.25)',
                  backgroundColor: 'rgba(9, 14, 23, 0.85)',
                  fontSize: '0.84rem',
                  color: wvReady ? '#E2E8F0' : '#94A3B8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span>{wvReady ? 'Direct zichtbaar en direct klikbaar' : 'Pagina wordt direct geladen...'}</span>
                <span style={{ color: '#22C55E', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {wvReady ? 'Klaar' : '...'}
                </span>
              </div>
            </div>

            {/* Track 2: WordPress */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.94rem', fontWeight: 600, color: '#CBD5E1', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <AlertTriangle size={15} color="#94A3B8" style={{ flexShrink: 0 }} />
                  Standaard WordPress + 24 plugins
                </span>
                <span className="tabular-nums" style={{ fontSize: '0.88rem', fontWeight: 600, color: '#94A3B8', whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {simState === 'idle' ? '3,25 sec' : wpReady ? '3,25 sec, traag' : `${(elapsedMs / 1000).toFixed(2)}s`}
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(148, 163, 184, 0.16)',
                  overflow: 'hidden',
                  marginBottom: '0.75rem',
                }}
              >
                <div
                  style={{
                    width: `${wpProgress}%`,
                    height: '100%',
                    backgroundColor: '#64748B',
                    transition: simState === 'running' ? 'none' : 'width 0.35s ease',
                  }}
                />
              </div>
              <div
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  backgroundColor: 'rgba(9, 14, 23, 0.65)',
                  fontSize: '0.84rem',
                  color: '#94A3B8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span>
                  {simState === 'idle' || wpReady
                    ? 'Database-queries, pagebuilder CSS en losse scripts vertragen de eerste weergave'
                    : elapsedMs < 1400
                      ? 'Wachten op PHP server & SQL database...'
                      : 'Laden van 24 plugin-scripts & pagebuilder...'}
                </span>
                <span style={{ color: wpReady ? '#F59E0B' : '#94A3B8', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {simState === 'idle' || wpReady ? '+2,87s trager' : 'Laden...'}
                </span>
              </div>
            </div>

            <p style={{ marginTop: '1.25rem', fontSize: '0.78rem', color: '#94A3B8', lineHeight: 1.5 }}>
              * Indicatieve vergelijking op basis van gemiddelde mobiele laadtijden van reguliere WordPress-sites met pagebuilders ten opzichte van onze maatwerk pagina’s.
            </p>
          </div>
          </Reveal>

          {/* Right: Interactive Spec Switcher */}
          <Reveal variant="up" delay={90}>
            <div
              role="tablist"
              aria-label="Kies architectuur om te inspecteren"
              style={{
                display: 'inline-flex',
                border: '1px solid rgba(197, 160, 89, 0.32)',
                borderRadius: '8px',
                padding: '0.25rem',
                backgroundColor: 'rgba(13, 21, 38, 0.9)',
                marginBottom: '1.5rem',
              }}
            >
              {[
                { id: 'webvastgoed', label: 'Webvastgoed Maatwerk' },
                { id: 'wordpress', label: 'Traditionele WordPress' },
              ].map((tab) => {
                const selected = activeMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveMode(tab.id)}
                    style={{
                      padding: '0.55rem 1.05rem',
                      borderRadius: '6px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      backgroundColor: selected ? '#C5A059' : 'transparent',
                      color: selected ? '#090E17' : '#CBD5E1',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Clean Architectural Hairline Spec Rows (No boxed cards!) */}
            <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.18)' }}>
              {COMPARISON_ROWS.map((row, idx) => {
                const isWv = activeMode === 'webvastgoed';
                const val = isWv ? row.webvastgoed : row.wordpress;
                const pct = isWv ? row.wvPct : row.wpPct;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '1.1rem 0',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '1rem',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span style={{ fontSize: '0.92rem', color: '#CBD5E1', fontWeight: 500 }}>
                        {row.metric}
                      </span>
                      <span
                        className="tabular-nums"
                        style={{
                          fontSize: '0.96rem',
                          fontWeight: 700,
                          color: isWv ? '#C5A059' : '#94A3B8',
                          textAlign: 'right',
                        }}
                      >
                        {val}
                      </span>
                    </div>
                    <div style={{ height: '4px', backgroundColor: 'rgba(148, 163, 184, 0.14)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          backgroundColor: isWv ? '#C5A059' : '#64748B',
                          transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
              <Link to="/kennisbank/maatwerk-website-vs-wordpress" className="arch-link kinetic-trigger" style={{ fontSize: '0.94rem' }}>
                <KineticText>Lees de volledige technische vergelijking</KineticText>
                <DiagonalArrow size={15} color="#C5A059" />
              </Link>
              <Link to="/kennisbank/wordpress-website-vervangen-door-maatwerk" style={{ fontSize: '0.9rem', color: '#CBD5E1', textDecoration: 'underline' }}>
                Bestaande WordPress site vernieuwen?
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
