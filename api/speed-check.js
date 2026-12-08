import dns from 'node:dns/promises';
import net from 'node:net';

const MAX_HTML_BYTES = 350 * 1024;
const MAX_REDIRECTS = 5;
const PROBE_TIMEOUT_MS = 8500;
const PSI_TIMEOUT_MS = process.env.PAGESPEED_API_KEY ? 16000 : 10000;

const BLOCKED_HOST_SUFFIXES = [
  '.local',
  '.internal',
  '.localhost',
  '.arpa',
  '.lan',
  '.home',
  '.corp',
];

const AUDIT_TRANSLATIONS = {
  'render-blocking-resources': {
    title: 'Scripts en stijlbladen blokkeren het eerste beeld',
    detail: 'Op 4G moet de telefoon eerst losse CSS- en JavaScript-bestanden downloaden voordat uw pagina zichtbaar wordt.',
  },
  'server-response-time': {
    title: 'Trage eerste reactietijd van de server (TTFB)',
    detail: 'De hostingserver doet er te lang over om de eerste pagina-opbouw terug te sturen (vaak door PHP of database-queries).',
  },
  'unused-javascript': {
    title: 'Ongebruikte JavaScript vertraagt mobiele telefoons',
    detail: 'Uw site laadt grote hoeveelheden plugin- of thema-code die op deze pagina niet eens worden gebruikt.',
  },
  'unused-css-rules': {
    title: 'Grote ongebruikte CSS-bestanden',
    detail: 'Standaard thema-bestanden bevatten duizenden regels opmaak die elke mobiele bezoeker onnodig moet inladen.',
  },
  'modern-image-formats': {
    title: 'Afbeeldingen staan niet in modern WebP- of AVIF-formaat',
    detail: 'Zware JPG- of PNG-foto’s vreten 4G-data en vertragen vooral de hero-afbeelding bovenin.',
  },
  'uses-responsive-images': {
    title: 'Foto’s worden groter ingeladen dan het telefoonscherm',
    detail: 'Mobiele bezoekers downloaden desktop-foto’s die daarna klein worden geschaald.',
  },
  'uses-optimized-images': {
    title: 'Afbeeldingen zijn onvoldoende gecomprimeerd',
    detail: 'Zonder moderne compressie kost het laden van foto’s op mobiel al snel extra seconden.',
  },
  'offscreen-images': {
    title: 'Foto’s onderaan de pagina laden te vroeg mee',
    detail: 'Door lazy loading toe te passen opent de bovenkant van uw site veel sneller.',
  },
  'total-byte-weight': {
    title: 'Totale paginagrootte is zwaar voor mobiel 4G',
    detail: 'Hoe meer megabytes de browser moet ophalen, hoe sneller bezoekers op mobiel afhaken.',
  },
  'dom-size': {
    title: 'Complexe paginastructuur (veel geneste blokken)',
    detail: 'Pagebuilders zoals Elementor of Divi maken honderden extra HTML-lagen aan die mobiele browsers vertragen.',
  },
  'uses-text-compression': {
    title: 'Geen moderne tekstcompressie (Brotli/Gzip)',
    detail: 'De server verstuurt HTML en scripts ongecomprimeerd, waardoor elke aanvraag onnodig veel data kost.',
  },
  'bootup-time': {
    title: 'Mobiele processor heeft moeite met scriptverwerking',
    detail: 'Zware scripts houden de pagina vast zodat bezoekers pas laat kunnen scrollen of klikken.',
  },
  'mainthread-work-breakdown': {
    title: 'De browser is te lang bezig met het opbouwen van de pagina',
    detail: 'Zware thema’s en externe trackers blokkeren de hoofdthread op mobiele toestellen.',
  },
  'third-party-summary': {
    title: 'Externe trackers en widgets remmen de laadtijd af',
    detail: 'Losse embeds, chatwidgets en marketingscripts vertragen het moment waarop uw site reageert.',
  },
  'redirects': {
    title: 'Onnodige doorverwijzingen bij het openen van de URL',
    detail: 'Elke extra redirect (bijv. http naar https naar www) voegt op 4G direct vertraging toe.',
  },
};

