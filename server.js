'use strict';

const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Static assets ─────────────────────────────────────────── */
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));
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
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
  <meta name="description" content="Medusa Bar · Cocktails · Fumoir · Events · Schindellegi"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Montserrat:wght@300;400;500;700&display=swap" rel="stylesheet"/>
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

// Admin (placeholder — füge hier später deine Admin-Komponenten hinzu)
app.get('/admin', (req, res) => {
  const page = buildPage(['admin-placeholder'], 'Medusa Bar — Admin');
  res.send(page);
});

/* ── Start ─────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n  Medusa Bar  →  http://localhost:${PORT}`);
  console.log(`  Admin       →  http://localhost:${PORT}/admin\n`);
});
