import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = '.next/server/app/';
const paths = ['/', '/about', '/enterprise', '/government-contracting', '/contact', '/federal', '/ai-maturity-model', '/ai-maturity-assessment', '/roi-calculator', '/products/harpoon-ai', '/products/sturgeon-ai', '/products/empire-build-lab', '/products/govcon-command-center', '/terms', '/privacy'];
const output = path => readFileSync(root + (path === '/' ? 'index' : path.slice(1)) + '.html', 'utf8');
const pages = new Map(paths.map(path => [path, output(path).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')]));
for (const [path, html] of pages) test(path + ' renders with valid navigation and metadata', () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert(!/\{\{[a-z_]+\}\}|Draft for owner|coming soon|under construction/i.test(html));
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html);
  assert(canonical, path);
  assert.equal(new URL(canonical[1]).pathname, path);
  if (!process.env.NEXT_PUBLIC_SITE_URL) {
    assert.equal(new URL(canonical[1]).origin, 'https://trapiermanagement.com', path);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (href.startsWith('mailto:') || href.startsWith('https://')) continue;
    const url = new URL(href, 'https://example.test' + path);
    const dest = url.pathname;
    assert(pages.has(dest) || existsSync('public' + dest), path + ' links to ' + href);
    if (url.hash) assert(pages.get(dest).includes('id="' + url.hash.slice(1) + '"'), href);
  }
});
test('the corporate website, sitemap and business inbox use trapiermanagement.com', () => {
  const home = output('/');
  const schema = Array.from(home.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
    match => JSON.parse(match[1])).find(item => item['@type'] === 'Organization');
  assert.ok(schema);
  if (!process.env.NEXT_PUBLIC_SITE_URL) assert.equal(schema.url, 'https://trapiermanagement.com');
  const sitemap = readFileSync(root + 'sitemap.xml.body', 'utf8');
  const locations = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
  assert.ok(locations.length > 0);
  for (const location of locations) assert.equal(location.origin, schema.url);
  assert.equal(schema.email, 'info@trapiermanagement.com');
  assert.match(pages.get('/contact'), /href="mailto:info@trapiermanagement\.com"/);
});
test('founder portrait and federal capability statement', () => {
  for (const [path, html] of pages) {
    if (path === '/about') assert.match(html, /<img[^>]+harold-trapier\.webp/);
    else assert.doesNotMatch(html, /<img[^>]+harold-trapier\.webp/, path);
  }
  assert.match(pages.get('/'), /aria-label="Company capabilities"/);
  assert.equal(readFileSync('public/harold-trapier.webp').toString('ascii', 8, 12), 'WEBP');
  const statement = 'Trapier-Management-Capability-Statement.pdf';
  assert(pages.get('/federal').includes('href="/' + statement + '"'));
  assert.equal(readFileSync('public/' + statement).toString('ascii', 0, 5), '%PDF-');
});

test('enterprise positioning and truthful product showcase', () => {
  const home = pages.get('/');
  assert.match(home, /Different missions\. One accountable partner\./);
  assert.match(home, /Illustrative opportunity/);
  assert.match(home, /Not a live screenshot, award or customer performance result/);
  assert.match(home, /href="\/enterprise"/);
  assert.match(pages.get('/enterprise'), /not a customer case study or a performance claim/);
});

test('each maturity bar exposes its level to assistive technology', () => {
  const html = readFileSync('.next/server/app/index.html', 'utf8');
  const bars = html.match(/<span[^>]*aria-label="[^"]*: level \d of 5"[^>]*>/g) || [];
  assert.equal(bars.length, 8);
  for (const bar of bars) assert.match(bar, /role="img"/);
  // The hidden anti-spam field stays out of the tab order and the accessibility tree.
  const contact = readFileSync('.next/server/app/contact.html', 'utf8');
  const field = contact.match(/<input[^>]*name="confirm_details"[^>]*>/)?.[0] || '';
  for (const attribute of ['hidden=""', 'aria-hidden="true"', 'tabindex="-1"', 'autoComplete="off"']) assert.ok(field.includes(attribute), attribute);
});