function sendJson(res, status, payload, cacheControl = 'no-store') {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

function isPrivateIpv4(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 192 && b === 0) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateIp(ip) {
  const ipVersion = net.isIP(ip);
  if (ipVersion === 4) {
    return isPrivateIpv4(ip);
  }
  if (ipVersion === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::1' || lower === '::') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return true;
    }
    if (lower.startsWith('::ffff:')) {
      const mapped = lower.slice(7);
      if (net.isIP(mapped) === 4) return isPrivateIpv4(mapped);
    }
    return false;
  }
  return true;
}

function normalizeAndValidateUrl(rawInput) {
  const cleaned = String(rawInput || '').trim().replace(/^["']+|["']+$/g, '');
  if (!cleaned || cleaned.length > 240) {
    return { error: 'Vul een geldige website-URL in, bijvoorbeeld uwbedrijf.nl.' };
  }

  const withProtocol = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;

  let parsed;
  try {
    parsed = new URL(withProtocol);
  } catch {
    return { error: 'Dit lijkt geen geldige URL. Gebruik bijvoorbeeld uwbedrijf.nl.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { error: 'Alleen publieke http- en https-websites kunnen worden getest.' };
  }

  if (parsed.username || parsed.password) {
    return { error: 'URL’s met inloggegevens worden niet ondersteund.' };
  }

  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    return { error: 'Alleen standaard webpoorten (80/443) kunnen worden getest.' };
  }

  const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
  if (!host || !host.includes('.') || host === 'localhost') {
    return { error: 'Vul een compleet domein in met extensie, zoals uwbedrijf.nl.' };
  }

  if (BLOCKED_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    return { error: 'Lokale of interne adressen kunnen niet worden getest.' };
  }

  if (net.isIP(host)) {
    return { error: 'Vul een domeinnaam in plaats van een los IP-adres in.' };
  }

  if (!/^[a-z0-9.-]+$/.test(host)) {
    return { error: 'De opgegeven domeinnaam bevat ongeldige tekens.' };
  }

  return { url: parsed.toString(), hostname: host };
}

async function assertPublicHost(hostname) {
  let records;
  try {
    records = await dns.lookup(hostname, { all: true });
  } catch {
    throw new Error('DNS_FAILED');
  }
  if (!records || records.length === 0) {
    throw new Error('DNS_FAILED');
  }
  for (const rec of records) {
    if (isPrivateIp(rec.address)) {
      throw new Error('PRIVATE_HOST');
    }
  }
}

async function readLimitedText(response, maxBytes) {
  if (!response.body) return { text: '', bytes: 0 };
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      if (total + value.byteLength > maxBytes) {
        const remaining = maxBytes - total;
        if (remaining > 0) {
          chunks.push(value.subarray(0, remaining));
          total += remaining;
        }
        await reader.cancel();
        break;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } catch {
    // Keep partial HTML already downloaded if stream closed early
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return {
    text: new TextDecoder('utf-8', { fatal: false }).decode(merged),
    bytes: total,
  };
}

function detectPlatform(html, headers) {
  const lower = html.toLowerCase();
  const poweredBy = (headers.get('x-powered-by') || '').toLowerCase();
  const server = (headers.get('server') || '').toLowerCase();

  const hasWp =
    lower.includes('/wp-content/') ||
    lower.includes('/wp-includes/') ||
    lower.includes('name="generator" content="wordpress');

  if (hasWp) {
    if (lower.includes('elementor')) return { name: 'WordPress + Elementor', isLegacyCms: true };
    if (lower.includes('et_pb_') || lower.includes('divi')) return { name: 'WordPress + Divi', isLegacyCms: true };
    if (lower.includes('wpbakery') || lower.includes('vc_row')) return { name: 'WordPress + WPBakery', isLegacyCms: true };
    if (lower.includes('woocommerce')) return { name: 'WordPress + WooCommerce', isLegacyCms: true };
    return { name: 'WordPress', isLegacyCms: true };
  }

  if (lower.includes('wixstatic.com') || lower.includes('wix.com')) {
    return { name: 'Wix', isLegacyCms: true };
  }
  if (lower.includes('squarespace.com') || lower.includes('static1.squarespace')) {
    return { name: 'Squarespace', isLegacyCms: true };
  }
  if (lower.includes('cdn.shopify.com') || lower.includes('shopify-section')) {
    return { name: 'Shopify', isLegacyCms: false };
  }
  if (lower.includes('webflow.com') || lower.includes('data-wf-site')) {
    return { name: 'Webflow', isLegacyCms: false };
  }
  if (lower.includes('joomla') || lower.includes('/media/system/js/')) {
    return { name: 'Joomla', isLegacyCms: true };
  }
  if (lower.includes('__next_data__') || lower.includes('/_next/static/')) {
    return { name: 'Next.js (Modern)', isLegacyCms: false };
  }
  if (lower.includes('/assets/index-') || lower.includes('data-vite') || server.includes('vercel')) {
    return { name: 'Moderne React / Cloud', isLegacyCms: false };
  }
  if (poweredBy.includes('php')) {
    return { name: 'PHP / Traditionele CMS', isLegacyCms: true };
  }

  return { name: 'Maatwerk / Overig', isLegacyCms: false };
}

function analyzeHtml(html, headers) {
  const platform = detectPlatform(html, headers);

  const scriptTags = html.match(/<script\b[^>]*>/gi) || [];
  const externalScripts = scriptTags.filter((tag) => /\bsrc\s*=/i.test(tag));
  const blockingScripts = externalScripts.filter(
    (tag) => !/\b(defer|async)\b/i.test(tag) && !/\btype\s*=\s*["']module["']/i.test(tag)
  );

  const stylesheetTags =
    html.match(/<link\b[^>]*rel\s*=\s*["'][^"']*stylesheet[^"']*["'][^>]*>/gi) || [];

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const lazyImages = imgTags.filter((tag) => /\bloading\s*=\s*["']lazy["']/i.test(tag));
  const modernImages = imgTags.filter((tag) => /\.(webp|avif)(\?|["'\s>])/i.test(tag));

  const hasViewport = /<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i.test(html);
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';
  const hasMetaDescription =
    /<meta\b[^>]*name\s*=\s*["']description["'][^>]*content\s*=\s*["'][^"']{10,}["']/i.test(html) ||
    /<meta\b[^>]*content\s*=\s*["'][^"']{10,}["'][^>]*name\s*=\s*["']description["']/i.test(html);
  const hasH1 = /<h1\b[^>]*>/i.test(html);
  const hasJsonLd = /application\/ld\+json/i.test(html);

  return {
    platform: platform.name,
    isLegacyCms: platform.isLegacyCms,
    scriptCount: externalScripts.length,
    blockingScriptCount: blockingScripts.length,
    stylesheetCount: stylesheetTags.length,
    imageCount: imgTags.length,
    lazyImageCount: lazyImages.length,
    modernImageCount: modernImages.length,
    hasViewport,
    hasTitle: titleText.length >= 10,
    hasMetaDescription,
    hasH1,
    hasJsonLd,
  };
}

async function probeWebsite(initialUrl) {
  let currentUrl = initialUrl;
  let redirects = 0;
  let response = null;
  const startTime = Date.now();
  let ttfbMs = 0;

  while (redirects <= MAX_REDIRECTS) {
    const parsed = new URL(currentUrl);
    await assertPublicHost(parsed.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);

    try {
      const reqStart = Date.now();
      response = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36 WebvastgoedSpeedCheck/1.0',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'nl-NL,nl;q=0.9,en;q=0.7',
        },
      });
      ttfbMs = Date.now() - reqStart;
    } finally {
      clearTimeout(timer);
    }

    if (response.status >= 300 && response.status < 400 && response.headers.get('location')) {
      const nextUrl = new URL(response.headers.get('location'), currentUrl).toString();
      const validated = normalizeAndValidateUrl(nextUrl);
      if (validated.error) {
        throw new Error('UNSAFE_REDIRECT');
      }
      currentUrl = validated.url;
      redirects += 1;
      continue;
    }
    break;
  }

  if (!response) {
    throw new Error('NO_RESPONSE');
  }

  const { text: html, bytes } = await readLimitedText(response, MAX_HTML_BYTES);
  const totalProbeMs = Date.now() - startTime;
  const htmlMetrics = analyzeHtml(html, response.headers);

  const encoding = (response.headers.get('content-encoding') || '').toLowerCase();
  const hasCompression = encoding.includes('br') || encoding.includes('gzip') || encoding.includes('deflate');
  const hasHsts = Boolean(response.headers.get('strict-transport-security'));
  const isHttps = currentUrl.startsWith('https://');

  return {
    finalUrl: currentUrl,
    statusCode: response.status,
    redirects,
    ttfbMs,
    totalProbeMs,
    htmlKb: Math.round(bytes / 1024),
    isHttps,
    hasCompression,
    encoding: encoding || 'geen',
    hasHsts,
    ...htmlMetrics,
  };
}

function formatSavings(audit) {
  const details = audit?.details;
  if (details?.overallSavingsMs && details.overallSavingsMs >= 150) {
    const sec = (details.overallSavingsMs / 1000).toFixed(1).replace('.', ',');
    return `Potentie: circa ${sec} sec sneller`;
  }
  if (details?.overallSavingsBytes && details.overallSavingsBytes >= 40 * 1024) {
    const kb = Math.round(details.overallSavingsBytes / 1024);
    return kb >= 1024
      ? `Potentie: ${(kb / 1024).toFixed(1).replace('.', ',')} MB lichter`
      : `Potentie: ${kb} KB lichter`;
  }
  if (audit?.displayValue) {
    return audit.displayValue;
  }
  return null;
}

async function fetchPageSpeed(targetUrl) {
  const apiUrl = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  apiUrl.searchParams.set('url', targetUrl);
  apiUrl.searchParams.set('strategy', 'mobile');
  apiUrl.searchParams.append('category', 'performance');
  apiUrl.searchParams.append('category', 'seo');
  apiUrl.searchParams.set('locale', 'nl');
  if (process.env.PAGESPEED_API_KEY) {
    apiUrl.searchParams.set('key', process.env.PAGESPEED_API_KEY);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PSI_TIMEOUT_MS);

  let res;
  try {
    res = await fetch(apiUrl.toString(), {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    throw new Error(`PSI_HTTP_${res.status}`);
  }

  const data = await res.json();
  const lighthouse = data?.lighthouseResult;
  if (!lighthouse?.categories?.performance) {
    throw new Error('PSI_EMPTY');
  }

  const audits = lighthouse.audits || {};
  const perfScore = Math.round((lighthouse.categories.performance.score ?? 0) * 100);
  const seoScore =
    lighthouse.categories.seo?.score != null
      ? Math.round(lighthouse.categories.seo.score * 100)
      : null;

  const lcpMs = Math.round(audits['largest-contentful-paint']?.numericValue ?? 0);
  const fcpMs = Math.round(audits['first-contentful-paint']?.numericValue ?? 0);
  const tbtMs = Math.round(audits['total-blocking-time']?.numericValue ?? 0);
  const cls = Number((audits['cumulative-layout-shift']?.numericValue ?? 0).toFixed(2));
  const speedIndexMs = Math.round(audits['speed-index']?.numericValue ?? 0);
  const totalBytes = Math.round(audits['total-byte-weight']?.numericValue ?? 0);

  const opportunities = Object.entries(AUDIT_TRANSLATIONS)
    .map(([key, copy]) => {
      const audit = audits[key];
      if (!audit || audit.score === null || audit.score >= 0.9) return null;
      const weight =
        (audit.details?.overallSavingsMs || 0) +
        (1 - audit.score) * 1000;
      return {
        id: key,
        title: copy.title,
        detail: copy.detail,
        impact: formatSavings(audit),
        severity: audit.score < 0.5 ? 'high' : 'medium',
        weight,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map(({ weight: _w, ...rest }) => rest);

  return {
    finalUrl: lighthouse.finalUrl || targetUrl,
    performanceScore: perfScore,
    seoScore,
    lcpMs,
    fcpMs,
    tbtMs,
    cls,
    speedIndexMs,
    totalBytes,
    opportunities,
  };
}

function buildProbeFallbackScore(probe) {
  let perf = 98;
  const issues = [];

  if (probe.ttfbMs > 1200) {
    perf -= 28;
    issues.push({
      id: 'ttfb-high',
      title: `Trage serverreactie (${(probe.ttfbMs / 1000).toFixed(2).replace('.', ',')} sec)`,
      detail: 'Uw server reageert pas laat op een eerste verzoek. Op mobiel 4G wacht een bezoeker dan tegen een wit scherm aan.',
      impact: 'Doelwaarde: onder 0,4 sec',
      severity: 'high',
    });
  } else if (probe.ttfbMs > 550) {
    perf -= 14;
    issues.push({
      id: 'ttfb-med',
      title: `Serverreactie kan merkbaar sneller (${probe.ttfbMs} ms)`,
      detail: 'Een vooraf gerenderde cloud-architectuur stuurt pagina’s doorgaans binnen 100 tot 300 ms terug.',
      impact: 'Directe winst op eerste weergave',
      severity: 'medium',
    });
  }

  if (probe.blockingScriptCount >= 4) {
    perf -= Math.min(24, probe.blockingScriptCount * 4);
    issues.push({
      id: 'blocking-scripts',
      title: `${probe.blockingScriptCount} blokkerende scripts in de pagina-opbouw`,
      detail: 'Scripts zonder defer of async pauzeren het tekenen van uw website op smartphones.',
      impact: `${probe.scriptCount} externe scripts totaal`,
      severity: 'high',
    });
  } else if (probe.blockingScriptCount >= 2) {
    perf -= 9;
    issues.push({
      id: 'blocking-scripts-med',
      title: `${probe.blockingScriptCount} scripts vertragen het eerste beeld`,
      detail: 'Door scripts slimmer te bundelen opent uw site op 4G direct zichtbaar.',
      impact: `${probe.scriptCount} externe scripts gevonden`,
      severity: 'medium',
    });
  }

  if (probe.stylesheetCount >= 6) {
    perf -= Math.min(18, (probe.stylesheetCount - 3) * 3);
    issues.push({
      id: 'many-stylesheets',
      title: `${probe.stylesheetCount} losse CSS-stijlbladen gedetecteerd`,
      detail: 'Veel losse plugin-stijlbladen zorgen op 4G voor extra netwerkrondes voordat tekst en knoppen verschijnen.',
      impact: 'Typisch voor zware thema’s en plugins',
      severity: 'high',
    });
  }

  if (probe.isLegacyCms) {
    perf -= 10;
    issues.push({
      id: 'legacy-cms',
      title: `${probe.platform} gedetecteerd`,
      detail: 'Traditionele CMS-thema’s en pagebuilders laden op mobiel vaak veel overbodige code en vereisen doorlopend plugin-onderhoud.',
      impact: 'Overstap naar maatwerk halveert vaak de laadtijd',
      severity: 'medium',
    });
  }

  if (!probe.isHttps) {
    perf -= 15;
    issues.push({
      id: 'no-https',
      title: 'Geen beveiligde HTTPS-verbinding actief',
      detail: 'Browsers tonen een waarschuwing “Niet veilig” en Google plaatst sites zonder SSL lager.',
      impact: 'Direct verlies van vertrouwen',
      severity: 'high',
    });
  }

  if (!probe.hasCompression && probe.htmlKb > 15) {
    perf -= 8;
    issues.push({
      id: 'no-compression',
      title: 'Geen Brotli- of Gzip-compressie op HTML',
      detail: 'De server comprimeert de pagina niet, waardoor mobiele bezoekers meer data moeten binnenhalen.',
      impact: `HTML-basis: ${probe.htmlKb} KB`,
      severity: 'medium',
    });
  }

  if (probe.imageCount >= 4 && probe.modernImageCount === 0) {
    perf -= 7;
    issues.push({
      id: 'legacy-images',
      title: 'Geen moderne WebP- of AVIF-afbeeldingen gevonden',
      detail: 'Moderne beeldformaten zijn gemiddeld 30 tot 60 procent kleiner op mobiele netwerken.',
      impact: `${probe.imageCount} afbeeldingen gecontroleerd`,
      severity: 'medium',
    });
  }

  let seo = 100;
  if (!probe.hasViewport) {
    seo -= 30;
    issues.push({
      id: 'no-viewport',
      title: 'Mobiele viewport-instelling ontbreekt',
      detail: 'Zonder viewport meta-tag schaalt de website niet netjes mee op telefoonschermen.',
      impact: 'Kritisch voor mobiele bezoekers',
      severity: 'high',
    });
  }
  if (!probe.hasTitle) seo -= 20;
  if (!probe.hasMetaDescription) {
    seo -= 18;
    issues.push({
      id: 'no-meta-desc',
      title: 'Meta-omschrijving voor Google ontbreekt',
      detail: 'Google kiest nu zelf een willekeurig stuk tekst onder uw zoekresultaat, wat klikken kost.',
      impact: 'Eenvoudige SEO-winst',
      severity: 'medium',
    });
  }
  if (!probe.hasH1) seo -= 12;
  if (!probe.hasJsonLd) seo -= 6;

  perf = Math.max(18, Math.min(99, Math.round(perf)));
  seo = Math.max(25, Math.min(100, Math.round(seo)));

  // Estimate realistic 4G visual load time based on measured TTFB + compressed wire size + blocking assets
  const effectiveHtmlKb = probe.hasCompression ? probe.htmlKb * 0.22 : probe.htmlKb;
  const extraStylesheets = Math.max(0, probe.stylesheetCount - 2);
  const estimatedLcpMs = Math.round(
    probe.ttfbMs +
      effectiveHtmlKb * 2.5 +
      probe.blockingScriptCount * 260 +
      extraStylesheets * 140 +
      (probe.isLegacyCms ? 950 : 120)
  );

  return {
    performanceScore: perf,
    seoScore: seo,
    lcpMs: Math.max(320, estimatedLcpMs),
    opportunities: issues.slice(0, 3),
  };
}

function buildVerdict(score, lcpMs) {
  const lcpSec = lcpMs ? (lcpMs / 1000).toFixed(1).replace('.', ',') : null;
  if (score >= 90) {
    return {
      tone: 'good',
      label: 'Sterke mobiele prestaties',
      summary: lcpSec
        ? `Uw website opent snel (circa ${lcpSec} sec op 4G). Wilt u controleren of de conversie en Google-structuur net zo scherp staan?`
        : 'Uw website scoort technisch sterk op mobiel. Controleer wel of tekst, conversie en SEO-structuur optimaal meewerken.',
    };
  }
  if (score >= 55) {
    return {
      tone: 'warn',
      label: 'Duidelijke winst mogelijk op 4G',
      summary: lcpSec
        ? `Met circa ${lcpSec} sec laadtijd op mobiel laat uw site kansen liggen. Zonder zware plugins en thema-code kan dit ruim onder de seconde.`
        : 'De basis staat, maar op een mobiele 4G-verbinding kost de huidige techniek merkbare laadtijd en aanvragen.',
    };
  }
  return {
    tone: 'slow',
    label: 'Uw site verliest bezoekers op mobiel',
    summary: lcpSec
      ? `Op 4G duurt het eerste hoofdbeeld circa ${lcpSec} sec. Veel mobiele bezoekers klikken na 3 seconden al terug naar de volgende aanbieder op Google.`
      : 'De huidige opbouw is zwaar voor mobiele bezoekers. Een schone React-architectuur lost dit direct bij de kern op.',
  };
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Gebruik een GET-aanvraag met ?url=uwbedrijf.nl.' });
  }

  const parsedReqUrl = new URL(req.url || '/', 'https://www.webvastgoed.nl');
  const rawUrl = req.query?.url || parsedReqUrl.searchParams.get('url');

  const validated = normalizeAndValidateUrl(rawUrl);
  if (validated.error) {
    return sendJson(res, 400, { error: validated.error });
  }

  try {
    await assertPublicHost(validated.hostname);
  } catch (err) {
    if (err.message === 'PRIVATE_HOST') {
      return sendJson(res, 400, { error: 'Interne of lokale netwerkadressen kunnen niet worden gescand.' });
    }
    return sendJson(res, 422, {
      error: `Het domein "${validated.hostname}" is niet gevonden. Controleer de spelling en probeer het opnieuw.`,
    });
  }

  const [probeResult, psiResult] = await Promise.allSettled([
    probeWebsite(validated.url),
    fetchPageSpeed(validated.url),
  ]);

  const probe = probeResult.status === 'fulfilled' ? probeResult.value : null;
  const psi = psiResult.status === 'fulfilled' ? psiResult.value : null;

  if (!probe && !psi) {
    return sendJson(res, 422, {
      error: `We konden ${validated.hostname} op dit moment niet bereiken. Controleer of de website online staat en publiek toegankelijk is.`,
    });
  }

  let performanceScore;
  let seoScore;
  let lcpMs;
  let fcpMs = null;
  let cls = null;
  let tbtMs = null;
  let totalBytes = null;
  let opportunities = [];
  let source = 'google-lighthouse';

  if (psi) {
    performanceScore = psi.performanceScore;
    seoScore = psi.seoScore ?? (probe ? buildProbeFallbackScore(probe).seoScore : null);
    lcpMs = psi.lcpMs;
    fcpMs = psi.fcpMs;
    cls = psi.cls;
    tbtMs = psi.tbtMs;
    totalBytes = psi.totalBytes;
    opportunities = psi.opportunities;

    if (opportunities.length === 0 && probe) {
      const probeCheck = buildProbeFallbackScore(probe);
      opportunities = probeCheck.opportunities.slice(0, 2);
    }
  } else {
    source = 'live-probe';
    const fallback = buildProbeFallbackScore(probe);
    performanceScore = fallback.performanceScore;
    seoScore = fallback.seoScore;
    lcpMs = fallback.lcpMs;
    opportunities = fallback.opportunities;
  }

  const finalUrl = psi?.finalUrl || probe?.finalUrl || validated.url;
  let displayHost = validated.hostname;
  try {
    displayHost = new URL(finalUrl).hostname.replace(/^www\./, '');
  } catch {
    displayHost = validated.hostname.replace(/^www\./, '');
  }

  const verdict = buildVerdict(performanceScore, lcpMs);

  const payload = {
    checkedAt: new Date().toISOString(),
    source,
    sourceLabel:
      source === 'google-lighthouse'
        ? 'Live Google PageSpeed (Mobiel 4G)'
        : 'Live Technische Server- & Mobielmeting',
    domain: displayHost,
    finalUrl,
    performanceScore,
    seoScore,
    verdict,
    metrics: {
      lcpMs,
      fcpMs,
      tbtMs,
      cls,
      totalBytes,
      ttfbMs: probe?.ttfbMs ?? null,
      htmlKb: probe?.htmlKb ?? null,
      isHttps: probe ? probe.isHttps : finalUrl.startsWith('https://'),
      hasCompression: probe?.hasCompression ?? null,
      hasViewport: probe?.hasViewport ?? true,
      hasMetaDescription: probe?.hasMetaDescription ?? null,
      hasJsonLd: probe?.hasJsonLd ?? null,
      scriptCount: probe?.scriptCount ?? null,
      stylesheetCount: probe?.stylesheetCount ?? null,
    },
    platform: probe?.platform || 'Webapplicatie',
    isLegacyCms: probe?.isLegacyCms ?? false,
    opportunities:
      opportunities.length > 0
        ? opportunities
        : [
            {
              id: 'strong-tech',
              title: 'Geen grote technische blokkades gedetecteerd',
              detail: 'De basislaadtijd is netjes op orde. Extra groei zit vooral in sterke koppen, lokale SEO-pagina’s en snelle conversiepaden.',
              impact: 'Focus op conversie & aanvragen',
              severity: 'good',
            },
          ],
  };

  return sendJson(res, 200, payload, 'public, s-maxage=600, stale-while-revalidate=1800');
}
