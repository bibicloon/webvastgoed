import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const PROJECT_OPTIONS = [
  {
    id: 'actie',
    label: 'Starter Website',
    sub: 'Tot 3 pagina’s (Portfolio Actie)',
    priceLabel: '€\u00A0300,-',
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
    priceLabel: 'Vanaf €\u00A0950,-',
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
    priceLabel: 'Vanaf €\u00A01.950,-',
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
    priceLabel: 'Vanaf €\u00A0300,-',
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
    price: '€\u00A049,- p/m',
    desc: 'Europese cloud hosting, SSL, dagelijkse back-ups & updates',
  },
  {
    id: 'onderhoud-content',
    label: 'Onderhoud & Content',
    price: '€\u00A089,- p/m',
    desc: 'Alles uit Basis + doorlopende tekst-, foto- & projectwijzigingen',
  },
  {
    id: 'eigen-hosting',
    label: 'Eigen Hosting',
    price: '€\u00A00,- p/m',
    desc: 'Oplevering op eigen server (eenmalige overdrachtstoeslag)',
  },
];

export default function PackageConfigurator() {
  const [selectedProject, setSelectedProject] = useState('bedrijfswebsite');
  const [selectedMaintenance, setSelectedMaintenance] = useState('onderhoud-content');

  const proj = PROJECT_OPTIONS.find((p) => p.id === selectedProject) || PROJECT_OPTIONS[1];
  const maint = MAINTENANCE_OPTIONS.find((m) => m.id === selectedMaintenance) || MAINTENANCE_OPTIONS[1];
  const targetParam = proj.contactParam || proj.id;

  return (
    <section
      aria-labelledby="configurator-heading"
      style={{
        marginBottom: '4rem',
        backgroundColor: '#0D1526',
        border: '1px solid rgba(197, 160, 89, 0.34)',
        borderRadius: '12px',
        padding: 'clamp(1.75rem, 4vw, 2.75rem)',
      }}
    >
      <div style={{ marginBottom: '2rem', paddingBottom: '1.35rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
        <h2 id="configurator-heading" style={{ color: '#F5EFE4', fontSize: 'clamp(1.45rem, 2.1vw, 2rem)', marginBottom: '0.45rem' }}>
          Stel uw website &amp; onderhoud samen
        </h2>
        <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.65 }}>
          Kies uw type project en gewenste onderhoudsvorm voor een directe, transparante prijsindicatie en oplevertijd.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '2.25rem',
          alignItems: 'start',
        }}
      >
        {/* Left: Interactive 2-Step Selection */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.85rem' }}>
          {/* Step 1 */}
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#C5A059', marginBottom: '0.85rem' }}>
              Wat wilt u laten bouwen of vernieuwen?
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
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
                      borderRadius: '8px',
                      border: active ? '1px solid #C5A059' : '1px solid rgba(148, 163, 184, 0.2)',
                      backgroundColor: active ? 'rgba(197, 160, 89, 0.14)' : '#090E17',
                      color: '#F5EFE4',
                    }}
                  >
                    <div style={{ fontSize: '0.94rem', fontWeight: 700, color: active ? '#C5A059' : '#F5EFE4', marginBottom: '0.2rem' }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#CBD5E1', lineHeight: 1.4 }}>
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#C5A059', marginBottom: '0.85rem' }}>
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
                      borderRadius: '8px',
                      border: active ? '1px solid #C5A059' : '1px solid rgba(148, 163, 184, 0.2)',
                      backgroundColor: active ? 'rgba(197, 160, 89, 0.14)' : '#090E17',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: active ? '#C5A059' : '#F5EFE4' }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#CBD5E1', marginTop: '0.15rem' }}>
                        {opt.desc}
                      </div>
                    </div>
                    <span className="tabular-nums" style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F5EFE4', whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {opt.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Price & Scope Readout */}
        <div
          style={{
            backgroundColor: '#090E17',
            border: '1px solid rgba(197, 160, 89, 0.35)',
            borderRadius: '10px',
            padding: 'clamp(1.5rem, 3vw, 2rem)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>
            Uw geselecteerde configuratie
          </div>
          <h3 style={{ fontSize: '1.45rem', color: '#F5EFE4', marginBottom: '1.25rem' }}>
            {proj.label} + {maint.label}
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              padding: '1.1rem 0',
              borderTop: '1px solid rgba(148, 163, 184, 0.16)',
              borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.25rem' }}>Bouwinvestering</div>
              <div className="font-serif tabular-nums" style={{ fontSize: '1.55rem', fontWeight: 700, color: '#C5A059', lineHeight: 1.15 }}>
                {proj.priceLabel}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#94A3B8', marginTop: '0.2rem' }}>{proj.priceNote}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.25rem' }}>Onderhoud &amp; levertijd</div>
              <div className="font-serif tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#F5EFE4', lineHeight: 1.2 }}>
                {maint.price}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#CBD5E1', marginTop: '0.25rem' }}>Live in {proj.timeline}</div>
            </div>
          </div>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.65rem' }}>
            {proj.includes.map((inc, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: '#E2E8F0', lineHeight: 1.5 }}>
                <Check size={16} color="#C5A059" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{inc}</span>
              </li>
            ))}
          </ul>

          <Link to={`/contact?pakket=${targetParam}`} className="btn-primary" style={{ width: '100%' }}>
            <span>Vrijblijvend voorstel aanvragen</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
