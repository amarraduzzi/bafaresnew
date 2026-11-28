import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { SEO, BUSINESS, SITE_URL, LANG_PATH } from './src/seo/seo';
import { MENU_ITEMS } from './src/data/menuData';
import { CATEGORIES } from './src/data/categories';
import type { Language } from './src/types';

// ============================================================
// Bij elke build maakt deze plugin drie echte HTML-pagina's:
//   /        (Frans)   /ar/  (Arabisch)   /en/  (Engels)
// met per taal: title, description, canonical, hreflang, Open Graph,
// schema.org (Restaurant + Café, menu, FAQ) en de volledige tekst
// (H1, petit-déjeuner, menu, FAQ, adres) in de HTML zelf.
// Zo leest Google, Bing, ChatGPT en WhatsApp alles zonder JavaScript.
// React neemt daarna de pagina over met de geanimeerde site.
// Plus robots.txt en sitemap.xml.
// ============================================================

const LANGS: Language[] = ['fr', 'ar', 'en'];
const url = (l: Language) => SITE_URL + LANG_PATH[l];
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const nameOf = (m: (typeof MENU_ITEMS)[number], l: Language) => (l === 'ar' ? m.nameAr : l === 'en' ? m.nameEn : m.nameFr);
const descOf = (m: (typeof MENU_ITEMS)[number], l: Language) => (l === 'ar' ? m.descAr : l === 'en' ? m.descEn : m.descFr) || '';
const catLabel = (c: (typeof CATEGORIES)[number], l: Language) => (l === 'ar' ? c.labelAr : l === 'en' ? c.labelEn : c.labelFr);
const sections = CATEGORIES.filter((c) => c.id !== 'all')
  .map((c) => ({ c, items: MENU_ITEMS.filter((m) => m.category === c.id) }))
  .filter((s) => s.items.length);

const prices = MENU_ITEMS.map((m) => m.price);
const PRICE_RANGE = `${Math.min(...prices)}-${Math.max(...prices)} MAD`;

