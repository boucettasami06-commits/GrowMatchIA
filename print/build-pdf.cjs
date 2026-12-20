// Génère le PDF imprimable de la carte cadeau (A6 paysage, recto + verso).
// Usage : node print/build-pdf.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'carte-cadeau-a6.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, 'carte-cadeau-madriz-a6.pdf'), width: '148mm', height: '105mm', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
