import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Globe,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  MessageCircle,
} from 'lucide-react';
import { Reveal, KineticText, DiagonalArrow, handleSpotlightMove } from './MotionPrimitives';

const SCAN_STEPS = [
  'Verbinding, HTTPS en serverreactie meten',
  'Mobiele 4G-laadtijd en pagina-opbouw analyseren',
  'Belangrijkste verbeterpunten samenstellen',
];

const QUICK_EXAMPLES = [
  { label: 'webvastgoed.nl', url: 'webvastgoed.nl' },
  { label: 'onpointkoeriers.nl', url: 'onpointkoeriers.nl' },
];

const SCORE_COLORS = {
  good: { stroke: '#4ADE80', text: '#86EFAC', bg: 'rgba(74, 222, 128, 0.10)', border: 'rgba(74, 222, 128, 0.28)' },
  warn: { stroke: '#C5A059', text: '#E7C882', bg: 'rgba(197, 160, 89, 0.12)', border: 'rgba(197, 160, 89, 0.34)' },
  slow: { stroke: '#F87171', text: '#FCA5A5', bg: 'rgba(248, 113, 113, 0.10)', border: 'rgba(248, 113, 113, 0.30)' },
};

function formatSeconds(ms) {
  if (ms == null || Number.isNaN(ms)) return 'n.v.t.';
  return `${(ms / 1000).toFixed(2).replace('.', ',')} sec`;
}

