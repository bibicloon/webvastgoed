import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import SmoothFaqList from '../components/SmoothFaqList';
import { Reveal, KineticText, DiagonalArrow } from '../components/MotionPrimitives';
import { WHATSAPP_URL } from '../components/WhatsAppButton';
import { KENNISBANK_ARTICLES } from '../data/kennisbankArticles';

export default function FAQPage() {
  const faqData = [
    {
      question: 'Waarom werkt Webvastgoed.nl niet met WordPress of PHP-templates?',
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
      question: 'Bouwt Webvastgoed.nl ook maatwerk webshops met iDEAL?',
      answer: 'Ja. Wij bouwen maatwerk webshops (zoals Pastry Company) die direct laden op smartphone, tablet en desktop. Uw klanten rekenen vlot af via iDEAL, Bancontact of creditcard. Beschikbaar vanaf een eenmalige investering van € 1.950,-.',
    },
    {
      question: 'Bouwt Webvastgoed.nl ook websites voor transportbedrijven, koeriers en bouwbedrijven?',
      answer: 'Ja, wij hebben ruime ervaring met zowel de transport en logistieke sector (zoals OnPoint Koeriers) als de bouw en afbouwsector (zoals Brökling Afbouw & Montage). Wij zorgen voor directe bel en offerteknoppen, overzichtelijke projectgalerijen en lokale Google vindbaarheid.',
    },
    {
      question: 'Hoe zorgt Webvastgoed.nl ervoor dat mijn website hoog in Google komt?',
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
    <div className="sp-page">
      <SEO
        title="Veelgestelde Vragen Websites & Tarieven"
        description="Antwoorden op vragen over onze maatwerk websites zonder PHP, de € 300,- starter actie, bedrijfswebsites (€ 950,-), webshops (€ 1.950,-) en onderhoud."
        keywords="veelgestelde vragen website laten maken, website zonder php, kosten website laten bouwen, webvastgoed faq, website 300 euro"
        schema={faqSchema}
      />

      <SubpageHeader
        title="Veelgestelde vragen"
        lead="Heldere antwoorden over onze werkwijze, de € 300,- starter actie, bedrijfswebsites, webshops en onderhoud."
        image="/assets/hero_faq_luxury.jpg"
        imagePosition="right 72%"
      />

      {/* Band 1: Smooth Accessible FAQ Accordion */}
      <section className="sp-band-dark">
        <div className="container">
          <div style={{ maxWidth: '880px' }}>
            <SmoothFaqList items={faqData} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* Band 2: Warm Ivory Reading Surface — Verdiepende Kennisbank Links */}
      <section className="sp-band-ivory">
        <div className="container">
          <div className="sp-section-head">
            <h2>Verdiepende artikelen uit onze Kennisbank</h2>
            <p>
              Lees meer over onze aanpak per branche, tariefkeuzes en moderne techniek.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '2.25rem',
            }}
          >
            {KENNISBANK_ARTICLES.slice(0, 3).map((art, idx) => (
              <Reveal key={art.slug} variant="up" delay={idx * 65}>
                <article
                  style={{
                    borderTop: '1px solid rgba(9, 14, 23, 0.16)',
                    paddingTop: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#8A6520', marginBottom: '0.45rem' }}>
                      {art.category}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', lineHeight: 1.32, margin: 0 }}>
                      <Link
                        to={`/kennisbank/${art.slug}`}
                        style={{ color: '#090E17', textDecoration: 'none' }}
                      >
                        {art.title}
                      </Link>
                    </h3>
                  </div>

                  <div>
                    <Link
                      to={`/kennisbank/${art.slug}`}
                      className="sp-ivory-link kinetic-trigger"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.92rem' }}
                    >
                      <KineticText>Lees artikel</KineticText>
                      <DiagonalArrow size={14} color="#8A6520" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link
              to="/kennisbank"
              className="sp-ivory-link"
              style={{ fontSize: '0.96rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <span>Bekijk alle {KENNISBANK_ARTICLES.length} kennisbankartikelen</span>
              <DiagonalArrow size={15} color="#8A6520" />
            </Link>
          </div>
        </div>
      </section>

      {/* Band 3: Hairline CTA Strip */}
      <section className="sp-band-dark">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '0.45rem' }}>
                Staat uw vraag er niet tussen?
              </h2>
              <p style={{ fontSize: '0.98rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.65, margin: 0 }}>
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
                <span>WhatsApp ons</span>
              </a>
              <Link to="/contact" className="btn-primary kinetic-trigger">
                <KineticText>Stel uw vraag</KineticText>
                <DiagonalArrow size={16} color="#090E17" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
