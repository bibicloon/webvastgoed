import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { KineticText, DiagonalArrow } from './MotionPrimitives';

const PROJECT_OPTIONS = [
  {
    id: 'actie',
    label: 'Starter Website',
    sub: 'Tot 3 pagina’s (Portfolio Actie)',
    pricePrefix: '',
    priceValue: 300,
    priceNote: 'eenmalig excl. btw',
    timeline: '5 tot 7 werkdagen',
    includes: [
      'Uniek maatwerk ontwerp tot max. 3 pagina’s',
      'Volledig responsive voor mobiel, tablet & desktop',
      'Contactformulier, WhatsApp knop & basis Google SEO',
    ],
  },
  {
    id: 'bedrijfswebsite',
    label: 'Bedrijfswebsite',
    sub: 'Tot 8 pagina’s incl. uitgebreide SEO',
    pricePrefix: 'Vanaf ',
    priceValue: 950,
    priceNote: 'eenmalig excl. btw',
    timeline: '5 tot 10 werkdagen',
    includes: [
      'Uitgebreide maatwerk website tot 8 pagina’s',
      'Snelle maatwerk techniek (React & Next.js) + Google SEO',
      'Conversiegerichte diensten-, case- & offertepagina’s',
    ],
  },
  {
    id: 'webshop',
    label: 'Maatwerk Webshop',
    sub: 'Tot 50 producten incl. iDEAL',
    pricePrefix: 'Vanaf ',
    priceValue: 1950,
    priceNote: 'eenmalig excl. btw',
    timeline: '10 tot 15 werkdagen',
    includes: [
      'Luxe maatwerk webshop tot 50 producten',
      'Directe koppeling met iDEAL, Bancontact & Apple Pay',
      'Snelle mobiele checkout zonder trage plugins',
    ],
  },
  {
    id: 'vernieuwen',
    label: 'Bestaande Site Vernieuwen',
    sub: 'Zonder downtime & SEO behoud',
    pricePrefix: 'Vanaf ',
    priceValue: 300,
    priceNote: 'eenmalig excl. btw (tot 3 pag.)',
    timeline: '5 tot 10 werkdagen',
    contactParam: 'bedrijfswebsite',
    includes: [
      'Nieuwe site gebouwd naast uw oude website (0 sec offline)',
      'Behoud van uw domeinnaam, zakelijke e-mail & 301 SEO redirects',
      'Van trage WordPress/Wix naar direct ladend React maatwerk',
    ],
  },
];

const MAINTENANCE_OPTIONS = [
  {
    id: 'onderhoud-basis',
    label: 'Onderhoud Basis',
    priceValue: 49,
    desc: 'Europese cloud hosting, SSL, dagelijkse back-ups & updates',
  },
  {
    id: 'onderhoud-content',
    label: 'Onderhoud & Content',
    priceValue: 89,
    desc: 'Alles uit Basis + doorlopende tekst-, foto- & projectwijzigingen',
  },
  {
    id: 'eigen-hosting',
    label: 'Eigen Hosting',
    priceValue: 0,
    desc: 'Oplevering op eigen server (eenmalige overdrachtstoeslag)',
  },
];

const formatDutchNumber = (num) =>
  String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const formatBuildPrice = (prefix, value) => `${prefix}€\u00A0${formatDutchNumber(value)},-`;
const formatMaintPrice = (value) => `€\u00A0${Math.round(value)},- p/m`;

