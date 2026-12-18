import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { KENNISBANK_ARTICLES } from '../src/data/kennisbankArticles.js';
import { PORTFOLIO_PROJECTS } from '../src/data/portfolioProjects.js';
import { REGIO_PAGES } from '../src/data/regioPages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const ssrDir = path.resolve(__dirname, '../dist-ssr');
const baseHtmlPath = path.join(distDir, 'index.html');
const baseUrl = 'https://www.webvastgoed.nl';

// Dynamically import the SSR bundle built by Vite
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { renderRoute } = await import(ssrEntryUrl);

const ROUTES = [
  {
    path: '/',
    isHome: true,
    breadcrumb: 'Home',
    title: 'Maatwerk Websites & Webshops (Vanaf € 300) | Webvastgoed.nl',
    description:
      'Snelle maatwerk websites en webshops in React & Next.js zonder WordPress of PHP. Starter website € 300,- eenmalig, binnen 5 tot 10 werkdagen live.',
    keywords:
      'maatwerk website laten maken, website zonder wordpress, website zonder php, react webdesign, zakelijke website laten bouwen, webshop laten maken, webvastgoed',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Webvastgoed.nl',
      description:
        'Maatwerk websites en webshops gebouwd met React en Next.js. Geen standaard templates of kwetsbare PHP plugins. Heldere eenmalige tarieven vanaf € 300,-.',
      url: 'https://www.webvastgoed.nl',
      telephone: '+31630037257',
      email: 'info@webvastgoed.nl',
      areaServed: ['NL', 'BE'],
      priceRange: '€300 - €2500',
      knowsAbout: [
        'Maatwerk website laten maken',
        'Webshop laten bouwen',
        'Snelle maatwerk websites (React & Next.js)',
        'Zoekmachine optimalisatie (SEO)',
      ],
    },
  },
  {
    path: '/investeringsplannen',
    breadcrumb: 'Tarieven & Pakketten',
    title: 'Website Laten Maken Tarieven (Vanaf € 300) | Webvastgoed.nl',
    description:
      'Heldere eenmalige tarieven: Starter Website € 300,-, Bedrijfswebsite vanaf € 950,- en Maatwerk Webshop vanaf € 1.950,-. Optioneel onderhoud vanaf € 49,- p/m.',
    keywords: 'website laten maken kosten, website 300 euro, bedrijfswebsite 950 euro, maatwerk website tarieven, webshop laten bouwen prijs',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      serviceType: 'Maatwerk Webdesign & Webdevelopment',
      name: 'Website & Webshop Pakketten - Webvastgoed.nl',
      description: 'Transparante eenmalige tarieven voor maatwerk websites en webshops op React & Next.js architectuur, met optionele onderhoudspakketten.',
      url: 'https://www.webvastgoed.nl/investeringsplannen',
      image: 'https://www.webvastgoed.nl/assets/og-webvastgoed.jpg',
      telephone: '+31630037257',
      email: 'info@webvastgoed.nl',
      priceRange: '€300 - €2500',
      areaServed: ['NL', 'BE'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Webvastgoed Pakketten & Onderhoud',
        itemListElement: [
          {
            '@type': 'Service',
            name: 'Starter Website (Portfolio Actie - € 300,- eenmalig)',
            description: 'Maatwerk website tot maximaal 3 pagina’s, volledig responsive, inclusief contactformulier en basis SEO.',
            url: 'https://www.webvastgoed.nl/investeringsplannen',
          },
          {
            '@type': 'Service',
            name: 'Bedrijfswebsite op Maat (vanaf € 950,- eenmalig)',
            description: 'Uitgebreide maatwerk website tot 8 pagina’s in React en Next.js, volledig afgestemd op uw bedrijf en Google SEO.',
            url: 'https://www.webvastgoed.nl/investeringsplannen',
          },
          {
            '@type': 'Service',
            name: 'Maatwerk Webshop (vanaf € 1.950,- eenmalig)',
            description: 'Compleet ontworpen webshop tot 50 producten, iDEAL & betaalmethoden, voorraadbeheer en mobiele checkout.',
            url: 'https://www.webvastgoed.nl/investeringsplannen',
          },
          {
            '@type': 'Service',
            name: 'Onderhoud Basis (€ 49,- p/m)',
            description: 'Snelle Europese cloud hosting, SSL-certificaat, dagelijkse back-ups, beveiligingsmonitoring en technische updates.',
            url: 'https://www.webvastgoed.nl/investeringsplannen',
          },
          {
            '@type': 'Service',
            name: 'Onderhoud & Content (€ 89,- p/m)',
            description: 'Alles uit Onderhoud Basis plus doorlopende tekst- en fotowijzigingen, nieuwe projecten of producten plaatsen en directe support.',
            url: 'https://www.webvastgoed.nl/investeringsplannen',
          },
        ],
      },
    },
  },
  {
    path: '/digitale-groei',
    breadcrumb: 'SEO & Organische Groei',
    title: 'SEO Pakketten & Hoger in Google | Webvastgoed.nl',
    description:
      'Structurele SEO pakketten (vanaf € 149,- p/m) voor hogere posities in Google en AI zoekmachines. Techniek, landingspagina’s, lokale SEO en autoriteit.',
    keywords: 'SEO pakketten, hoger in google komen, zoekmachine optimalisatie mkb, lokale seo uitbesteden',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      serviceType: 'Zoekmachine Optimalisatie (SEO)',
      name: 'SEO & Organische Groei Pakketten - Webvastgoed.nl',
      description: 'Structurele zoekmachine optimalisatie (SEO) voor bedrijven in Nederland en België: technische SEO, contentstrategie, lokale vindbaarheid en AI-zoekzichtbaarheid.',
      url: 'https://www.webvastgoed.nl/digitale-groei',
      image: 'https://www.webvastgoed.nl/assets/og-webvastgoed.jpg',
      telephone: '+31630037257',
      email: 'info@webvastgoed.nl',
      priceRange: '€149 - €549',
      areaServed: ['NL', 'BE'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'SEO Pakketten',
        itemListElement: [
          {
            '@type': 'Service',
            name: 'SEO Start (€ 149,- p/m)',
            description: 'Technische SEO check, zoekwoordenonderzoek, metadata, H1/H2 structuur, interne linkstructuur en Google Search Console inrichting.',
            url: 'https://www.webvastgoed.nl/digitale-groei',
          },
          {
            '@type': 'Service',
            name: 'SEO Grow (€ 299,- p/m)',
            description: 'Doorlopende zoekwoordanalyse, contentoptimalisatie, nieuwe gerichte SEO landingspagina’s, interne linkbuilding en concurrentieanalyse.',
            url: 'https://www.webvastgoed.nl/digitale-groei',
          },
          {
            '@type': 'Service',
            name: 'SEO Dominate (€ 549,- p/m)',
            description: 'Uitgebreide content- en autoriteitsstrategie, meerdere nieuwe landingspagina’s per maand, actieve linkbuilding, CRO en maandelijkse strategiesessie.',
            url: 'https://www.webvastgoed.nl/digitale-groei',
          },
        ],
      },
    },
  },
  {
    path: '/portfolio',
    breadcrumb: 'Portfolio & Cases',
    title: 'Portfolio & Live Cases Maatwerk Websites | Webvastgoed.nl',
    description:
      'Bekijk onze live Next.js cases OnPoint Koeriers en Smart Stops Europe, plus recente maatwerk webdesign projecten. 100% zonder WordPress of templates.',
    keywords: 'portfolio webdesign, maatwerk websites voorbeelden, OnPoint Koeriers, Smart Stops Europe, nextjs portfolio',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Portfolio & Live Case Studies - Webvastgoed.nl',
      description: 'Overzicht van live maatwerk websites en webapplicaties gerealiseerd door Webvastgoed.nl in React en Next.js, waaronder OnPoint Koeriers en Smart Stops Europe.',
      url: 'https://www.webvastgoed.nl/portfolio',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PORTFOLIO_PROJECTS.map((proj, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: proj.title,
          description: proj.summary,
        })),
      },
    },
  },
  {
    path: '/over-ons',
    breadcrumb: 'Over Ons & Werkwijze',
    title: 'Over Ons & Werkwijze Maatwerk Websites | Webvastgoed.nl',
    description:
      'Maak kennis met Stefan en Webvastgoed.nl: 100% maatwerk websites en webshops in React & Next.js zonder WordPress, PHP plugins of wurgcontracten.',
    keywords: 'over webvastgoed, maatwerk webdesign zonder wordpress, react nextjs webbureau, veilige website laten bouwen',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'Over Webvastgoed.nl & Onze Werkwijze',
      description: 'Waarom Webvastgoed.nl kiest voor 100% maatwerk in React en Next.js zonder verouderde PHP plugins of standaard templates.',
      url: 'https://www.webvastgoed.nl/over-ons',
      mainEntity: {
        '@type': 'Person',
        name: 'Stefan',
        jobTitle: 'Oprichter & Lead Developer',
        url: 'https://www.webvastgoed.nl/over-ons',
        worksFor: {
          '@type': 'Organization',
          name: 'Webvastgoed.nl',
          url: 'https://www.webvastgoed.nl',
        },
      },
    },
  },
  {
    path: '/faq',
    breadcrumb: 'Veelgestelde Vragen',
    title: 'Veelgestelde Vragen Websites & Tarieven | Webvastgoed.nl',
    description:
      'Antwoorden op vragen over onze maatwerk websites zonder PHP, de € 300,- starter actie, bedrijfswebsites (€ 950,-), webshops (€ 1.950,-) en onderhoud.',
    keywords: 'veelgestelde vragen website laten maken, website zonder php, kosten website laten bouwen, webvastgoed faq, website 300 euro',
  },
  {
    path: '/kennisbank',
    breadcrumb: 'Kennisbank & Advies',
    title: 'Kennisbank Websites, Kosten & SEO | Webvastgoed.nl',
    description:
      'Praktische gidsen over een website laten maken of vernieuwen, React vs. WordPress, tarieven vanaf € 300,- en online vindbaarheid per branche.',
    keywords: 'kennisbank webdesign, website laten maken advies, wat kost een website, maatwerk website voordelen, webvastgoed kennisbank',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Kennisbank & Advies over Maatwerk Websites | Webvastgoed.nl',
      description:
        'Praktische artikelen en gidsen voor ondernemers over maatwerk websites, kosten, het verschil met WordPress en branchegerichte weboplossingen.',
      url: 'https://www.webvastgoed.nl/kennisbank',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: KENNISBANK_ARTICLES.map((art, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: art.title,
          url: `https://www.webvastgoed.nl/kennisbank/${art.slug}`,
        })),
      },
    },
  },
  {
    path: '/contact',
    breadcrumb: 'Contact & Project Bespreken',
    title: 'Contact & Project Bespreken | Webvastgoed.nl',
    description:
      'Vraag vrijblijvend een voorstel aan bij Webvastgoed.nl voor de € 300,- starter actie, een bedrijfswebsite (vanaf € 950,-) of maatwerk webshop.',
    keywords: 'contact webvastgoed, website aanvragen, offerte maatwerk website, webdesign contact',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Webvastgoed.nl',
      url: 'https://www.webvastgoed.nl/contact',
      mainEntity: {
        '@type': 'ContactPoint',
        telephone: '+31630037257',
        email: 'info@webvastgoed.nl',
        contactType: 'customer service',
        areaServed: 'NL',
        availableLanguage: 'Dutch',
      },
    },
  },
  {
    path: '/privacybeleid',
    breadcrumb: 'Privacybeleid & Cookieverklaring',
    title: 'Privacybeleid & Cookieverklaring | Webvastgoed.nl',
    description: 'Lees het privacybeleid van Webvastgoed.nl. Wij gaan zorgvuldig en conform de AVG/GDPR om met uw gegevens.',
    keywords: 'privacybeleid webvastgoed, avg verklaring, privacyverklaring',
  },
  {
    path: '/algemene-voorwaarden',
    breadcrumb: 'Algemene Voorwaarden',
    title: 'Algemene Voorwaarden | Webvastgoed.nl',
    description: 'Bekijk de heldere algemene voorwaarden van Webvastgoed.nl voor het bouwen en onderhouden van maatwerk websites en webshops.',
    keywords: 'algemene voorwaarden webvastgoed, leveringsvoorwaarden website laten maken',
  },
  ...KENNISBANK_ARTICLES.map((art) => ({
    path: `/kennisbank/${art.slug}`,
    breadcrumb: art.title,
    isArticle: true,
    title: `${art.metaTitle} | Webvastgoed.nl`,
    description: art.metaDesc,
    keywords: art.keywords,
    ogImage: art.image,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: art.title,
      description: art.metaDesc,
      image: art.image,
      datePublished: art.datePublished,
      dateModified: art.dateModified,
      author: {
        '@type': 'Person',
        name: 'Stefan',
        jobTitle: 'Oprichter & Lead Developer',
        url: 'https://www.webvastgoed.nl/over-ons',
        worksFor: {
          '@type': 'Organization',
          name: 'Webvastgoed.nl',
          url: 'https://www.webvastgoed.nl',
        },
      },
      publisher: {
        '@type': 'Organization',
        name: 'Webvastgoed.nl',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.webvastgoed.nl/favicon-512x512.png',
          width: 512,
          height: 512,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://www.webvastgoed.nl/kennisbank/${art.slug}`,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-direct-answer', '.article-intro', '.article-key-takeaways'],
      },
      inLanguage: 'nl-NL',
    },
  })),
  ...REGIO_PAGES.map((r) => ({
    path: `/regio/${r.slug}`,
    breadcrumb: r.regionLabel,
    isRegio: true,
    title: `${r.metaTitle} | Webvastgoed.nl`,
    description: r.metaDesc,
    keywords: r.keywords,
    ogImage: `${baseUrl}${r.heroImage}`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: `Webvastgoed.nl (${r.regionLabel})`,
        serviceType: `Website laten maken in ${r.city}`,
        description: r.metaDesc,
        url: `${baseUrl}/regio/${r.slug}`,
        image: `${baseUrl}${r.heroImage}`,
        telephone: '+31630037257',
        email: 'info@webvastgoed.nl',
        priceRange: '€300 - €2500',
        areaServed: [r.city, ...r.surrounding].map((place) => ({
          '@type': 'City',
          name: place,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: r.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  })),
];

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

for (const route of ROUTES) {
  const canonicalUrl = route.isHome ? `${baseUrl}/` : `${baseUrl}${route.path}`;
  const ogImage = route.ogImage || `${baseUrl}/assets/marktplaats_1_onpoint_koeriers.jpg`;
  const ogType = route.isArticle ? 'article' : 'website';

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
  ];
  if (route.isArticle) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Kennisbank & Advies',
      item: `${baseUrl}/kennisbank`,
    });
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: route.breadcrumb,
      item: canonicalUrl,
    });
  } else if (route.isRegio) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'SEO & Regio',
      item: `${baseUrl}/digitale-groei`,
    });
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: route.breadcrumb,
      item: canonicalUrl,
    });
  } else if (!route.isHome) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: route.breadcrumb,
      item: canonicalUrl,
    });
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const combinedSchema = Array.isArray(route.schema)
    ? [...route.schema, breadcrumbSchema]
    : route.schema
      ? [route.schema, breadcrumbSchema]
      : [breadcrumbSchema];

  // Render full static HTML body for Googlebot first-pass indexing
  const renderedAppHtml = renderRoute(route.path);

  let html = baseHtml
    .replace('<div id="root"></div>', `<div id="root">${renderedAppHtml}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${ogImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${ogImage}" />`
    )
    .replace(
      route.isHome
        ? /(?!)/
        : /\s*<!-- Preload Homepage LCP Showcase & Hero Backdrop Images -->[\s\S]*?<link\s+rel="preload"[^>]*marktplaats_1_onpoint_koeriers\.jpg[^>]*\/>/,
      ''
    )
    .replace(
      '</head>',
      `    <script id="jsonld-schema" type="application/ld+json">${JSON.stringify(combinedSchema)}</script>\n  </head>`
    );

  if (route.isHome) {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    const cleanRoute = route.path.replace(/^\//, '');
    const routeDir = path.join(distDir, cleanRoute);
    fs.mkdirSync(routeDir, { recursive: true });
    // Write both dist/<route>/index.html AND dist/<route>.html for Vercel cleanUrls & direct directory lookup
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
    fs.writeFileSync(path.join(distDir, `${cleanRoute}.html`), html, 'utf8');
  }
}

// Remove temporary SSR build artifacts
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered full SSR HTML + JSON-LD for ${ROUTES.length} routes.`);
