'use strict';

const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Static assets ─────────────────────────────────────────── */
app.use(express.static(path.join(__dirname)));
app.use('/css',    express.static(path.join(__dirname, 'public/css')));
app.use('/js',     express.static(path.join(__dirname, 'public/js')));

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

  const cssLinks = cssFiles.map(f =>
    `  <link rel="stylesheet" href="/css/${f}.css"/>`
  ).join('\n');

  const jsScripts = jsFiles.map(f =>
    `  <script src="/js/${f}.js" defer></script>`
  ).join('\n');

  const body = components.map(c => readComponent(c)).join('\n');

  return `<!DOCTYPE html>
<html lang="de">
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
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;700&display=swap" rel="stylesheet"/>
  <link rel="icon" href="/favicon.ico" type="image/x-icon"/>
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

${cssLinks}
${jsScripts}
</head>
<body>
${readComponent('svg-filters')}
${body}
</body>
</html>`;
}

/* ── Routes ────────────────────────────────────────────────── */

// Public website
app.get('/', (req, res) => {
  const page = buildPage([
    'nav', 'hero', 'about', 'drinks',
    'events', 'gallery', 'reservation',
    'contact', 'footer'
  ]);
  res.send(page);
});

/* ── Start ─────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n  Medusa Bar  →  http://localhost:${PORT}\n`);
});