export default function PackageConfigurator() {
  const [selectedProject, setSelectedProject] = useState('bedrijfswebsite');
  const [selectedMaintenance, setSelectedMaintenance] = useState('onderhoud-content');

  const proj = PROJECT_OPTIONS.find((p) => p.id === selectedProject) || PROJECT_OPTIONS[1];
  const maint = MAINTENANCE_OPTIONS.find((m) => m.id === selectedMaintenance) || MAINTENANCE_OPTIONS[1];
  const targetParam = proj.contactParam || proj.id;

  const priceRef = useRef(null);
  const maintRef = useRef(null);
  const prevValuesRef = useRef({
    mounted: false,
    build: proj.priceValue,
    maint: maint.priceValue,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prev = prevValuesRef.current;

    if (!prev.mounted) {
      prev.mounted = true;
      prev.build = proj.priceValue;
      prev.maint = maint.priceValue;
      return undefined;
    }

    const fromBuild = prev.build;
    const toBuild = proj.priceValue;
    const fromMaint = prev.maint;
    const toMaint = maint.priceValue;

    prev.build = toBuild;
    prev.maint = toMaint;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (priceRef.current) {
        priceRef.current.textContent = formatBuildPrice(proj.pricePrefix, toBuild);
      }
      if (maintRef.current) {
        maintRef.current.textContent = formatMaintPrice(toMaint);
      }
      return undefined;
    }

    let rafId = 0;
    const durationMs = 360;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);

      if (priceRef.current) {
        const curBuild = fromBuild + (toBuild - fromBuild) * eased;
        priceRef.current.textContent = formatBuildPrice(proj.pricePrefix, curBuild);
      }
      if (maintRef.current) {
        const curMaint = fromMaint + (toMaint - fromMaint) * eased;
        maintRef.current.textContent = formatMaintPrice(curMaint);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [proj.priceValue, proj.pricePrefix, maint.priceValue]);

  return (
    <section aria-labelledby="configurator-heading">
      <div className="sp-section-head">
        <h2 id="configurator-heading" style={{ color: '#F5EFE4' }}>
          Stel uw website &amp; onderhoud samen
        </h2>
        <p>
          Kies uw type project en gewenste onderhoudsvorm voor een directe, transparante prijsindicatie en oplevertijd.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 'clamp(1.75rem, 3.5vw, 3rem)',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'rgba(245, 239, 228, 0.88)', marginBottom: '0.85rem' }}>
              Wat wilt u laten bouwen of vernieuwen?
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.75rem' }}>
              {PROJECT_OPTIONS.map((opt) => {
                const active = selectedProject === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedProject(opt.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.95rem 1.05rem',
                      borderRadius: '10px',
                      border: active ? '1px solid rgba(197, 160, 89, 0.72)' : '1px solid rgba(245, 239, 228, 0.14)',
                      backgroundColor: active ? 'rgba(197, 160, 89, 0.1)' : '#10192D',
                      color: '#F5EFE4',
                    }}
                  >
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: active ? '#C5A059' : '#F5EFE4', marginBottom: '0.2rem' }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.7)', lineHeight: 1.4 }}>
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'rgba(245, 239, 228, 0.88)', marginBottom: '0.85rem' }}>
              Kies uw gewenste hosting &amp; onderhoud (losgekoppeld)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {MAINTENANCE_OPTIONS.map((opt) => {
                const active = selectedMaintenance === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedMaintenance(opt.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.9rem 1.1rem',
                      borderRadius: '10px',
                      border: active ? '1px solid rgba(197, 160, 89, 0.72)' : '1px solid rgba(245, 239, 228, 0.14)',
                      backgroundColor: active ? 'rgba(197, 160, 89, 0.1)' : '#10192D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 600, color: active ? '#C5A059' : '#F5EFE4' }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.7)', marginTop: '0.15rem' }}>
                        {opt.desc}
                      </div>
                    </div>
                    <span className="tabular-nums" style={{ fontSize: '0.92rem', fontWeight: 600, color: '#F5EFE4', whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {formatMaintPrice(opt.priceValue)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="sp-surface">
          <div style={{ fontSize: '0.84rem', fontWeight: 500, color: 'rgba(245, 239, 228, 0.68)', marginBottom: '0.35rem' }}>
            Uw geselecteerde configuratie
          </div>
          <h3 style={{ fontSize: '1.48rem', color: '#F5EFE4', marginBottom: '1.25rem' }}>
            {proj.label} + {maint.label}
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              padding: '1.15rem 0',
              borderTop: '1px solid rgba(245, 239, 228, 0.12)',
              borderBottom: '1px solid rgba(245, 239, 228, 0.12)',
              marginBottom: '1.35rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(245, 239, 228, 0.68)', marginBottom: '0.25rem' }}>
                Bouwinvestering
              </div>
              <div ref={priceRef} className="font-serif tabular-nums" style={{ fontSize: 'clamp(1.45rem, 2.1vw, 1.78rem)', fontWeight: 500, color: '#F5EFE4', lineHeight: 1.15 }}>
                {formatBuildPrice(proj.pricePrefix, proj.priceValue)}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(245, 239, 228, 0.66)', marginTop: '0.25rem' }}>
                {proj.priceNote}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(245, 239, 228, 0.68)', marginBottom: '0.25rem' }}>
                Onderhoud en levertijd
              </div>
              <div ref={maintRef} className="font-serif tabular-nums" style={{ fontSize: 'clamp(1.3rem, 1.8vw, 1.52rem)', fontWeight: 500, color: '#F5EFE4', lineHeight: 1.2 }}>
                {formatMaintPrice(maint.priceValue)}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(245, 239, 228, 0.72)', marginTop: '0.25rem' }}>
                Live in {proj.timeline}
              </div>
            </div>
          </div>

          <ul key={proj.id} className="sp-config-fade" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem' }}>
            {proj.includes.map((inc, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.84)', lineHeight: 1.5 }}>
                <Check size={16} color="rgba(245, 239, 228, 0.72)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{inc}</span>
              </li>
            ))}
          </ul>

          <Link to={`/contact?pakket=${targetParam}`} className="btn-primary kinetic-trigger" style={{ width: '100%' }}>
            <KineticText>Vrijblijvend voorstel aanvragen</KineticText>
            <DiagonalArrow size={16} color="#090E17" />
          </Link>
        </div>
      </div>
    </section>
  );
}