function formatTtfb(ms) {
  if (ms == null || Number.isNaN(ms)) return 'n.v.t.';
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(2).replace('.', ',')} sec`;
}

function ScoreRing({ score, tone }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const dashOffset = circumference - (clamped / 100) * circumference;
  const palette = SCORE_COLORS[tone] || SCORE_COLORS.warn;

  return (
    <div style={{ position: 'relative', width: '144px', height: '144px', flexShrink: 0 }}>
      <svg
        width="144"
        height="144"
        viewBox="0 0 144 144"
        role="img"
        aria-label={`Mobiele snelheidsscore ${clamped} van de 100`}
        style={{ transform: 'rotate(-90deg)', display: 'block' }}
      >
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="8"
        />
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke={palette.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <span
          className="font-serif tabular-nums"
          style={{
            fontSize: '2.35rem',
            lineHeight: 1,
            fontWeight: 700,
            color: '#F5EFE4',
          }}
        >
          {clamped}
        </span>
        <span
          className="tabular-nums"
          style={{
            fontSize: '0.76rem',
            color: '#94A3B8',
            marginTop: '0.28rem',
            letterSpacing: '0.04em',
          }}
        >
          van 100
        </span>
      </div>
    </div>
  );
}

export default function LiveSpeedCheck() {
  const [urlInput, setUrlInput] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [activeStep, setActiveStep] = useState(0);
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    if (status !== 'loading') return undefined;
    setActiveStep(0);
    const t1 = setTimeout(() => setActiveStep(1), 1600);
    const t2 = setTimeout(() => setActiveStep(2), 4500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [status]);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const runCheck = async (targetRaw) => {
    const cleaned = String(targetRaw ?? urlInput).trim();
    if (!cleaned) {
      setStatus('error');
      setErrorMessage('Vul eerst uw domeinnaam in, bijvoorbeeld uwbedrijf.nl.');
      inputRef.current?.focus();
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setUrlInput(cleaned);
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(`/api/speed-check?url=${encodeURIComponent(cleaned)}`, {
        method: 'GET',
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.error) {
        setStatus('error');
        setErrorMessage(
          data?.error || 'De website kon niet worden gecontroleerd. Probeer het over een moment opnieuw.'
        );
        return;
      }

      setResult(data);
      setStatus('success');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setStatus('error');
      setErrorMessage('De verbinding werd onderbroken tijdens het scannen. Probeer het opnieuw.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCheck(urlInput);
  };

  const handleReset = () => {
    setStatus('idle');
    setResult(null);
    setErrorMessage('');
    setUrlInput('');
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const tonePalette = result ? SCORE_COLORS[result.verdict?.tone] || SCORE_COLORS.warn : SCORE_COLORS.warn;
  const testedLcpSec = result?.metrics?.lcpMs ? Math.max(0.4, result.metrics.lcpMs / 1000) : null;
  const maxBarSec = testedLcpSec ? Math.max(4.5, testedLcpSec * 1.12) : 4.5;
  const testedBarPct = testedLcpSec ? Math.min(100, Math.max(12, Math.round((testedLcpSec / maxBarSec) * 100))) : 50;
  const wvBarPct = Math.max(8, Math.round((0.4 / maxBarSec) * 100));

  const contactHref = result
    ? `/contact?pakket=vernieuwen&site=${encodeURIComponent(result.domain)}&score=${encodeURIComponent(result.performanceScore)}`
    : '/contact?pakket=actie';

  const whatsappHref = result
    ? `https://wa.me/31630037257?text=${encodeURIComponent(
        `Hoi Stefan, ik heb net ${result.domain} getest op webvastgoed.nl (mobiele score: ${result.performanceScore}/100, laadtijd circa ${formatSeconds(result.metrics?.lcpMs)}). Kun je er eens 60 seconden naar kijken?`
      )}`
    : 'https://wa.me/31630037257';

  return (
    <section
      id="snelheidscheck"
      aria-labelledby="live-speed-check-heading"
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        padding: 'clamp(4rem, 7vw, 6.25rem) 0',
        borderBottom: '1px solid rgba(197, 160, 89, 0.22)',
      }}
    >
      <div className="container">
        <Reveal variant="up">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              paddingBottom: '1.75rem',
              borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            }}
          >
            <div style={{ maxWidth: '660px' }}>
              <h2
                id="live-speed-check-heading"
                style={{
                  color: '#F5EFE4',
                  marginBottom: '0.7rem',
                }}
              >
                Test uw eigen website live op mobiel (4G)
              </h2>
              <p style={{ color: '#CBD5E1', fontSize: '1.02rem', lineHeight: 1.68 }}>
                Vul uw domeinnaam in voor een directe technische scan van uw huidige website. U ziet direct uw mobiele laadtijd, Google SEO-basis en concrete verbeterpunten.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem' }}>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8', marginRight: '0.2rem' }}>
                Direct testen:
              </span>
              {QUICK_EXAMPLES.map((example) => (
                <button
                  key={example.url}
                  type="button"
                  disabled={status === 'loading'}
                  onClick={() => runCheck(example.url)}
                  className="speed-chip"
                >
                  {example.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal variant="up">
          <div
            className="spotlight-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(13, 21, 38, 0.94)',
              border: '1px solid rgba(197, 160, 89, 0.30)',
              borderRadius: '12px',
              padding: 'clamp(1.4rem, 3.2vw, 2.4rem)',
            }}
          >
            {/* Input Form */}
            <form onSubmit={handleSubmit} className="speed-check-form" noValidate>
              <label htmlFor="speed-check-url" className="sr-only">
                Website-URL om te testen
              </label>
              <div className="speed-input-wrap">
                <Globe size={18} color="#C5A059" aria-hidden="true" style={{ flexShrink: 0 }} />
                <span className="speed-input-prefix" aria-hidden="true">
                  https://
                </span>
                <input
                  ref={inputRef}
                  id="speed-check-url"
                  name="url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  spellCheck="false"
                  placeholder="uwbedrijf.nl"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  disabled={status === 'loading'}
                  className="speed-input-field"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary kinetic-trigger"
                style={{ minWidth: '210px', opacity: status === 'loading' ? 0.8 : 1 }}
              >
                <Activity size={16} aria-hidden="true" />
                <KineticText>
                  {status === 'loading' ? 'Bezig met scannen...' : 'Scan mijn website'}
                </KineticText>
              </button>
            </form>

            {/* Idle Helper Strip */}
            {status === 'idle' && (
              <div
                style={{
                  marginTop: '1.35rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  fontSize: '0.88rem',
                  color: '#94A3B8',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Smartphone size={15} color="#C5A059" aria-hidden="true" /> Mobiele 4G-meting
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <ShieldCheck size={15} color="#C5A059" aria-hidden="true" /> HTTPS, platform &amp; SEO-check
                  </span>
                </div>
                <span>Gratis en direct resultaat zonder e-mailadres</span>
              </div>
            )}

            {/* Error State */}
            {status === 'error' && (
              <div
                role="alert"
                style={{
                  marginTop: '1.35rem',
                  padding: '1rem 1.2rem',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(248, 113, 113, 0.08)',
                  border: '1px solid rgba(248, 113, 113, 0.30)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  color: '#FECACA',
                  fontSize: '0.94rem',
                  lineHeight: 1.55,
                }}
              >
                <AlertTriangle size={18} color="#F87171" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Live Loading State */}
            {status === 'loading' && (
              <div
                aria-live="polite"
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    color: '#CBD5E1',
                  }}
                >
                  <span>Live analyse van {urlInput.replace(/^https?:\/\//i, '')}</span>
                  <span style={{ color: '#C5A059', fontWeight: 600 }}>Gemiddeld 5 tot 12 sec</span>
                </div>

                <div
                  style={{
                    height: '4px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(148, 163, 184, 0.16)',
                    overflow: 'hidden',
                    marginBottom: '1.35rem',
                  }}
                >
                  <div className="speed-loading-bar" />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.85rem',
                  }}
                >
                  {SCAN_STEPS.map((step, idx) => {
                    const done = idx < activeStep;
                    const current = idx === activeStep;
                    return (
                      <div
                        key={step}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          fontSize: '0.86rem',
                          color: done || current ? '#F5EFE4' : '#64748B',
                          transition: 'color 0.3s ease',
                        }}
                      >
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            flexShrink: 0,
                            backgroundColor: done
                              ? '#4ADE80'
                              : current
                                ? '#C5A059'
                                : 'rgba(148, 163, 184, 0.25)',
                          }}
                        />
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Live Results */}
            {status === 'success' && result && (
              <div
                aria-live="polite"
                style={{
                  marginTop: '1.85rem',
                  paddingTop: '1.85rem',
                  borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                }}
              >
                <div className="speed-check-results-grid">
                  {/* Left: Focal Score & 4G Comparison */}
                  <div
                    style={{
                      backgroundColor: '#090E17',
                      border: '1px solid rgba(197, 160, 89, 0.24)',
                      borderRadius: '10px',
                      padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1.5rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '1.35rem',
                      }}
                    >
                      <ScoreRing score={result.performanceScore} tone={result.verdict?.tone} />

                      <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.28rem 0.65rem',
                            borderRadius: '4px',
                            backgroundColor: tonePalette.bg,
                            border: `1px solid ${tonePalette.border}`,
                            color: tonePalette.text,
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            marginBottom: '0.65rem',
                          }}
                        >
                          {result.domain}
                        </div>

                        <h3 style={{ color: '#F5EFE4', fontSize: '1.28rem', marginBottom: '0.45rem' }}>
                          {result.verdict?.label}
                        </h3>
                        <p style={{ color: '#CBD5E1', fontSize: '0.92rem', lineHeight: 1.62 }}>
                          {result.verdict?.summary}
                        </p>
                      </div>
                    </div>

                    {/* Visual 4G Load Comparison Bar */}
                    <div
                      style={{
                        paddingTop: '1.25rem',
                        borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.84rem',
                            marginBottom: '0.35rem',
                          }}
                        >
                          <span style={{ color: '#CBD5E1', fontWeight: 500 }}>{result.domain} (gemeten)</span>
                          <span className="tabular-nums" style={{ color: tonePalette.text, fontWeight: 600 }}>
                            {formatSeconds(result.metrics?.lcpMs)}
                          </span>
                        </div>
                        <div
                          style={{
                            height: '7px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(148, 163, 184, 0.14)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${testedBarPct}%`,
                              backgroundColor: tonePalette.stroke,
                              borderRadius: '4px',
                              transition: 'width 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.84rem',
                            marginBottom: '0.35rem',
                          }}
                        >
                          <span style={{ color: '#F5EFE4', fontWeight: 500 }}>Webvastgoed.nl maatwerk</span>
                          <span className="tabular-nums" style={{ color: '#C5A059', fontWeight: 600 }}>
                            &lt; 0,50 sec
                          </span>
                        </div>
                        <div
                          style={{
                            height: '7px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(148, 163, 184, 0.14)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${wvBarPct}%`,
                              backgroundColor: '#C5A059',
                              borderRadius: '4px',
                            }}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.78rem',
                          color: '#94A3B8',
                          paddingTop: '0.25rem',
                        }}
                      >
                        <span>Platform: {result.platform}</span>
                        <span>{result.sourceLabel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Telemetry Hairline Grid + Top 3 Bottlenecks */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="speed-metrics-grid">
                      <div className="speed-metric-cell">
                        <span className="speed-metric-label">Mobiele laadtijd (4G)</span>
                        <span className="speed-metric-value tabular-nums" style={{ color: tonePalette.text }}>
                          {formatSeconds(result.metrics?.lcpMs)}
                        </span>
                      </div>
                      <div className="speed-metric-cell">
                        <span className="speed-metric-label">Serverreactie (TTFB)</span>
                        <span className="speed-metric-value tabular-nums">
                          {formatTtfb(result.metrics?.ttfbMs)}
                        </span>
                      </div>
                      <div className="speed-metric-cell">
                        <span className="speed-metric-label">Google SEO basis</span>
                        <span className="speed-metric-value tabular-nums">
                          {result.seoScore != null ? `${result.seoScore} / 100` : 'n.v.t.'}
                        </span>
                      </div>
                      <div className="speed-metric-cell">
                        <span className="speed-metric-label">Beveiliging &amp; HTTPS</span>
                        <span
                          className="speed-metric-value"
                          style={{ color: result.metrics?.isHttps ? '#86EFAC' : '#FCA5A5' }}
                        >
                          {result.metrics?.isHttps ? 'Actief (SSL)' : 'Geen HTTPS'}
                        </span>
                      </div>
                    </div>

                    {/* Top Bottlenecks */}
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          color: '#F5EFE4',
                          marginBottom: '0.85rem',
                        }}
                      >
                        Belangrijkste bevindingen voor {result.domain}
                      </h3>

                      <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.16)' }}>
                        {result.opportunities.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              padding: '0.9rem 0',
                              borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.75rem',
                            }}
                          >
                            {item.severity === 'good' ? (
                              <CheckCircle2 size={17} color="#4ADE80" style={{ flexShrink: 0, marginTop: '3px' }} />
                            ) : (
                              <AlertTriangle
                                size={17}
                                color={item.severity === 'high' ? '#F87171' : '#C5A059'}
                                style={{ flexShrink: 0, marginTop: '3px' }}
                              />
                            )}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'baseline',
                                  justifyContent: 'space-between',
                                  gap: '0.5rem',
                                  marginBottom: '0.22rem',
                                }}
                              >
                                <span style={{ fontSize: '0.94rem', fontWeight: 600, color: '#F5EFE4' }}>
                                  {item.title}
                                </span>
                                {item.impact && (
                                  <span
                                    className="tabular-nums"
                                    style={{ fontSize: '0.78rem', color: '#C5A059', fontWeight: 600 }}
                                  >
                                    {item.impact}
                                  </span>
                                )}
                              </div>
                              <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: 1.58 }}>
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div
                  style={{
                    marginTop: '1.75rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <p style={{ fontSize: '0.92rem', color: '#CBD5E1', maxWidth: '52ch' }}>
                    {result.verdict?.tone === 'good'
                      ? `De technische snelheid van ${result.domain} staat al sterk. Wilt u dat ik 60 seconden meekijk naar uw ontwerp, SEO-structuur en conversie?`
                      : `Wilt u weten hoe ${result.domain} binnen 7 dagen ruim onder de seconde laadt? Ik kijk er gratis 60 seconden met u naar.`}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                    <Link to={contactHref} className="btn-primary kinetic-trigger">
                      <KineticText>Gratis 60-sec advies aanvragen</KineticText>
                      <DiagonalArrow size={16} color="#090E17" />
                    </Link>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary kinetic-trigger"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <KineticText>Deel via WhatsApp</KineticText>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: '#94A3B8',
                        fontSize: '0.86rem',
                        fontWeight: 500,
                        padding: '0.5rem 0.65rem',
                      }}
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Andere site testen</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
