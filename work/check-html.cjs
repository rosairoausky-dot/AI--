const fs = require('fs');

const path = process.argv[2];
const html = fs.readFileSync(path, 'utf8');
let page = html;
let scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];

// The shareable output wraps the page in an escaped iframe srcdoc attribute.
// Decode that attribute so the same checker can validate both source and output.
if (!scripts.length) {
  const srcdoc = html.match(/srcdoc="([\s\S]*?)"\s*>/)?.[1];
  if (srcdoc) {
    page = srcdoc
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .replaceAll('&quot;', '"')
      .replaceAll('&#x27;', "'")
      .replaceAll('&amp;', '&');
    scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  }
}

if (!scripts.length) throw new Error('No inline script found');
new Function(scripts.at(-1)[1]);
const teamList = page.match(/const teams = \[([\s\S]*?)\n\s*\];/)?.[1] || '';
const schoolList = page.match(/const schools = \[([\s\S]*?)\n\s*\];/)?.[1] || '';

console.log(JSON.stringify({
  bytes: Buffer.byteLength(html),
  scripts: scripts.length,
  hasRoot: page.includes('id="wm-talent-map"'),
  hasSearch: page.includes('id="wm-search"'),
  hasMatrix: page.includes('id="wm-matrix-body"'),
  teams: (teamList.match(/\{id:'/g) || []).length,
  schools: (schoolList.match(/\{id:'/g) || []).length,
  escapedQuotes: (html.match(/\\"/g) || []).length,
  literalNewlines: (html.match(/\\n/g) || []).length
}, null, 2));
