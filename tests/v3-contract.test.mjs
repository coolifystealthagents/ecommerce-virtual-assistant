import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const readOptional = (path, fallback = '') => {
  const url = new URL(`../${path}`, import.meta.url);
  return existsSync(url) ? readFileSync(url, 'utf8') : fallback;
};

const shell = read('components/SiteChrome.tsx');
const primaryNav = read('components/PrimaryNav.tsx');
const layout = read('app/layout.tsx');
const contact = read('app/contact-us/page.tsx');
const contactCss = read('app/contact-us/contact.css');
const contactOptimizationCss = read('app/contact-us/contact-optimization.css');
const services = readOptional('lib/service-content.ts');
const servicePage = read('app/services/[slug]/page.tsx');
const blogPage = read('app/blog/[slug]/page.tsx');
const researchPage = read('app/research/[slug]/page.tsx');
const leadRoute = read('app/api/submit-lead/route.ts');
const leadForm = read('components/LeadForm.tsx');
const acrLeadDelivery = read('lib/acr-lead-delivery.ts');
const trackingRoute = read('app/ingest/track/route.ts');
const fallback = read('lib/lead-fallback-mattermost.ts');
const thankYou = read('app/thank-you/page.tsx');
const servicesIndex = read('app/services/page.tsx');
const servicePhoto = readOptional('components/ServicePhoto.tsx');
const privacy = read('app/privacy/page.tsx');
const about = read('app/about/page.tsx');
const nextConfig = read('next.config.mjs');
const proxy = read('proxy.ts');
const canonicalRequest = read('lib/canonical-request.ts');
const globals = read('app/globals.css');
const reviews = JSON.parse(readOptional('app/data/review-provenance.json', '{"source":"","records":[]}'));

function countMatches(value, expression) {
  return [...value.matchAll(expression)].length;
}

test('global shell has one subsidiary identity and literal parent attribution in header and footer', () => {
  assert.match(shell, /Powered by StealthAgents/g);
  assert.equal(countMatches(shell, /<ParentAttribution/g), 2);
  assert.match(primaryNav, /Home/);
  assert.match(primaryNav, /Services/);
  assert.match(primaryNav, /Contact Us/);
  assert.match(shell, /<PrimaryNav\s*\/>/);
  assert.deepEqual([...primaryNav.matchAll(/href:\s*'([^']+)'\s*,\s*label:\s*'([^']+)'/g)].map((match) => [match[1], match[2]]), [['/', 'Home'], ['/services', 'Services'], ['/contact-us', 'Contact Us']]);
  assert.match(primaryNav, /usePathname/);
  assert.match(primaryNav, /aria-current/);
  assert.match(primaryNav, /pathname\.startsWith\(`\$\{href\}\/`\)/);
  assert.match(primaryNav, /current === 'exact' \? 'page' : 'location'/);
  assert.match(globals, /\.site-header nav a\[aria-current\]/);
  assert.match(globals, /\.site-header nav a:active/);
  assert.doesNotMatch(shell, /TimedLeadModal|lead-modal-seen|setTimeout/);
  assert.match(layout, /skip-link/);
  assert.match(layout, /<main id="main-content" tabIndex=\{-1\}>/);
  assert.doesNotMatch(read('components/Marketing.tsx'), /<main/);
  assert.match(shell, /persistent-parent-attribution/);
  assert.doesNotMatch(globals, /persistent-parent-attribution[^}]*display:none/);
  assert.match(read('app/globals.css'), /\.split-hero-media\.artwork-media img\{object-fit:contain\}/);
  assert.match(about, /stealth-agents-team\.webp/);
  assert.match(read('components/Marketing.tsx'), /site\.heroImage/);
  assert.match(globals, /position:\s*sticky/);
});

test('contact page owns the required two-step conversion and parent-brand sequence', () => {
  assert.match(contact, /StealthAgents reviews/);
  assert.match(contact, /ReviewsMarquee/);
  assert.match(contact, /Official team, Bacolod/);
  assert.match(contact, /className="official-team-plate"[\s\S]*Official team, Bacolod/);
  assert.match(contact, /team-bacolod\.jpg/);
  assert.match(contact, /stealth-agents-logo-black\.png/);
  assert.doesNotMatch(contact, /go\.oncehub\.com|booking-frame|consultation-calendar/);
  assert.match(contactCss, /grid-template-columns/);
});

