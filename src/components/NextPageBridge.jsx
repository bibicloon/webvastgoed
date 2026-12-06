import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BlueprintCrosshairs, DiagonalArrow, KineticText, handleSpotlightMove } from './MotionPrimitives';

const NEXT_ROUTE_MAP = {
  '/': {
    to: '/portfolio',
    eyebrow: 'Volgende pagina',
    title: 'Bekijk Live Portfolio & Cases',
    subtitle: 'OnPoint Koeriers, Smart Stops Europe en recente maatwerk webshops.',
  },
  '/portfolio': {
    to: '/investeringsplannen',
    eyebrow: 'Volgende pagina',
    title: 'Tarieven & Pakket-Keuzehulp',
    subtitle: 'Bereken direct uw investering vanaf € 300,- eenmalig zonder wurgcontracten.',
  },
  '/investeringsplannen': {
    to: '/digitale-groei',
    eyebrow: 'Volgende pagina',
    title: 'SEO & Organische Groei',
    subtitle: 'Structureel hoger in Google en AI-zoekmachines met schone Next.js techniek.',
  },
  '/digitale-groei': {
    to: '/over-ons',
    eyebrow: 'Volgende pagina',
    title: 'Over Webvastgoed & Werkwijze',
    subtitle: 'Maak kennis met Stefan en onze 3-stappen blauwdruk zonder kantooroverhead.',
  },
  '/over-ons': {
    to: '/contact',
    eyebrow: 'Volgende stap',
    title: 'Vrijblijvend Project Bespreken',
    subtitle: 'Ontvang vandaag nog een helder voorstel en vaste prijsafspraak.',
  },
  '/kennisbank': {
    to: '/investeringsplannen',
    eyebrow: 'Volgende stap',
    title: 'Tarieven & Pakket-Keuzehulp',
    subtitle: 'Vergelijk de € 300,- Starter Actie, Bedrijfswebsite en Maatwerk Webshop.',
  },
  '/faq': {
    to: '/contact',
    eyebrow: 'Nog een vraag?',
    title: 'Vrijblijvend Project Bespreken',
    subtitle: 'Stel uw vraag direct via WhatsApp of ons korte aanvraagformulier.',
  },
};

export default function NextPageBridge() {
  const { pathname } = useLocation();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const next = NEXT_ROUTE_MAP[cleanPath];

  if (!next) return null;

  return (
    <section
      aria-label="Volgende pagina verkennen"
      className="next-page-bridge"
      style={{
        backgroundColor: '#0C1322',
        borderTop: '1px solid rgba(197, 160, 89, 0.25)',
      }}
    >
      <div className="container">
        <Link
          to={next.to}
          className="next-page-card spotlight-card kinetic-trigger"
          data-cursor="Open pagina"
          onMouseMove={handleSpotlightMove}
        >
          <div className="next-page-main">
            <div>
              <h2 className="next-page-title">
                <KineticText>{next.title}</KineticText>
              </h2>
              <p className="next-page-subtitle">{next.subtitle}</p>
            </div>

            <span className="next-page-orb" aria-hidden="true">
              <DiagonalArrow size={22} color="#090E17" />
            </span>
          </div>

          <div className="next-page-footer">
            <span className="next-page-meta">{next.eyebrow}</span>
            <BlueprintCrosshairs count={3} />
          </div>

          <div className="next-page-bar" aria-hidden="true">
            <span className="next-page-bar-fill" />
          </div>
        </Link>
      </div>
    </section>
  );
}
