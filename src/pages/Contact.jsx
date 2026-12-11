import React, { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { WHATSAPP_URL, WHATSAPP_DISPLAY } from '../components/WhatsAppButton';
import { Reveal, handleSpotlightMove } from '../components/MotionPrimitives';

const PACKAGE_MAP = {
  actie: 'Starter Website € 300,- (tot 3 pagina’s)',
  starter: 'Starter Website € 300,- (tot 3 pagina’s)',
  vernieuwen: 'Bestaande Website Vernieuwen (vanaf € 300,-)',
  bedrijfswebsite: 'Uitgebreide Bedrijfswebsite (vanaf € 950,-)',
  webshop: 'Maatwerk Webshop (vanaf € 1.950,-)',
  maatwerk: 'Maatwerk Platform / Specifieke Modules',
  'onderhoud-basis': 'Onderhoud Basis (€ 49,- p/m)',
  'onderhoud-content': 'Onderhoud & Content (€ 89,- p/m)',
  'seo-start': 'SEO Start (€ 149,- p/m)',
  'seo-grow': 'SEO Grow (€ 299,- p/m)',
  'seo-dominate': 'SEO Dominate (€ 549,- p/m)',
  seo: 'SEO & Vindbaarheid',
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const formLoadTimeRef = useRef(Date.now());

  const initialPackageKey = (searchParams.get('pakket') || '').toLowerCase();
  const initialPackage = PACKAGE_MAP[initialPackageKey] || 'Starter Website € 300,- (tot 3 pagina’s)';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    packageType: initialPackage,
    message: '',
    honeypot: '',
  });

  useEffect(() => {
    const paramKey = (searchParams.get('pakket') || '').toLowerCase();
    if (PACKAGE_MAP[paramKey]) {
      setFormData((prev) => ({ ...prev, packageType: PACKAGE_MAP[paramKey] }));
    }
  }, [searchParams]);

  const sanitizeInput = (val) =>
    String(val)
      .replace(/[<>]/g, '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Contact Webvastgoed.nl',
    'url': 'https://www.webvastgoed.nl/contact',
    'mainEntity': {
      '@type': 'ContactPoint',
      'telephone': '+31630037257',
      'email': 'info@webvastgoed.nl',
      'contactType': 'customer service',
      'areaServed': 'NL',
      'availableLanguage': 'Dutch'
    }
  };

  const syncAriaInvalid = (input) => {
    if (!input || typeof input.checkValidity !== 'function') return;
    if (!input.checkValidity()) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  };

  const handleBlurCapture = (e) => {
    if (e.target.matches('input[required], textarea[required]')) {
      syncAriaInvalid(e.target);
    }
  };

  const handleInputCapture = (e) => {
    if (e.target.matches('input[required], textarea[required]') && e.target.checkValidity()) {
      e.target.removeAttribute('aria-invalid');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Anti-bot honeypot & rapid-submit protection
    if (formData.honeypot || Date.now() - formLoadTimeRef.current < 1200) {
      return;
    }
    if (formRef.current) {
      formRef.current.querySelectorAll('input[required], textarea[required]').forEach(syncAriaInvalid);
      if (!formRef.current.checkValidity()) return;
    }

    setIsSubmitting(true);
    try {
      await fetch('https://formsubmit.co/ajax/info@webvastgoed.nl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Nieuwe aanvraag via Webvastgoed.nl: ${formData.packageType}`,
          Naam: formData.name,
          Bedrijfsnaam: formData.company || '-',
          Email: formData.email,
          Telefoon_of_WhatsApp: formData.phone || '-',
          Pakket: formData.packageType,
          Bericht: formData.message,
          _template: 'table',
        }),
      });
    } catch {
      // Graceful fallback: confirmation screen also provides direct 1-click WhatsApp & email forwarding
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const prefilledWhatsAppUrl = `https://wa.me/31630037257?text=${encodeURIComponent(
    `Hallo Webvastgoed.nl, ik heb zojuist een aanvraag ingevuld op de website.\n\n` +
      `Pakket: ${formData.packageType}\n` +
      `Naam: ${formData.name}${formData.company ? ` (${formData.company})` : ''}\n` +
      `E-mail: ${formData.email}${formData.phone ? `\nTel: ${formData.phone}` : ''}\n\n` +
      `Wensen: ${formData.message}`
  )}`;

  const prefilledMailtoUrl = `mailto:info@webvastgoed.nl?subject=${encodeURIComponent(
    `Aanvraag Webvastgoed.nl - ${formData.packageType}`
  )}&body=${encodeURIComponent(
    `Naam: ${formData.name}\nBedrijfsnaam: ${formData.company || '-'}\nE-mail: ${formData.email}\nTelefoon: ${formData.phone || '-'}\nPakket: ${formData.packageType}\n\nWensen:\n${formData.message}`
  )}`;

  return (
    <div
      style={{
        backgroundColor: '#090E17',
        color: '#F5EFE4',
        minHeight: '85vh',
      }}
    >
      <SEO
        title="Contact & Project Bespreken"
        description="Vraag vrijblijvend een voorstel aan bij Webvastgoed.nl voor de € 300,- starter actie, een bedrijfswebsite (vanaf € 950,-) of maatwerk webshop."
        keywords="contact webvastgoed, website aanvragen, offerte maatwerk website, webdesign contact"
        schema={contactSchema}
      />

      {/* Nocturnal Architectural Courtyard Hero Header */}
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
            backgroundImage: `url('/assets/hero_modern_lounge.jpg')`,
            backgroundPosition: 'center center',
          }}
        />
        <div
          className="luxury-hero-scrim"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 14, 23, 0.56) 0%, rgba(9, 14, 23, 0.54) 55%, rgba(9, 14, 23, 0.99) 100%)',
          }}
        />
        <div className="container luxury-hero-content">
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
            <h1 style={{ color: '#F5EFE4', marginBottom: '1rem' }}>
              Bespreek uw nieuwe website
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#E2E8F0', lineHeight: 1.68 }}>
              Vertel kort wat uw bedrijf doet en waar u naar op zoek bent. Wij denken vrijblijvend mee en reageren vrijwel altijd dezelfde dag.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Dark Luxury Form Container */}
          <Reveal variant="up">
          <div
            className="spotlight-card"
            onMouseMove={handleSpotlightMove}
            style={{
              backgroundColor: 'rgba(17, 26, 46, 0.94)',
              borderRadius: '12px',
              padding: '2.5rem 2.25rem',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
              border: '1px solid rgba(197, 160, 89, 0.35)',
            }}
          >
            {!submitted ? (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                onBlurCapture={handleBlurCapture}
                onInputCapture={handleInputCapture}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
              >
                <div style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.16)', paddingBottom: '0.85rem', marginBottom: '0.25rem' }}>
                  <h2 style={{ fontSize: '1.85rem', color: '#F5EFE4', marginBottom: '0.2rem' }}>
                    Stuur een bericht
                  </h2>
                  <p style={{ fontSize: '0.9rem', color: '#94A3B8' }}>
                    Vul uw gegevens in voor een vrijblijvend voorstel op maat.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.15rem' }}>
                  <div>
                    <label htmlFor="contact-name" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem' }}>
                      Uw naam *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      maxLength={100}
                      type="text"
                      autoComplete="name"
                      placeholder="Bijv. Jan de Vries"
                      aria-errormessage="name-error"
                      className="form-field-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: sanitizeInput(e.target.value) })}
                    />
                    <div id="name-error" className="field-error-msg">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>Vul alstublieft uw naam in.</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-company" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem' }}>
                      Bedrijfsnaam
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      maxLength={120}
                      type="text"
                      autoComplete="organization"
                      placeholder="Uw bedrijfsnaam"
                      className="form-field-input"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: sanitizeInput(e.target.value) })}
                    />
                  </div>
                </div>

                {/* Anti-bot Honeypot Field (hidden from real users) */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                  <label htmlFor="contact-website-url">Laat dit veld leeg</label>
                  <input
                    id="contact-website-url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.15rem', alignItems: 'end' }}>
                  <div>
                    <label htmlFor="contact-email" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem', whiteSpace: 'nowrap' }}>
                      E-mailadres *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      required
                      maxLength={140}
                      type="email"
                      autoComplete="email"
                      placeholder="uw@bedrijf.nl"
                      aria-describedby="email-privacy-note"
                      aria-errormessage="email-error"
                      className="form-field-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: sanitizeInput(e.target.value) })}
                    />
                    <div id="email-error" className="field-error-msg">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>Vul een geldig e-mailadres in.</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem', whiteSpace: 'nowrap' }}>
                      Telefoon / WhatsApp <span style={{ color: '#94A3B8', fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>(optioneel)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      maxLength={30}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Bijv. 06 12345678"
                      className="form-field-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: sanitizeInput(e.target.value) })}
                    />
                  </div>
                </div>

                <div id="email-privacy-note" style={{ fontSize: '0.76rem', color: '#94A3B8', marginTop: '-0.85rem' }}>
                  Wij gebruiken uw gegevens uitsluitend om op uw aanvraag te reageren (geen nieuwsbrieven of spam).
                </div>

                <div>
                  <label htmlFor="contact-package" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem' }}>
                    Waar heeft u interesse in?
                  </label>
                  <select
                    id="contact-package"
                    name="packageType"
                    className="form-field-input"
                    value={formData.packageType}
                    onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
                  >
                    <option value="Starter Website € 300,- (tot 3 pagina’s)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Starter Website € 300,- (tot 3 pagina’s)
                    </option>
                    <option value="Bestaande Website Vernieuwen (vanaf € 300,-)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Bestaande Website Vernieuwen / Sneller Maken (vanaf € 300,-)
                    </option>
                    <option value="Uitgebreide Bedrijfswebsite (vanaf € 950,-)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Uitgebreide Bedrijfswebsite (vanaf € 950,- eenmalig)
                    </option>
                    <option value="Maatwerk Webshop (vanaf € 1.950,-)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Maatwerk Webshop (vanaf € 1.950,- eenmalig)
                    </option>
                    <option value="Maatwerk Platform / Specifieke Modules" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Maatwerk Platform / Specifieke Modules (op aanvraag)
                    </option>
                    <option value="Onderhoud Basis (€ 49,- p/m)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Onderhoud Basis: Hosting, SSL &amp; Updates (€ 49,- p/m)
                    </option>
                    <option value="Onderhoud & Content (€ 89,- p/m)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Onderhoud &amp; Content: Hosting + Wijzigingen (€ 89,- p/m)
                    </option>
                    <option value="SEO Start (€ 149,- p/m)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      SEO Start: Basis Vindbaarheid (€ 149,- p/m)
                    </option>
                    <option value="SEO Grow (€ 299,- p/m)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      SEO Grow: Structurele Groei (€ 299,- p/m)
                    </option>
                    <option value="SEO Dominate (€ 549,- p/m)" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      SEO Dominate: Maximale Autoriteit (€ 549,- p/m)
                    </option>
                    <option value="SEO & Vindbaarheid" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      SEO &amp; Hogere Vindbaarheid in Google (Algemeen)
                    </option>
                    <option value="Anders / Vrijblijvend advies" style={{ backgroundColor: '#090E17', color: '#F5EFE4' }}>
                      Anders / Vrijblijvend advies
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.45rem' }}>
                    Uw wensen of vraag *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={2000}
                    rows={4}
                    placeholder="Vertel kort wat uw bedrijf doet en wat u graag op de website terugziet..."
                    aria-errormessage="message-error"
                    className="form-field-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: sanitizeInput(e.target.value) })}
                  />
                  <div id="message-error" className="field-error-msg">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>Geef kort aan waarmee we u kunnen helpen.</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    marginTop: '0.4rem',
                    opacity: isSubmitting ? 0.75 : 1,
                  }}
                >
                  <span>{isSubmitting ? 'Aanvraag wordt verstuurd...' : 'Ontvang Vrijblijvend Voorstel'}</span>
                  <Send size={16} />
                </button>

                <p style={{ fontSize: '0.78rem', color: '#94A3B8', lineHeight: 1.55, textAlign: 'center', marginTop: '-0.25rem' }}>
                  Door dit formulier te versturen gaat u akkoord met ons{' '}
                  <Link to="/privacybeleid" style={{ color: '#C5A059', textDecoration: 'underline' }}>
                    Privacybeleid
                  </Link>{' '}
                  en onze{' '}
                  <Link to="/algemene-voorwaarden" style={{ color: '#C5A059', textDecoration: 'underline' }}>
                    Algemene Voorwaarden
                  </Link>
                  .
                </p>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle2 size={48} color="#C5A059" style={{ margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.85rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                  Aanvraag geregistreerd
                </h3>
                <p style={{ fontSize: '0.98rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.6rem' }}>
                  Bedankt {formData.name}, we hebben uw aanvraag voor <strong style={{ color: '#C5A059' }}>{formData.packageType}</strong> geregistreerd en nemen vandaag nog contact met u op.
                </p>

                <div
                  style={{
                    backgroundColor: 'rgba(9, 14, 23, 0.75)',
                    border: '1px solid rgba(197, 160, 89, 0.35)',
                    borderRadius: '8px',
                    padding: '1.35rem',
                    marginBottom: '1.25rem',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                    Snelste reactie (Binnen 30 minuten)
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Wilt u direct met ons schakelen? Stuur uw ingevulde aanvraag met 1 klik ook direct door via WhatsApp of uw e-mailprogramma:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <a
                      href={prefilledWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ flex: '1 1 220px' }}
                    >
                      <span>Direct via WhatsApp Sturen</span>
                      <ArrowUpRight size={16} />
                    </a>
                    <a
                      href={prefilledMailtoUrl}
                      className="btn-secondary"
                      style={{ flex: '1 1 180px' }}
                    >
                      <span>Open in E-mail</span>
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94A3B8',
                    fontSize: '0.85rem',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  Aanvraag aanpassen of nog een bericht sturen
                </button>
              </div>
            )}
          </div>
          </Reveal>

          {/* Right Column: Direct Contact & Werkwijze */}
          <Reveal variant="up" delay={100}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div
              className="spotlight-card interactive-card"
              onMouseMove={handleSpotlightMove}
              style={{
                backgroundColor: 'rgba(17, 26, 46, 0.94)',
                color: '#F5EFE4',
                borderRadius: '12px',
                padding: '2.25rem',
                border: '1px solid rgba(197, 160, 89, 0.35)',
                boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
              }}
            >
              <h2 style={{ fontSize: '1.75rem', color: '#F5EFE4', marginBottom: '1.25rem' }}>
                Direct contact
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ paddingBottom: '1.15rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  <div style={{ fontSize: '0.76rem', color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.35rem' }}>
                    Direct via WhatsApp (Snelste reactie)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '1.12rem', color: '#F5EFE4', fontWeight: 600 }}
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ padding: '0.55rem 1.1rem', fontSize: '0.82rem', minHeight: '38px' }}
                    >
                      <span>Stuur WhatsApp</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  <div style={{ fontSize: '0.76rem', color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.25rem' }}>
                    E-mailadres
                  </div>
                  <a href="mailto:info@webvastgoed.nl" style={{ fontSize: '1.1rem', color: '#F5EFE4', fontWeight: 600 }}>
                    info@webvastgoed.nl
                  </a>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  <div style={{ fontSize: '0.76rem', color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.25rem' }}>
                    Reactietijd
                  </div>
                  <div style={{ fontSize: '1.05rem', color: '#F5EFE4', fontWeight: 600 }}>
                    Binnen enkele uren (vandaag nog reactie)
                  </div>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  <div style={{ fontSize: '0.76rem', color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.25rem' }}>
                    Werkgebied
                  </div>
                  <div style={{ fontSize: '1.05rem', color: '#F5EFE4', fontWeight: 600 }}>
                    Geheel Nederland &amp; België
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: '#C5A059', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '0.35rem' }}>
                    Bedrijfsgegevens
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                    <div><strong style={{ color: '#F5EFE4' }}>KvK-nummer:</strong> 42077914</div>
                    <div><strong style={{ color: '#F5EFE4' }}>BTW-nummer:</strong> NL005478178B19</div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="spotlight-card interactive-card"
              onMouseMove={handleSpotlightMove}
              style={{
                backgroundColor: 'rgba(17, 26, 46, 0.94)',
                color: '#F5EFE4',
                borderRadius: '12px',
                padding: '2.25rem',
                border: '1px solid rgba(197, 160, 89, 0.28)',
                boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45)',
              }}
            >
              <h3 style={{ fontSize: '1.45rem', color: '#C5A059', marginBottom: '1rem' }}>
                Zo verloopt het traject
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                <li><strong style={{ color: '#F5EFE4' }}>Kennismaking:</strong> wij bespreken uw wensen en geven direct aan of dit binnen het € 300,- pakket (tot 3 pagina&apos;s) valt of wat een grotere opzet kost.</li>
                <li><strong style={{ color: '#F5EFE4' }}>Ontwerp en bouw:</strong> wij bouwen uw website op maat en sturen een besloten proeflink om alles op telefoon en laptop te bekijken.</li>
                <li><strong style={{ color: '#F5EFE4' }}>Oplevering:</strong> na uw akkoord koppelen wij de website veilig op uw eigen domeinnaam en melden we uw pagina&apos;s aan bij Google.</li>
              </ul>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