test('ten approved reviews remain distinct and provenance-backed', () => {
  assert.equal(reviews.source, 'https://stealthagents.com/');
  assert.equal(reviews.records.length, 10);
  assert.equal(new Set(reviews.records.map((record) => `${record.name}|${record.body}`)).size, 10);
  assert.ok(reviews.records.every((record) => record.name && record.body && record.headline));
});

test('review marquee renders one record per review and has no playback controls', () => {
  const marquee = read('components/ReviewsMarquee.tsx');
  assert.match(marquee, /requestAnimationFrame/);
  assert.match(marquee, /appendChild/);
  assert.match(marquee, /prefers-reduced-motion/);
  assert.doesNotMatch(marquee, /Play|Pause|Previous|Next|pagination|cloneNode/);
});

test('every service has route-specific long-form content and a distinct hero', () => {
  const slugs = [...services.matchAll(/["']slug["']\s*:\s*["']([^"']+)["']/g)].map((match) => match[1]);
  assert.equal(slugs.length, 6);
  assert.equal(new Set(slugs).size, 6);
  assert.equal(countMatches(services, /["']hero["']\s*:\s*["']\/images\/services\//g), 6);
  for (const key of ['audience', 'problem', 'inputs', 'workflow', 'deliverables', 'boundaries', 'qualityControls', 'scenarios', 'faqs']) {
    assert.equal(countMatches(services, new RegExp(`\\n\\s{4}["']${key}["']\\s*:`, 'g')), 6, `missing ${key}`);
  }
  assert.match(servicePage, /Related services/);
  assert.match(servicePage, /Quality controls/);
  assert.match(servicePage, /What remains with your team/);
});

test('homepage and services index use six distinct role-matched photographs with useful alternatives', () => {
  const marketing = read('components/Marketing.tsx');
  const photoPaths = [...marketing.matchAll(/\/images\/services\/photos\/[^'"}]+\.jpg/g)];
  assert.equal(photoPaths.length, 6);
  assert.equal(new Set(photoPaths.map((match) => match[0])).size, 6);
  assert.equal(countMatches(marketing, /photo\.photoAlt/g), 1);
  assert.match(marketing, /servicePhotos\[service\.slug\] \?\?/);
  assert.match(marketing, /href=\{`\/services\/\$\{service\.slug\}`\}/);
  for (const path of photoPaths.map((match) => match[0])) assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), `missing ${path}`);
  for (const phrase of ['updating product listings', 'reviewing an order exception', 'processing a customer return', 'monitoring marketplace activity', 'handling customer inquiries', 'checking warehouse inventory']) {
    assert.match(marketing, new RegExp(phrase, 'i'));
  }
});

test('services index and detail family use six distinct workplace photographs with stable responsive crops', () => {
  const expectedPhotos = [
    '/images/services/photography/product-listing-support.jpg',
    '/images/services/photography/order-management-support.jpg',
    '/images/services/photography/returns-support.jpg',
    '/images/services/photography/marketplace-support.jpg',
    '/images/services/photography/customer-support.jpg',
    '/images/services/photography/inventory-administration.jpg',
  ];
  const registeredPhotos = [...services.matchAll(/["']hero["']\s*:\s*["']([^"']+)["']/g)].map((match) => match[1]);
  assert.deepEqual(registeredPhotos, expectedPhotos);
  assert.equal(new Set(registeredPhotos).size, 6);
  for (const path of registeredPhotos) {
    assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), `missing ${path}`);
    assert.match(path, /\.jpg$/);
    for (const width of [640, 1200, 1600]) {
      const variant = path.replace(/\.jpg$/, `-${width}.webp`);
      assert.ok(existsSync(new URL(`../public${variant}`, import.meta.url)), `missing ${variant}`);
    }
  }
  for (const phrase of ['product sample', 'shipment records', 'opened return package', 'sales-channel operations', 'customer inquiry', 'handheld scanner']) {
    assert.match(services, new RegExp(phrase, 'i'));
  }
  assert.match(servicePage, /photo-media service-detail-photo/);
  assert.match(servicePage, /service-photo-\$\{service\.slug\}/);
  assert.match(servicePage, /<ServicePhoto/);
  assert.match(servicePage, /sizes="\(max-width: 900px\) 100vw, 48vw"/);
  assert.doesNotMatch(servicePage, /split-hero-media artwork-media/);
  assert.match(servicesIndex, /<ServicePhoto/);
  assert.match(servicePhoto, /<picture/);
  assert.match(servicePhoto, /640w/);
  assert.match(servicePhoto, /1200w/);
  assert.match(servicePhoto, /1600w/);
  assert.match(servicePhoto, /srcSet/);
  assert.match(servicePhoto, /sizes=\{sizes\}/);
  assert.match(globals, /\.service-card-visual>div\{[^}]*aspect-ratio:16\/9/);
  assert.match(globals, /\.service-card-visual>div img\{[^}]*object-fit:cover/);
  assert.match(globals, /\.service-detail-photo\{[^}]*aspect-ratio:/);
});

test('services index helps operators choose and scope a first workflow without moving decision rights', () => {
  assert.match(servicesIndex, /What recurring work looks like/);
  assert.match(servicesIndex, /Scope the first workflow/);
  assert.match(servicesIndex, /Price changes/);
  assert.match(servicesIndex, /Refund approvals/);
  assert.match(servicesIndex, /service\.scenarios\[0\]/);
  assert.match(servicesIndex, /Book a free consultation/);
  assert.match(servicesIndex, /href=\{`\/services\/\$\{service\.slug\}`\}/);
});

test('contact first fold adapts the compact reference while preserving the complete consultation workflow', () => {
  assert.match(contact, /className="contact-first-fold"/);
  assert.match(contact, /Tell us where the ecommerce queue is getting stuck\./);
  assert.match(contact, /className="contact-tags"/);
  assert.match(contact, /className="contact-call-card"/);
  assert.match(contact, /What the first call covers/);
  for (const approved of ['The recurring work and present owner', 'Storefront, marketplace, helpdesk, and inventory systems', 'Policy, payment, inventory, and escalation boundaries']) {
    assert.match(contact, new RegExp(approved));
  }
  assert.match(contact, /<LeadForm source="contact-page-consultation" \/>/);
  assert.match(contact, /Do not include passwords, payment details, customer records, or other sensitive data\./);
  const firstFoldEnd = contact.indexOf('</section>', contact.indexOf('<section className="contact-first-fold">'));
  const reviewsBand = contact.indexOf('contact-reviews-band');
  const parentBrand = contact.indexOf('parent-brand-section');
  const processSection = contact.indexOf('process-section');
  assert.ok(firstFoldEnd < parentBrand && parentBrand < reviewsBand && reviewsBand < processSection, 'reviews must move intact below the preserved team-proof section');
  const firstFoldSource = contact.slice(contact.indexOf('<section className="contact-first-fold">'), firstFoldEnd);
  assert.doesNotMatch(firstFoldSource, /ReviewsMarquee/);
  assert.match(contact, /<ReviewsMarquee reviews=\{reviewData\.records\} \/>/);
  assert.match(contact, /Verified review excerpts from the/);

  assert.match(contactOptimizationCss, /\.contact-page \.contact-first-fold\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*\.78fr\)\s*minmax\(560px,\s*1\.22fr\)/s);
  assert.match(contactOptimizationCss, /\.contact-page \.contact-form-card\s*\{[^}]*border-radius:\s*18px/s);
  assert.match(contactOptimizationCss, /\.contact-page \.phone-field-group\s*\{[^}]*grid-template-columns:/s);
  assert.match(contactOptimizationCss, /@media\s*\(min-width:\s*1051px\)\s*and\s*\(max-height:\s*820px\)[\s\S]*\.contact-page \.contact-first-fold\s*\{[^}]*padding:\s*1\.1rem 3vw 1\.3rem/s);
  assert.match(contactOptimizationCss, /@media\s*\(min-width:\s*1051px\)\s*and\s*\(max-height:\s*820px\)[\s\S]*\.contact-page \.contact-form-card \.lead-form\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(contactOptimizationCss, /@media\s*\(min-width:\s*1051px\)\s*and\s*\(max-height:\s*820px\)[\s\S]*\.contact-page \.contact-form-card \.lead-form \.form-wide\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/s);
  assert.match(contactOptimizationCss, /@media\s*\(min-width:\s*1051px\)\s*and\s*\(max-height:\s*820px\)[\s\S]*\.contact-page \.contact-form-card \.lead-form input,[\s\S]*min-height:\s*36px/s);
  assert.match(contactOptimizationCss, /@media\s*\(min-width:\s*1051px\)\s*and\s*\(max-height:\s*820px\)[\s\S]*\.contact-page \.contact-form-card \.lead-form textarea\s*\{[^}]*min-height:\s*68px/s);
  assert.match(contactOptimizationCss, /@media\s*\(max-width:\s*1050px\)[\s\S]*\.contact-page \.contact-first-fold\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(contactOptimizationCss, /@media\s*\(max-width:\s*700px\)[\s\S]*\.contact-page \.phone-field-group\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(contactOptimizationCss, /@media\s*\(max-width:\s*700px\)[\s\S]*\.contact-page \.contact-form-card \.lead-form\s*\{[^}]*grid-template-columns:\s*1fr/s);

  for (const name of ['first_name', 'last_name', 'email', 'phone_country', 'phone', 'company', 'company_website', 'company_size', 'positions_to_fill', 'referral_source', 'message', 'source', 'website_url']) {
    assert.match(leadForm, new RegExp(`name=["']${name}["']`), `missing preserved form field ${name}`);
  }
  assert.match(leadForm, /className="phone-field-group"/);
  assert.match(leadForm, /className="form-wide">\s*How Did You Hear About Us/);
  assert.match(leadForm, /className="form-wide">\s*Message/);
  assert.match(leadForm, /className="button primary form-wide"/);
  assert.match(leadForm, /fetch\(['"]\/api\/submit-lead['"],\s*\{\s*method:\s*['"]POST['"],\s*body:\s*data/);
  assert.match(leadForm, /if\s*\(!response\.ok\s*\|\|\s*!result\.ok\)/);
  assert.match(leadForm, /router\.push\(['"]\/thank-you['"]\)/);
  assert.match(leadRoute, /const safePayload = \{ source, first_name: firstName, last_name: lastName, email, company, company_website: companyWebsite, company_size: companySize, positions_to_fill: positions, referral_source: referral, phone_country:/);
});

test('contact layout keeps the first fields high and centers the complete responsive FAQ', () => {
  assert.match(contactCss, /align-items:flex-start/);
  assert.match(contactCss, /\.contact-intro h1\{[^}]*clamp\(2\.7rem/);
  assert.match(contactCss, /\.contact-page \.faq-section\{[^}]*padding-inline:/);
  assert.match(contactOptimizationCss, /\.contact-page \.faq-section\s*\{[^}]*display:\s*block;/s);
  assert.match(contactCss, /\.faq-grid/);
  assert.ok(contactCss.lastIndexOf('@media(min-width:1051px) and (max-height:820px)') > contactCss.lastIndexOf('.contact-intro h1{font-size:clamp(2.7rem'), 'short desktop override must follow defaults');
  assert.match(contact, /className="faq-grid"/);
  assert.equal(countMatches(contact, /<details>/g), 4);
  assert.match(contact, /className="contact-section faq-section"><div className="faq-container">/);
  assert.doesNotMatch(contact, /className="contact-section faq-section"><div className="contact-container">/);
  assert.match(contactOptimizationCss, /\.contact-page \.faq-container\s*\{[^}]*width:\s*min\(960px,\s*100%\);[^}]*margin-inline:\s*auto;/s);
  assert.match(contactOptimizationCss, /\.contact-page \.faq-heading\s*\{[^}]*text-align:\s*center/s);
  assert.match(contactOptimizationCss, /\.contact-page \.faq-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)[^}]*text-align:\s*left/s);
  assert.match(contactOptimizationCss, /@media\s*\(max-width:\s*700px\)[\s\S]*\.contact-page \.faq-grid\s*\{[^}]*grid-template-columns:\s*1fr/s);
});

test('all editorial detail renderers use a complete article shell', () => {
  for (const source of [blogPage, researchPage]) {
    assert.match(source, /ArticleSidebar/);
    assert.match(source, /article-hero/);
    assert.match(source, /heroImage/);
  }
  const sidebar = read('components/ArticleSidebar.tsx');
  assert.match(sidebar, /IntersectionObserver/);
  assert.match(sidebar, /aria-current/);
  assert.match(sidebar, /Related/);
  assert.match(globals, /\.sidebar\{[^}]*max-height:calc\(100vh[^}]*overflow-y:auto/);
});

test('main route families have dedicated hero imagery and unified logo files', () => {
  for (const path of [
    'public/logo.svg',
    'app/icon.svg',
    'public/images/services/services-system.svg',
    'public/images/about-commerce-operations.svg',
    'public/images/blog-field-notes.svg',
    'public/images/research-evidence-desk.svg',
    'public/images/stealth-agents-team.webp',
    'public/images/stealth-agents-logo-black.png',
  ]) assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), `missing ${path}`);
});

test('lead endpoint rejects untrusted or unconfirmed submissions', () => {
  assert.match(leadRoute, /content-length/i);
  assert.match(leadRoute, /content-type/i);
  assert.match(leadRoute, /allowedOrigins/);
  assert.match(leadRoute, /request\.body\?\.getReader/);
  assert.match(leadRoute, /MAX_RATE_KEYS/);
  assert.match(leadRoute, /source\s*!==\s*['"]contact-page-consultation['"]/);
  assert.match(leadRoute, /company_website/);
  assert.match(fallback, /companyWebsite/);
  assert.match(leadRoute, /eva_lead_confirmed/);
  assert.doesNotMatch(thankYou, /cookies\(|redirect\(/);
  assert.match(thankYou, /OnceHubEmbed/);
  assert.match(privacy, /phone|telephone/i);
  assert.match(privacy, /company website/i);
  assert.match(privacy, /Mattermost/);
  assert.match(leadRoute, /ignored:\s*true/);
  assert.match(leadRoute, /ok:\s*false[^}]*ignored:\s*true/s);
  assert.match(leadRoute, /await sendLeadFallbackToMattermost/);
  assert.match(leadRoute, /await deliverLeadToAcr\(safePayload\)/);
  assert.match(acrLeadDelivery, /https:\/\/acrtracking\.stealthagents\.us\/api\/track/);
  assert.match(acrLeadDelivery, /event_type:\s*['"]lead_submit['"]/);
  assert.match(acrLeadDelivery, /site_id:\s*EVA_SITE_ID/);
  assert.match(leadForm, /nativeEvent\.stopImmediatePropagation\(\)/);
  assert.doesNotMatch(leadForm, /acrTracker\?\.trackLead/);
  assert.doesNotMatch(leadRoute, /void sendLeadFallbackToMattermost/);
  assert.match(trackingRoute, /allowedOrigins/);
  assert.match(trackingRoute, /application\/json/);
  assert.match(trackingRoute, /request\.body\?\.getReader/);
  assert.match(trackingRoute, /MAX_RATE_KEYS/);
  assert.doesNotMatch(trackingRoute, /request\.text\(\)/);
});

test('canonical redirects and security headers are configured', () => {
  assert.match(nextConfig, /headers\s*\(/);
  assert.match(nextConfig, /Strict-Transport-Security/);
  assert.match(nextConfig, /Content-Security-Policy/);
  assert.match(nextConfig, /www\.ecommercevirtualassistant\.com/);
  assert.match(proxy, /canonicalRedirectUrl/);
  assert.match(canonicalRequest, /cf-visitor/);
  assert.match(canonicalRequest, /x-forwarded-proto/);
  assert.match(canonicalRequest, /destination\.protocol\s*=\s*['"]https:/);
  assert.match(canonicalRequest, /destination\.host\s*=\s*APEX_HOST/);
});

test('commercial layouts do not retain decorative labels or promotional overlays', () => {
  const commercial = [shell, contact, servicePage, read('components/Marketing.tsx')].join('\n');
  assert.doesNotMatch(commercial, />0[1-9]</);
  assert.doesNotMatch(commercial, /service-number|step-card[^\n]*<span>/);
  assert.doesNotMatch(commercial, /modal-backdrop|exit-intent|lead-modal/);
});

test('public runtime source contains no forbidden dash punctuation', () => {
  const walk = (url) => readdirSync(url, { withFileTypes: true }).flatMap((entry) => entry.isDirectory()
    ? walk(new URL(`${entry.name}/`, url))
    : /\.(?:ts|tsx|json)$/.test(entry.name) ? [readFileSync(new URL(entry.name, url), 'utf8')] : []);
  const runtime = ['app', 'components', 'lib'].flatMap((directory) => walk(new URL(`../${directory}/`, import.meta.url))).join('\n');
  assert.doesNotMatch(runtime, /[\u2014\u2013]/);
});
