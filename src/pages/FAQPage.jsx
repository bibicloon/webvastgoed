import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Reveal, handleSpotlightMove } from '../components/MotionPrimitives';
import { WHATSAPP_URL } from '../components/WhatsAppButton';
import { KENNISBANK_ARTICLES } from '../data/kennisbankArticles';

export default function FAQPage() {
  const faqData = [
    {
      question: 'Waarom werken jullie niet met WordPress of PHP templates?',
      answer: 'De meeste goedkope aanbieders gebruiken standaard WordPress thema’s met tientallen PHP plugins. Als een plugin veroudert, wordt uw site traag of kwetsbaar voor hackers. Wij bouwen al onze websites vanaf de basis op met moderne React en Next.js software. Dat betekent: geen kwetsbare PHP databases, directe laadtijden en een 100% uniek ontwerp.',
    },
    {
      question: 'Wat houdt de tijdelijke Portfolio Actie van € 300,- in?',
      answer: 'Wij zijn overgestapt op de nieuwste generatie ontwikkeltools en breiden ons portfolio graag verder uit met uiteenlopende branches. Daarom bouwen wij tijdelijk een complete, professionele maatwerk website tot maximaal 3 pagina’s (bijv. Home, Diensten en Contact) voor eenmalig € 300,- excl. btw.',
    },
    {
      question: 'Wat kost een uitgebreide bedrijfswebsite of maatwerk webshop?',
      answer: 'Voor een uitgebreide maatwerk bedrijfswebsite (tot 8 pagina’s) hanteren wij een helder eenmalig tarief vanaf € 950,- excl. btw. Een complete maatwerk webshop (tot 50 producten, inclusief iDEAL en Bancontact) bouwen wij vanaf € 1.950,- eenmalig. Voor grote platforms of specifieke maatwerkmodules (zoals Smart Stops Europe) maken wij vooraf een vaste offerte op aanvraag.',
    },
    {
      question: 'Hoe werken hosting, onderhoud en aanpassingen na oplevering?',
      answer: 'Wij hebben het onderhoud losgekoppeld van de bouwtarieven zodat u vooraf precies weet wat de bouw kost. Na oplevering kunt u kiezen uit twee optionele pakketten: Onderhoud Basis (€ 49,- p/m voor snelle Europese cloud hosting, SSL, dagelijkse back-ups en technische updates) of Onderhoud & Content (€ 89,- p/m inclusief doorlopende tekst- en fotowijzigingen en nieuwe projecten of producten plaatsen). Wilt u geen onderhoud bij ons? Dan leveren wij de website op uw eigen hosting op tegen een eenmalige overdrachtstoeslag, zonder doorlopende support.',
    },
    {
      question: 'Kunnen jullie ook een maatwerk webshop met iDEAL bouwen?',
      answer: 'Ja. Wij bouwen maatwerk webshops (zoals Pastry Company) die direct laden op smartphone, tablet en desktop. Uw klanten rekenen vlot af via iDEAL, Bancontact of creditcard. Beschikbaar vanaf een eenmalige investering van € 1.950,-.',
    },
    {
      question: 'Bouwen jullie ook websites voor transportbedrijven, koeriers en bouwbedrijven?',
      answer: 'Ja, wij hebben ruime ervaring met zowel de transport en logistieke sector (zoals OnPoint Koeriers) als de bouw en afbouwsector (zoals Brökling Afbouw & Montage). Wij zorgen voor directe bel en offerteknoppen, overzichtelijke projectgalerijen en lokale Google vindbaarheid.',
    },
    {
      question: 'Hoe zorgen jullie ervoor dat mijn website hoog in Google komt?',
      answer: 'Elke website van Webvastgoed.nl wordt standaard geleverd met een sterke technische SEO basis: korte laadtijden (Core Web Vitals), een logische H1/H2 koppenstructuur, mobiele optimalisatie, automatische XML sitemap en gestructureerde Schema.org data voor Google. Daarnaast bieden wij maandelijkse SEO groeipakketten aan.',
    },
    {
      question: 'Kan ik mijn huidige domeinnaam behouden of verhuizen?',
      answer: 'Ja, dat kan altijd. Of uw domeinnaam nu bij TransIP, MijnDomein, Hostnet of een andere provider staat: wij koppelen uw bestaande domeinnaam zonder onderbreking aan uw nieuwe website, of regelen desgewenst de verhuizing.',
    },
    {
      question: 'Hoe snel staat mijn nieuwe website of webshop live?',
      answer: 'Doordat wij werken met moderne ontwikkelsoftware staat een website tot 3 pagina’s vaak al binnen enkele dagen tot een week online. Uitgebreidere websites en webshops leveren wij doorgaans binnen 1 tot 2 weken op.',
    },
    {
      question: 'Werkt mijn website goed op zowel telefoon, tablet als laptop?',
      answer: 'Ja, 100%. Meer dan 70% van uw bezoekers bekijkt uw website op een smartphone. Wij ontwerpen en testen elke pagina specifiek voor mobiel, tablet en grote desktopschermen.',
    },
    {
      question: 'Wie is eigenaar van de domeinnaam en de inhoud?',
      answer: 'Uw domeinnaam, bedrijfsnaam, foto’s en teksten blijven altijd 100% uw eigendom. Wij zorgen er puur voor dat de techniek en vormgeving op het hoogste niveau draaien.',
    },
    {
      question: 'Wat als ik later zelf een tekst of foto wil laten aanpassen?',
      answer: 'Met het pakket Onderhoud & Content (€ 89,- p/m) stuurt u ons eenvoudig een kort berichtje via WhatsApp of e-mail en voeren wij tekst- en fotowijzigingen of nieuwe projecten vaak nog dezelfde dag voor u door. Zo hoeft u zelf nooit in een ingewikkeld systeem te zoeken.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqData.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.answer,
      },
    })),
  };

  return (
    <div
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        minHeight: '85vh',
      }}
    >
      <SEO
        title="Veelgestelde Vragen Websites & Tarieven"
        description="Antwoorden op vragen over onze maatwerk websites zonder PHP, de € 300,- starter actie, bedrijfswebsites (€ 950,-), webshops (€ 1.950,-) en onderhoud."
        keywords="veelgestelde vragen website laten maken, website zonder php, kosten website laten bouwen, webvastgoed faq, website 300 euro"
        schema={faqSchema}
      />

      {/* Architectural Library Hero Header */}
      <section
        className="luxury-hero-band"
        style={{
          paddingTop: 'clamp(3.5rem, 6.5vw, 5.5rem)',
          paddingBottom: 'clamp(2.75rem, 5vw, 4rem)',
        }}
      >
        <div
          className="luxury-hero-bg"
          data-parallax="0.18"
          aria-hidden="true"
          style={{
            backgroundImage: `url('/assets/hero_kennisbank.jpg')`,
            backgroundPosition: 'center center',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.64) 0%, rgba(9, 14, 23, 0.58) 55%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Veelgestelde vragen
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Vind direct antwoord op de meest gestelde vragen over onze werkwijze, de € 300,- starter actie, bedrijfswebsites, maatwerk webshops en onderhoud.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        {/* Centered Native <details> Exclusive Accordion */}
        <Reveal variant="up">
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqData.map((faq, idx) => (
            <details
              key={idx}
              className="faq-disclosure"
              name="page-faq"
              open={idx === 0}
            >
              <summary>
                <span>{faq.question}</span>
                <ChevronDown size={20} color="#C5A059" className="faq-chevron" />
              </summary>
              <div
                style={{
                  padding: '1.35rem 1.75rem 1.6rem 1.75rem',
                  fontSize: '0.98rem',
                  color: '#E2E8F0',
                  lineHeight: 1.7,
                }}
              >
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
        </Reveal>

        {/* Kennisbank Preview Links inside FAQ Page */}
        <div style={{ maxWidth: '900px', margin: '4rem auto 0 auto' }}>
          <Reveal variant="up">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', color: '#F5EFE4', marginBottom: '0.5rem' }}>
              Verdiepende artikelen uit onze Kennisbank
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem' }}>
              Lees meer over onze aanpak per branche, tariefkeuzes en techniek.
            </p>
          </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.25rem',
            }}
          >
            {KENNISBANK_ARTICLES.slice(0, 3).map((art, idx) => (
              <Reveal key={art.slug} variant="scale" delay={idx * 80} style={{ display: 'flex' }}>
              <Link
                to={`/kennisbank/${art.slug}`}
                className="portfolio-card spotlight-card interactive-card"
                onMouseMove={handleSpotlightMove}
                style={{
                  backgroundColor: 'rgba(17, 26, 46, 0.94)',
                  border: '1px solid rgba(197, 160, 89, 0.3)',
                  borderRadius: '10px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  width: '100%',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#C5A059', fontWeight: 600, marginBottom: '0.4rem' }}>
                    {art.category}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', color: '#F5EFE4', marginBottom: '0.6rem', lineHeight: 1.35 }}>
                    {art.title}
                  </h3>
                </div>
                <span style={{ color: '#C5A059', fontSize: '0.86rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.5rem' }}>
                  <span>Lees artikel</span>
                  <ArrowRight size={14} className="card-arrow" />
                </span>
              </Link>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
            <Link to="/kennisbank" className="btn-secondary">
              <span>Bekijk Alle {KENNISBANK_ARTICLES.length} Kennisbank &amp; Branche Artikelen</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Centered CTA Footer Block */}
        <div
          style={{
            maxWidth: '900px',
            margin: '3.5rem auto 0 auto',
            backgroundColor: 'rgba(22, 34, 59, 0.92)',
            backdropFilter: 'blur(10px)',
            borderRadius: '10px',
            padding: '2.25rem 2.5rem',
            border: '1px solid rgba(197, 160, 89, 0.4)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.4rem' }}>
              Staat uw vraag er niet tussen?
            </h2>
            <p style={{ fontSize: '0.98rem', color: '#CBD5E1' }}>
              Stuur ons gerust een berichtje via WhatsApp of het contactformulier. Wij reageren vrijwel altijd dezelfde dag nog.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>WhatsApp Ons</span>
            </a>
            <Link to="/contact" className="btn-primary">
              <span>Stel Uw Vraag</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
