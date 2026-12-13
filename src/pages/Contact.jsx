import React, { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import SubpageHeader from '../components/SubpageHeader';
import { WHATSAPP_URL, WHATSAPP_DISPLAY } from '../components/WhatsAppButton';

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

const LABEL_STYLE = {
  fontSize: '0.9rem',
  fontWeight: 500,
  color: 'rgba(245, 239, 228, 0.88)',
  display: 'block',
  marginBottom: '0.45rem',
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [highlightSelect, setHighlightSelect] = useState(false);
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
      setHighlightSelect(true);
      const timer = setTimeout(() => setHighlightSelect(false), 1100);
      return () => clearTimeout(timer);
    }
    return undefined;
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
      'availableLanguage': 'Dutch',
    },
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
    <div className="sp-page">
      <SEO
        title="Contact & Project Bespreken"
        description="Vraag vrijblijvend een voorstel aan bij Webvastgoed.nl voor de € 300,- starter actie, een bedrijfswebsite (vanaf € 950,-) of maatwerk webshop."
        keywords="contact webvastgoed, website aanvragen, offerte maatwerk website, webdesign contact"
        schema={contactSchema}
      />

      <SubpageHeader
        title="Bespreek uw nieuwe website"
        lead="Vertel kort wat uw bedrijf doet en waar u naar op zoek bent. Wij denken vrijblijvend mee en reageren vrijwel altijd dezelfde dag."
        image="/assets/hero_contact_luxury.jpg"
        imagePosition="right 35%"
      />

      <section className="sp-band-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2rem, 4vw, 4rem)',
              alignItems: 'start',
            }}
          >
            {/* Left Column: Clean Single-Surface Form */}
            <div className="sp-surface">
              {!submitted ? (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  onBlurCapture={handleBlurCapture}
                  onInputCapture={handleInputCapture}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
                >
                  <div style={{ borderBottom: '1px solid rgba(245, 239, 228, 0.12)', paddingBottom: '0.9rem', marginBottom: '0.2rem' }}>
                    <h2 style={{ fontSize: '1.8rem', color: '#F5EFE4', marginBottom: '0.25rem' }}>
                      Stuur een bericht
                    </h2>
                    <p style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.72)', margin: 0 }}>
                      Vul uw gegevens in voor een vrijblijvend voorstel op maat.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.15rem' }}>
                    <div>
                      <label htmlFor="contact-name" style={LABEL_STYLE}>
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
                      <label htmlFor="contact-company" style={LABEL_STYLE}>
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

                  {/* Anti-bot Honeypot Field */}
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
                      <label htmlFor="contact-email" style={LABEL_STYLE}>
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
                      <label htmlFor="contact-phone" style={LABEL_STYLE}>
                        Telefoon of WhatsApp <span style={{ color: 'rgba(245, 239, 228, 0.56)', fontWeight: 400 }}>(optioneel)</span>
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

                  <div id="email-privacy-note" style={{ fontSize: '0.8rem', color: 'rgba(245, 239, 228, 0.6)', marginTop: '-0.85rem' }}>
                    Wij gebruiken uw gegevens uitsluitend om op uw aanvraag te reageren (geen nieuwsbrieven of spam).
                  </div>

                  <div>
                    <label htmlFor="contact-package" style={LABEL_STYLE}>
                      Waar heeft u interesse in?
                    </label>
                    <select
                      id="contact-package"
                      name="packageType"
                      className={`form-field-input ${highlightSelect ? 'sp-select-pulse' : ''}`}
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
                    <label htmlFor="contact-message" style={LABEL_STYLE}>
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
                    <span>{isSubmitting ? 'Aanvraag wordt verstuurd...' : 'Ontvang vrijblijvend voorstel'}</span>
                    <Send size={16} />
                  </button>

                  <p style={{ fontSize: '0.8rem', color: 'rgba(245, 239, 228, 0.64)', lineHeight: 1.55, textAlign: 'center', marginTop: '-0.25rem' }}>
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
                <div className="sp-config-fade" style={{ textAlign: 'center', padding: '1.75rem 0.5rem' }}>
                  <CheckCircle2 size={46} color="#C5A059" style={{ margin: '0 auto 1rem auto' }} />
                  <h2 style={{ fontSize: '1.85rem', color: '#F5EFE4', marginBottom: '0.6rem' }}>
                    Aanvraag geregistreerd
                  </h2>
                  <p style={{ fontSize: '0.98rem', color: 'rgba(245, 239, 228, 0.82)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                    Bedankt {formData.name}, we hebben uw aanvraag voor <strong style={{ color: '#F5EFE4' }}>{formData.packageType}</strong> geregistreerd en nemen vandaag nog contact met u op.
                  </p>

                  <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(245, 239, 228, 0.14)', textAlign: 'left', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#C5A059', marginBottom: '0.4rem' }}>
                      Direct schakelen via WhatsApp of e-mail
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(245, 239, 228, 0.74)', lineHeight: 1.6, marginBottom: '1rem' }}>
                      Wilt u uw ingevulde gegevens direct doorsturen via WhatsApp of uw e-mailprogramma:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <a
                        href={prefilledWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ flex: '1 1 200px' }}
                      >
                        <span>Stuur via WhatsApp</span>
                        <ArrowUpRight size={16} />
                      </a>
                      <a
                        href={prefilledMailtoUrl}
                        className="btn-secondary"
                        style={{ flex: '1 1 180px' }}
                      >
                        <span>Open in e-mail</span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    style={{
                      color: 'rgba(245, 239, 228, 0.68)',
                      fontSize: '0.86rem',
                      textDecoration: 'underline',
                    }}
                  >
                    Aanvraag aanpassen of nog een bericht sturen
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Open Hairline Contact List + Process */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h2 style={{ fontSize: '1.65rem', color: '#F5EFE4', marginBottom: '1.15rem' }}>
                  Direct contact
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(245, 239, 228, 0.12)' }}>
                  <div style={{ padding: '1rem 0', borderBottom: '1px solid rgba(245, 239, 228, 0.12)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <div>
                      <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.66)', marginBottom: '0.2rem' }}>
                        WhatsApp (snelste reactie)
                      </div>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.08rem', color: '#F5EFE4', fontWeight: 600 }}>
                        {WHATSAPP_DISPLAY}
                      </a>
                    </div>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem', minHeight: '38px' }}>
                      <span>Stuur WhatsApp</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  <div style={{ padding: '1rem 0', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.66)', marginBottom: '0.2rem' }}>
                      E-mailadres
                    </div>
                    <a href="mailto:info@webvastgoed.nl" style={{ fontSize: '1.05rem', color: '#F5EFE4', fontWeight: 600 }}>
                      info@webvastgoed.nl
                    </a>
                  </div>

                  <div style={{ padding: '1rem 0', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.66)', marginBottom: '0.2rem' }}>
                      Reactietijd &amp; werkgebied
                    </div>
                    <div style={{ fontSize: '0.98rem', color: '#F5EFE4', fontWeight: 500 }}>
                      Binnen enkele uren, geheel Nederland en België
                    </div>
                  </div>

                  <div style={{ padding: '1rem 0', borderBottom: '1px solid rgba(245, 239, 228, 0.12)' }}>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(245, 239, 228, 0.66)', marginBottom: '0.2rem' }}>
                      Bedrijfsgegevens
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'rgba(245, 239, 228, 0.8)' }}>
                      KvK 42077914, BTW NL005478178B19
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.35rem', color: '#F5EFE4', marginBottom: '0.85rem' }}>
                  Zo verloopt het traject
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.94rem', color: 'rgba(245, 239, 228, 0.78)', lineHeight: 1.62, margin: 0, padding: 0 }}>
                  <li>
                    <strong style={{ color: '#F5EFE4' }}>Kennismaking:</strong> wij bespreken uw wensen en geven direct aan of dit binnen het € 300,- pakket (tot 3 pagina&apos;s) valt of wat een grotere opzet kost.
                  </li>
                  <li>
                    <strong style={{ color: '#F5EFE4' }}>Ontwerp en bouw:</strong> wij bouwen uw website op maat en sturen een besloten proeflink om alles op telefoon en laptop te bekijken.
                  </li>
                  <li>
                    <strong style={{ color: '#F5EFE4' }}>Oplevering:</strong> na uw akkoord koppelen wij de website veilig op uw eigen domeinnaam en melden we uw pagina&apos;s aan bij Google.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
