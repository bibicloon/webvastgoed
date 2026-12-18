import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DiagonalArrow, KineticText } from './MotionPrimitives';

const SITE_TYPES = [
  {
    id: 'starter',
    label: 'Starter website (tot 3 pagina’s)',
    wvBuild: 300,
    wpBuild: 1450,
    pakket: 'actie',
  },
  {
    id: 'bedrijfswebsite',
    label: 'Bedrijfswebsite (tot 8 pagina’s)',
    wvBuild: 950,
    wpBuild: 3200,
    pakket: 'bedrijfswebsite',
  },
  {
    id: 'webshop',
    label: 'Maatwerk webshop (tot 50 prod.)',
    wvBuild: 1950,
    wpBuild: 4800,
    pakket: 'webshop',
  },
];

const WP_MONTHLY_OPTIONS = [
  { id: 'basis', label: '€ 65,- p/m (basis hosting & updates)', monthly: 65, yearlyRepair: 250 },
  { id: 'gemiddeld', label: '€ 115,- p/m (gemiddeld bureau)', monthly: 115, yearlyRepair: 400 },
  { id: 'uitgebreid', label: '€ 175,- p/m (webshop / uitgebreid)', monthly: 175, yearlyRepair: 650 },
];

const WV_MONTHLY_OPTIONS = [
  { id: 'zelf', label: 'Eigen hosting (€ 0,- p/m)', monthly: 0 },
  { id: 'basis', label: 'Onderhoud Basis (€ 49,- p/m)', monthly: 49 },
  { id: 'content', label: 'Onderhoud & Content (€ 89,- p/m)', monthly: 89 },
];

function formatEuro(amount) {
  return `€\u00A0${amount.toLocaleString('nl-NL')},-`;
}