function schema(l: Language) {
  const s = SEO[l];
  const id = SITE_URL + '/#bafares';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Restaurant', 'CafeOrCoffeeShop'],
        '@id': id,
        name: BUSINESS.name,
        alternateName: ['Ba Fares', 'Bafares', 'با فارس', 'Laiterie Ba Fares'],
        description: s.description,
        url: url(l),
        logo: SITE_URL + '/icon-512.png',
        image: [
          SITE_URL + '/petit-dejeuner-ba-fares-rabat.jpg',
          SITE_URL + '/og-image.jpg',
          SITE_URL + '/laiterie-ba-fares-rabat.jpg',
        ],
        telephone: BUSINESS.phoneIntl,
        foundingDate: BUSINESS.founded,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${BUSINESS.street}, ${BUSINESS.district}`,
          addressLocality: BUSINESS.city,
          addressCountry: BUSINESS.country,
        },
        geo: { '@type': 'GeoCoordinates', latitude: 34.0151702, longitude: -6.8461377 },
        hasMap: BUSINESS.maps,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: BUSINESS.opens,
            closes: BUSINESS.closes,
          },
        ],
        servesCuisine: ['Moroccan', 'Breakfast', 'Marocaine', 'Petit-déjeuner', 'Laiterie'],
        priceRange: PRICE_RANGE,
        currenciesAccepted: 'MAD',
        sameAs: [BUSINESS.instagram],
        hasMenu: {
          '@type': 'Menu',
          name: s.menuTitle,
          url: url(l) + '#menu',
          inLanguage: s.htmlLang,
          hasMenuSection: sections.map(({ c, items }) => ({
            '@type': 'MenuSection',
            name: catLabel(c, l),
            hasMenuItem: items.map((m) => ({
              '@type': 'MenuItem',
              name: nameOf(m, l),
              ...(descOf(m, l) ? { description: descOf(m, l) } : {}),
              offers: { '@type': 'Offer', price: String(m.price), priceCurrency: 'MAD' },
            })),
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL + '/',
        name: BUSINESS.name,
        inLanguage: ['fr', 'ar', 'en'],
        publisher: { '@id': id },
      },
      {
        '@type': 'FAQPage',
        '@id': url(l) + '#faq',
        inLanguage: s.htmlLang,
        mainEntity: s.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

function head(l: Language) {
  const s = SEO[l];
  const alt = LANGS.map((x) => `<link rel="alternate" hreflang="${SEO[x].htmlLang}" href="${url(x)}" />`).join('\n    ');
  const ogAlt = LANGS.filter((x) => x !== l)
    .map((x) => `<meta property="og:locale:alternate" content="${SEO[x].ogLocale}" />`)
    .join('\n    ');
  return `<title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.description)}" />
    <link rel="canonical" href="${url(l)}" />
    ${alt}
    <link rel="alternate" hreflang="x-default" href="${url('fr')}" />
    <meta property="og:type" content="restaurant" />
    <meta property="og:site_name" content="Ba Fares 1957" />
    <meta property="og:title" content="${esc(s.title)}" />
    <meta property="og:description" content="${esc(s.description)}" />
    <meta property="og:url" content="${url(l)}" />
    <meta property="og:image" content="${SITE_URL}/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(s.breakfast.title)}" />
    <meta property="og:locale" content="${s.ogLocale}" />
    ${ogAlt}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="geo.region" content="MA-RAB" />
    <meta name="geo.placename" content="Rabat" />
    <script type="application/ld+json">${JSON.stringify(schema(l)).replace(/</g, '\\u003c')}</script>`;
}

// Tekstversie van de site. Zichtbaar alleen als JavaScript niet laadt;
// React vervangt dit blok direct bij het opstarten.
function body(l: Language) {
  const s = SEO[l];
  const nav = LANGS.map((x) => `<a href="${LANG_PATH[x]}" hreflang="${SEO[x].htmlLang}">${x === 'ar' ? 'عربي' : x.toUpperCase()}</a>`).join(' · ');
  const bf = MENU_ITEMS.filter((m) => m.category === 'breakfast')
    .map((m) => `<li><strong>${esc(nameOf(m, l))}</strong> · ${m.price} ${s.breakfast.dh}<br />${esc(descOf(m, l))}</li>`)
    .join('');
  const menu = sections
    .map(
      ({ c, items }) =>
        `<h3>${esc(catLabel(c, l))}</h3><ul>${items
          .map((m) => `<li>${esc(nameOf(m, l))} · ${m.price} ${s.breakfast.dh}${descOf(m, l) ? ` · ${esc(descOf(m, l))}` : ''}</li>`)
          .join('')}</ul>`,
    )
    .join('');
  const faq = s.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
  return `<div class="ssr">
      <header><nav>${nav}</nav></header>
      <main>
        <h1>${esc(s.h1)}</h1>
        <p>${esc(s.intro)}</p>
        <section id="petit-dejeuner"><h2>${esc(s.breakfast.title)}</h2><p>${esc(s.breakfast.kicker)}. ${esc(s.breakfast.text)}</p><ul>${bf}</ul></section>
        <section id="menu"><h2>${esc(s.menuTitle)}</h2>${menu}</section>
        <section id="faq"><h2>${esc(s.faqTitle)}</h2>${faq}</section>
        <section id="nous-trouver"><h2>${esc(s.addressTitle)}</h2><p>${esc(s.address)}</p><p><a href="tel:${BUSINESS.phoneIntl}">${BUSINESS.phoneLocal}</a></p><h2>${esc(s.hoursTitle)}</h2><p>${esc(s.hours)}</p><p><a href="${BUSINESS.instagram}">Instagram @bafares.1957</a></p></section>
      </main>
    </div>`;
}

function page(tpl: string, l: Language) {
  return tpl
    .replace(/<html[^>]*>/, `<html lang="${SEO[l].htmlLang}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" class="scroll-smooth">`)
    .replace('<!--SEO_HEAD-->', head(l))
    .replace('<!--SEO_BODY-->', body(l));
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const alts = LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${SEO[x].htmlLang}" href="${url(x)}"/>`).join('\n');
  const entries = LANGS.map(
    (l) => `  <url>
    <loc>${url(l)}</loc>
    <lastmod>${today}</lastmod>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('fr')}"/>
  </url>`,
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

export function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'bafares-seo',
    configResolved(c) {
      config = c;
    },
    // Tijdens ontwikkelen: Franse versie invullen zodat de preview klopt
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (ctx.server) return page(html, 'fr');
        return html; // bij de build doet closeBundle het per taal
      },
    },
    closeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      const file = path.join(out, 'index.html');
      if (!fs.existsSync(file)) return;
      const tpl = fs.readFileSync(file, 'utf8');
      for (const l of LANGS) {
        const dir = path.join(out, LANG_PATH[l]);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), page(tpl, l));
      }
      fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap());
      fs.writeFileSync(
        path.join(out, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      );
    },
  };
}
