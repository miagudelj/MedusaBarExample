'use strict';

const express     = require('express');
const compression = require('compression');
const fs          = require('fs');
const path        = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Gzip compression ─────────────────────────────────────── */
app.use(compression());

/* ── Static assets mit Cache-Header ───────────────────────── */
const cacheOpts = { maxAge: '7d', immutable: true };
app.use('/gallery', express.static(path.join(__dirname, 'gallery'), cacheOpts));
app.use('/css',     express.static(path.join(__dirname, 'public/css'), cacheOpts));
app.use('/js',      express.static(path.join(__dirname, 'public/js'), cacheOpts));
app.use(express.static(path.join(__dirname), { maxAge: '1d' }));

/* ── Template engine (simple file-include) ─────────────────── */
function readComponent(name) {
  const p = path.join(__dirname, 'components', name + '.html');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : `<!-- missing: ${name} -->`;
}

function buildPage(components, title = 'Medusa Bar — Schindellegi') {
  const cssFiles = [
    'variables', 'base', 'nav', 'hero',
    'sections', 'reservation', 'footer'
  ];
  const jsFiles = ['animation', 'nav', 'reveal', 'form'];

  /* Inline alles — 1 Request statt 11 */
  const cssInline = cssFiles.map(f => {
    const p = path.join(__dirname, 'public/css', f + '.css');
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  }).join('\n');

  const jsInline = jsFiles.map(f => {
    const p = path.join(__dirname, 'public/js', f + '.js');
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  }).join('\n');

  const body = components.map(c => readComponent(c)).join('\n');

  return `<!DOCTYPE html>
<html lang="de" class="loading">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
  <title>${title}</title>
  <meta name="description" content="Medusa Bar Schindellegi — Premium Cocktail Bar &amp; Fumoir im Kanton Schwyz. Signature Cocktails, Live Events, Private Reservierungen. Geöffnet Di–So."/>
  <meta name="keywords" content="Medusa Bar, Cocktailbar Schindellegi, Bar Schwyz, Fumoir, Cocktails, Events Schindellegi, Nachtleben Schwyz, Reservierung, Lounge Bar"/>
  <meta name="author" content="Medusa Bar"/>
  <meta name="robots" content="index, follow"/>
  <link rel="canonical" href="https://www.medusabar.ch/"/>

  <!-- Open Graph (Facebook, WhatsApp, etc.) -->
  <meta property="og:type" content="website"/>
  <meta property="og:title" content="Medusa Bar — Cocktail Bar &amp; Fumoir in Schindellegi"/>
  <meta property="og:description" content="Wo Mythos auf Moderne trifft. Premium Cocktails, Fumoir und unvergessliche Nächte in Schindellegi, Kanton Schwyz."/>
  <meta property="og:url" content="https://www.medusabar.ch/"/>
  <meta property="og:image" content="https://www.medusabar.ch/gallery/01.jpg"/>
  <meta property="og:locale" content="de_CH"/>
  <meta property="og:site_name" content="Medusa Bar"/>

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="Medusa Bar — Cocktail Bar &amp; Fumoir in Schindellegi"/>
  <meta name="twitter:description" content="Premium Cocktails, Live Events und Fumoir in Schindellegi. Reserviere jetzt deinen Tisch."/>
  <meta name="twitter:image" content="https://www.medusabar.ch/gallery/01.jpg"/>

  <!-- Geo -->
  <meta name="geo.region" content="CH-SZ"/>
  <meta name="geo.placename" content="Schindellegi"/>

  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;700&display=swap" onload="this.rel='stylesheet'"/>
  <noscript><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;700&display=swap" rel="stylesheet"/></noscript>
  <link rel="icon" href="/favicon.ico" type="image/x-icon"/>
  <style>
    html,body{background:#0a0305;color:#f0e4d8;margin:0}
    html.loading{overflow:hidden}
    #loader{position:fixed;inset:0;z-index:99999;background:#0a0305;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2rem;transition:opacity .4s}
    #loader.hide{opacity:0;pointer-events:none}
    #loader svg{width:48px;height:48px;animation:spin 1.2s linear infinite}
    #loader span{font-family:'Cormorant Garamond',Georgia,serif;font-size:1.1rem;font-style:italic;color:#c9a84c;letter-spacing:.1em}
    @keyframes spin{to{transform:rotate(360deg)}}
  </style>

  <!-- Structured Data (Google Rich Results) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    "name": "Medusa Bar",
    "description": "Premium Cocktail Bar & Fumoir in Schindellegi. Signature Cocktails, Live Events und unvergessliche Nächte.",
    "url": "https://www.medusabar.ch",
    "image": "https://www.medusabar.ch/gallery/01.jpg",
    "telephone": "",
    "email": "info@medusabar.ch",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Schindellegi",
      "addressRegion": "Schwyz",
      "addressCountry": "CH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 47.1775,
      "longitude": 8.7536
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Monday", "opens": "00:00", "closes": "00:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday","Wednesday","Thursday"], "opens": "20:00", "closes": "02:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday","Saturday"], "opens": "20:00", "closes": "04:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "18:00", "closes": "01:00" }
    ],
    "servesCuisine": "Cocktails, Drinks, Snacks",
    "priceRange": "$$",
    "currenciesAccepted": "CHF",
    "smokingAllowed": true,
    "hasMenu": {
      "@type": "Menu",
      "name": "Drinks & Food",
      "description": "Signature Cocktails, Classic Cocktails, Long Drinks, Weine, Bier, Snacks & Food"
    },
    "sameAs": []
  }
  </script>

  <style>${cssInline}</style>
</head>
<body>
<div id="loader">
  <svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#c9a84c" stroke-width="2" stroke-dasharray="80 40" stroke-linecap="round"/></svg>
  <span>Medusa Bar</span>
</div>
${readComponent('svg-filters')}
${body}
<script>${jsInline}</script>
</body>
</html>`;
}

/* ── Komponenten-Liste ─────────────────────────────────────── */
const components = [
  'nav', 'hero', 'about', 'drinks',
  'events', 'gallery', 'reservation',
  'contact', 'footer'
];

/* ── Routes ────────────────────────────────────────────────── */
app.get('/', (req, res) => {
  res.send(buildPage(components));
});

/* ── Start ─────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n  Medusa Bar  →  http://localhost:${PORT}\n`);
});