export default function WordPressCostComparator() {
  const [siteTypeId, setSiteTypeId] = useState('bedrijfswebsite');
  const [wpOptionId, setWpOptionId] = useState('gemiddeld');
  const [wvOptionId, setWvOptionId] = useState('basis');

  const selectedSite = SITE_TYPES.find((s) => s.id === siteTypeId) || SITE_TYPES[1];
  const selectedWp = WP_MONTHLY_OPTIONS.find((w) => w.id === wpOptionId) || WP_MONTHLY_OPTIONS[1];
  const selectedWv = WV_MONTHLY_OPTIONS.find((v) => v.id === wvOptionId) || WV_MONTHLY_OPTIONS[1];

  const wp36Months = selectedWp.monthly * 36;
  const wpRepairs3Y = selectedWp.yearlyRepair * 3;
  const wpTotal3Y = selectedSite.wpBuild + wp36Months + wpRepairs3Y;

  const wv36Months = selectedWv.monthly * 36;
  const wvTotal3Y = selectedSite.wvBuild + wv36Months;

  const savings3Y = wpTotal3Y - wvTotal3Y;
  const wvBarPercent = Math.max(18, Math.min(100, Math.round((wvTotal3Y / wpTotal3Y) * 100)));

  return (
    <section
      aria-label="3-jaars kostenvergelijker WordPress versus maatwerk"
      style={{
        marginTop: '2.75rem',
        marginBottom: '2.5rem',
        borderRadius: '14px',
        backgroundColor: '#090E17',
        border: '1px solid rgba(197, 160, 89, 0.35)',
        padding: 'clamp(1.5rem, 3vw, 2.35rem)',
        color: '#F5EFE4',
        boxShadow: '0 24px 60px rgba(9, 14, 23, 0.22)',
      }}
    >
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#C5A059', marginBottom: '0.4rem' }}>
          Interactieve 3-jaars kostenvergelijker (36 maanden)
        </div>
        <h3 style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.9vw, 1.8rem)', color: '#F5EFE4', margin: '0 0 0.5rem 0', lineHeight: 1.22 }}>
          Wat kost WordPress over 3 jaar ten opzichte van maatwerk?
        </h3>
        <p style={{ fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.76)', lineHeight: 1.6, margin: 0, maxWidth: '680px' }}>
          Kies uw type website en maandelijks onderhoud om de totale 3-jaars investering direct te vergelijken.
        </p>
      </div>

      {/* Interactive Controls Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: '1.35rem',
          marginBottom: '2rem',
        }}
      >
        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#CBD5E1', marginBottom: '0.55rem' }}>
            1. Type website
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {SITE_TYPES.map((item) => {
              const active = item.id === siteTypeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSiteTypeId(item.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.65rem 0.9rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? 'rgba(197, 160, 89, 0.16)' : '#101829',
                    color: active ? '#F5EFE4' : '#CBD5E1',
                    border: active ? '1px solid #C5A059' : '1px solid rgba(245, 239, 228, 0.14)',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#CBD5E1', marginBottom: '0.55rem' }}>
            2. Traditioneel WordPress beheer
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {WP_MONTHLY_OPTIONS.map((item) => {
              const active = item.id === wpOptionId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setWpOptionId(item.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.65rem 0.9rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? 'rgba(197, 160, 89, 0.16)' : '#101829',
                    color: active ? '#F5EFE4' : '#CBD5E1',
                    border: active ? '1px solid #C5A059' : '1px solid rgba(245, 239, 228, 0.14)',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#CBD5E1', marginBottom: '0.55rem' }}>
            3. Onderhoud bij Webvastgoed.nl
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {WV_MONTHLY_OPTIONS.map((item) => {
              const active = item.id === wvOptionId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setWvOptionId(item.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.65rem 0.9rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? 'rgba(197, 160, 89, 0.16)' : '#101829',
                    color: active ? '#F5EFE4' : '#CBD5E1',
                    border: active ? '1px solid #C5A059' : '1px solid rgba(245, 239, 228, 0.14)',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live 3-Year Results Breakdown */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
          gap: '1.35rem',
          padding: '1.4rem',
          borderRadius: '10px',
          backgroundColor: '#0E1525',
          border: '1px solid rgba(245, 239, 228, 0.1)',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#CBD5E1', fontWeight: 600 }}>Traditionele WordPress-site</span>
            <span className="font-serif tabular-nums" style={{ fontSize: '1.45rem', color: '#F5EFE4', fontWeight: 600 }}>
              {formatEuro(wpTotal3Y)}
            </span>
          </div>
          <div style={{ width: '100%', height: '10px', borderRadius: '999px', backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: '0.75rem' }}>
            <div style={{ width: '100%', height: '100%', backgroundColor: '#64748B', borderRadius: '999px' }} />
          </div>
          <div style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.55 }}>
            Eenmalige bouw ({formatEuro(selectedSite.wpBuild)}) + 36 maanden beheer ({formatEuro(wp36Months)}) + plugin- en herstelwerk ({formatEuro(wpRepairs3Y)})
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#C5A059', fontWeight: 700 }}>Webvastgoed.nl maatwerk</span>
            <span className="font-serif tabular-nums" style={{ fontSize: '1.45rem', color: '#F5D97E', fontWeight: 700 }}>
              {formatEuro(wvTotal3Y)}
            </span>
          </div>
          <div style={{ width: '100%', height: '10px', borderRadius: '999px', backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: '0.75rem' }}>
            <div
              style={{
                width: `${wvBarPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #C5A059, #E5C37C)',
                borderRadius: '999px',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          <div style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: 1.55 }}>
            Vaste eenmalige bouw ({formatEuro(selectedSite.wvBuild)}) + 36 maanden gekozen onderhoud ({formatEuro(wv36Months)}) + € 0,- PHP-herstelwerk
          </div>
        </div>
      </div>

      {/* Savings Banner & Action */}
      <div
        style={{
          marginTop: '1.35rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F5EFE4' }}>
            {savings3Y > 0
              ? `Verschil over 3 jaar: ${formatEuro(savings3Y)} in uw voordeel`
              : 'Vaste kosten zonder verplichte plugin-licenties'}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '0.2rem' }}>
            Indicatief rekenvoorbeeld op basis van gangbare Nederlandse bureau- en onderhoudstarieven (excl. btw). Uw exacte situatie bespreken we vooraf vrijblijvend.
          </div>
        </div>

        <Link to={`/contact?pakket=${selectedSite.pakket}`} className="btn-primary kinetic-trigger">
          <KineticText>Vraag vrijblijvend voorstel aan</KineticText>
          <DiagonalArrow size={16} color="#090E17" />
        </Link>
      </div>
    </section>
  );
}
