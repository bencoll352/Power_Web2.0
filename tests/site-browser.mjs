import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright'
);
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
});
const origin = process.env.TEST_URL || 'http://127.0.0.1:4173';
const pages = fs.readdirSync('dist').filter(f => f.endsWith('.html') && !['404.html', 'service-collection-v2.html'].includes(f));
const errors = [];
let checked = 0;

const page = await browser.newPage();
page.on('pageerror', e => errors.push(e.message));

try {
  // 1. Responsive layout, heading, overflow, menu, encoding & duplicate-ID checks
  for (const width of [390, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of pages) {
      const response = await page.goto(origin + '/' + route);
      if (response.status() !== 200) throw Error('HTTP ' + response.status() + ' ' + route);
      if ((await page.locator('h1').count()) !== 1) throw Error('Heading structure ' + route);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
        throw Error('Page overflow ' + route + ' @ ' + width);
      }
      if ((await page.locator('#navigation .service-menu').count()) !== 2) {
        throw Error('Expected 2 header dropdown menus ' + route);
      }
      if (await page.locator('footer .service-menu,.breadcrumb .service-menu').count()) {
        throw Error('Menu outside header ' + route);
      }
      const bodyText = await page.locator('body').innerText();
      if (/â€™|â†|Â©|Â£/.test(bodyText)) {
        throw Error('Broken punctuation ' + route);
      }
      if (route === 'about.html') {
        const faqText = await page.locator('#about-faq').innerText();
        if (/\bbranch(es)?\b/i.test(faqText)) {
          throw Error('Unexpected "branch" copy in About FAQ');
        }
      }
      const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id));
      if (new Set(ids).size !== ids.length) throw Error('Duplicate IDs ' + route);
      checked++;
    }
  }

  // 2. Verify all seven product pages load real captured screens responsively.
  await page.setViewportSize({ width: 390, height: 844 });
  const productPages = [
    'crm.html',
    'communications.html',
    'sales-intelligence.html',
    'business-delivery.html',
    'automation.html',
    'ai-team.html',
    'marketing-social-media.html'
  ];
  for (const prod of productPages) {
    await page.goto(origin + '/' + prod);
    const capture=page.locator('.signature-visual-wrap .product-capture');
    if (!(await capture.isVisible())) throw Error('Missing product capture on ' + prod);
    const img=capture.locator('img');
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el=>el.decode());
    if(!await img.evaluate(el=>el.naturalWidth>0 && el.currentSrc.endsWith('-mobile.webp'))) throw Error('Missing responsive mobile capture on '+prod);
    if(!await img.getAttribute('alt')) throw Error('Missing capture alt text on '+prod);
    if(!await capture.locator('figcaption').textContent()) throw Error('Missing action caption on '+prod);
    const detail=await capture.locator('figcaption a').getAttribute('href');
    const detailResponse=await page.request.get(origin+'/'+detail);
    if(!detailResponse.ok() || !detailResponse.headers()['content-type'].includes('image/webp')) throw Error('Broken workflow detail image on '+prod);
  }

  // 3. Verify repositioned homepage (regional growth hero, 5-step sequence, replaced images, 7 services, Why partner with us)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(origin + '/');
  const h1Text = await page.locator('h1').first().innerText();
  if (!h1Text.includes('Build the team to win more of the right work in your region.')) {
    throw Error('Unexpected homepage H1: ' + h1Text);
  }
  if ((await page.locator('.hero-screenshot-panel').count()) !== 0) {
    throw Error('Hero should not contain right-side screenshot panel');
  }
  if (!(await page.locator('.strategic-hero-box').first().isVisible())) {
    throw Error('Written exclusivity snippet box not visible on homepage');
  }
  if (!(await page.locator('a:has-text("Discuss your growth plans")').first().isVisible())) {
    throw Error('Discuss your growth plans CTA not visible on homepage');
  }
  if (!(await page.locator('a:has-text("See how a partnership works")').first().isVisible())) {
    throw Error('See how a partnership works CTA not visible on homepage');
  }
  if (!(await page.locator('a[href="/partnerships"]').first().isVisible())) {
    throw Error('Top-level Growth Partnerships nav link not visible on homepage');
  }
  if (!(await page.locator('main a[href="/contact?path=candidate#candidate-path"]').first().isVisible())) {
    throw Error('Confidential Candidate Register link not visible on homepage');
  }
  for (const sec of [
    '#regional-growth-sequence',
    '#headhunting-overview',
    '#coaching-overview',
    '#what-you-can-do',
    '#strategic-difference',
    '#why-partner',
    '#one-company-per-sector'
  ]) {
    if ((await page.locator(sec).count()) !== 1) {
      throw Error('Missing homepage section: ' + sec);
    }
  }
  for (const assetName of [
    'headhunting-selection.webp',
    'team-growth-crane.webp',
    'commercial-systems-meeting.webp',
    'strategic-difference-handshake.webp'
  ]) {
    const img = page.locator(`img[src="assets/${assetName}"]`).first();
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el => el.decode());
    if (!(await img.evaluate(el => el.naturalWidth > 0))) {
      throw Error('Homepage image failed to load: ' + assetName);
    }
  }
  await page.goto(origin + '/about');
  const aboutImg = page.locator('img[src="assets/human-judgement-selection.webp"]').first();
  await aboutImg.scrollIntoViewIfNeeded();
  await aboutImg.evaluate(el => el.decode());
  if (!(await aboutImg.evaluate(el => el.naturalWidth > 0))) {
    throw Error('About human judgement image failed to load');
  }
  await page.goto(origin + '/');

  // Verify Commercial Concierge Chatbot opens, runs Path 1, and routes to contact.html
  await page.locator('[data-pu-concierge="launcher"]').click();
  if (!(await page.locator('#pu-concierge-panel').isVisible())) {
    throw Error('Concierge chatbot panel did not open');
  }
  await page.locator('.pu-chat-opt').first().click();
  await page.locator('.pu-chat-input').fill('Energy & Facilities');
  await page.locator('.pu-chat-send').click();
  await page.locator('.pu-chat-input').fill('Commercial Director · Nationwide UK');
  await page.locator('.pu-chat-send').click();
  await page.locator('.pu-chat-input').fill('Alex Morgan · alex@example.co.uk');
  await page.locator('.pu-chat-send').click();
  if (!(await page.locator('.pu-chat-cta-btn.primary').isVisible())) {
    throw Error('Concierge chatbot did not render Send to Power-Up Team CTA');
  }
  await page.keyboard.press('Escape');
  if (await page.locator('#pu-concierge-panel').isVisible()) {
    throw Error('Concierge chatbot did not close on Escape');
  }

  // 4. Verify 5-scenario guided product demo & updated product sections
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin + '/platforms');
  if ((await page.locator('.service-directory-card .hub-card-dl').count()) !== 7) {
    throw Error('Expected 7 structured service cards on /platforms');
  }
  const guidedHeading = await page.locator('#guided-demo-heading').innerText();
  if (!guidedHeading.includes('Try five workflows') || !guidedHeading.includes('with sample data')) {
    throw Error('Guided demo heading mismatch: ' + guidedHeading);
  }
  const routeSteps = await page.locator('#from-search-to-billing ol li').allInnerTexts();
  if (routeSteps.length !== 5 || !routeSteps[0].includes('SALES & INTELLIGENCE') || !routeSteps[4].includes('BUSINESS DELIVERY')) {
    throw Error('5-step search-to-billing route mismatch on /platforms');
  }
  const guided = page.locator('[data-guided-demo]');
  const regionalPanel = guided.locator('[data-scenario-panel="regional"]');
  if (!(await regionalPanel.isVisible())) throw Error('Regional growth walkthrough should open by default');
  await regionalPanel.locator('[data-regional-next]').first().press('Enter');
  await regionalPanel.locator('[data-regional-owner]').selectOption('Tom Vance (Delivery Lead · Due Monday)');
  await regionalPanel.locator('[data-regional-next]:visible').click();
  await regionalPanel.locator('[data-regional-next]:visible').click();
  if (!(await regionalPanel.getByRole('heading', { name: /BD-SAMPLE-2500/ }).isVisible())) {
    throw Error('Regional growth walkthrough did not reach internal billing draft state');
  }
  await regionalPanel.locator('[data-regional-reset]').click();
  if (!(await regionalPanel.locator('[data-regional-step]').first().isVisible())) {
    throw Error('Regional growth walkthrough reset did not restore step 1');
  }
  const scenarios = [
    ['enquiry', 'AI services: Communications'],
    ['quote', 'AI services: Sales & Intelligence'],
    ['handover', 'AI services: Business Delivery']
  ];
  for (const [scenId, expectedInterest] of scenarios) {
    await guided.locator(`[data-scenario-tab="${scenId}"]`).click();
    const sPanel = guided.locator(`[data-scenario-panel="${scenId}"]`);
    if (!(await sPanel.isVisible())) throw Error('Guided scenario panel not visible: ' + scenId);
    if (!(await sPanel.locator('[data-scenario-before]').isVisible())) {
      throw Error('Guided scenario initial state not visible: ' + scenId);
    }
    await sPanel.locator('[data-scenario-action]').click();
    if (!(await sPanel.locator('[data-scenario-after]').isVisible())) {
      throw Error('Guided scenario completed state did not appear: ' + scenId);
    }
    const liveMsg = await sPanel.locator('[data-scenario-live]').textContent();
    if (!liveMsg || liveMsg.length < 10) {
      throw Error('Guided scenario live region did not announce state update: ' + scenId);
    }
    await sPanel.locator('[data-scenario-reset]').click();
    if (!(await sPanel.locator('[data-scenario-before]').isVisible())) {
      throw Error('Guided scenario reset did not restore initial state: ' + scenId);
    }
    const href = await sPanel.locator('.scenario-links a.button').getAttribute('href');
    await page.goto(origin + (href.startsWith('/') ? href : '/' + href));
    if ((await page.locator('select[name="interest"]').inputValue()) !== expectedInterest) {
      throw Error(`Guided scenario ${scenId} did not preselect ${expectedInterest}`);
    }
    await page.goto(origin + '/platforms');
  }

  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(origin + '/dashboard?service=delivery&scenario=invoice#guided-demo');
    const panel = page.locator('[data-scenario-panel="invoice"]');
    if (!(await panel.isVisible())) throw Error('Invoice scenario deep link did not open');
    const choices = ['Open sample case', 'Record sample evidence', 'Send draft for review', 'Approve sample follow-up'];
    for (const [index, choice] of choices.entries()) {
      if (index === 1) await panel.getByLabel('Observed status').selectOption(width === 390 ? 'Disputed' : 'Paid');
      await panel.getByRole('button', { name: choice, exact: true }).press('Enter');
      const activeStep = panel.locator('[data-invoice-step]').nth(index + 1);
      if (!(await activeStep.isVisible()) || !(await activeStep.evaluate(el => document.activeElement === el))) {
        throw Error('Invoice step is missing or did not receive keyboard focus: ' + choice);
      }
      if (index === 2 && !(await activeStep.innerText()).includes(width === 390 ? 'review the dispute' : 'reconcile the payment')) {
        throw Error('Invoice draft did not reflect the observation');
      }
    }
    await panel.getByRole('heading', { name: 'Sample follow-up approved' }).waitFor();
    await panel.getByRole('button', { name: 'Reset invoice scenario' }).click();
    await panel.getByRole('heading', { name: 'Owner briefing' }).waitFor();
    await panel.getByRole('link', { name: /Request a Business Delivery walkthrough/ }).click();
    if ((await page.locator('select[name="interest"]').inputValue()) !== 'AI services: Business Delivery') {
      throw Error('Invoice scenario did not preselect Business Delivery');
    }
  }

  // Verify updated key sections across service, partnership, guide & recruitment pages
  for (const [routePath, requiredIds] of [
    ['/platforms', ['#from-search-to-billing', '#evidence-to-action']],
    ['/partnerships', ['#five-steps', '#ways-to-start']],
    ['/crm', ['#live-power-crm-briefing', '#meeting-prep', '#client-shortlist-decisions']],
    ['/sales-intelligence', ['#lead-discovery', '#opportunity-radar']],
    ['/business-delivery', ['#billing-drafts', '#live-power-crm-briefing']],
    ['/automation', ['#live-power-crm-briefing']],
    ['/ai-team', ['#shortlist-evidence']],
    ['/information', ['#regional-growth-guide', '#quote-followup-checklist', '#handover-guide']],
    ['/talent', ['#recruitment-deliverables', '#what-success-looks-like']],
    ['/about', ['#why-partner']]
  ]) {
    await page.goto(origin + routePath);
    for (const sel of requiredIds) {
      if ((await page.locator(sel).count()) !== 1) {
        throw Error(`Missing ${sel} on ${routePath}`);
      }
    }
  }
  for (const prod of productPages) {
    await page.goto(origin + '/' + prod);
    if ((await page.locator('.bwr-section').count()) !== 1 || (await page.locator('#growth-plan-fit').count()) !== 1) {
      throw Error('Missing Before->Workflow->Result or growth plan fit section on ' + prod);
    }
  }
  for (const [legacy, dest] of [['/intelligence.html', '/platforms'], ['/academy', '/coaching'], ['/demo', '/dashboard']]) {
    const r = await page.request.get(origin + legacy, { maxRedirects: 0 });
    if (r.status() !== 301 || r.headers()['location'] !== dest) {
      throw Error(`Redirect check failed for ${legacy}: got ${r.status()} -> ${r.headers()['location']}`);
    }
  }

  // 5. Interactive product demo checks (7 tabs, status filter, search, empty state, reset, enquiry preselection, keyboard)
  await page.goto(origin + '/dashboard.html');
  const workspace = page.locator('[data-workspace]');
  const ids = ['crm', 'communications', 'sales', 'delivery', 'automation', 'ai-team', 'marketing'];
  for (const id of ids) {
    await workspace.locator(`[data-service-tab="${id}"]`).click();
    const panel = workspace.locator(`[data-service-panel="${id}"]`);
    if (!(await panel.isVisible())) throw Error('Tab selection ' + id);
    await panel.locator('[data-workspace-filter]').selectOption('review');
    if ((await panel.locator('[data-preview-row]:visible').count()) !== 1) throw Error('Status filter ' + id);
    await panel.locator('[data-workspace-search]').fill('no-matching-example');
    if (!(await panel.locator('[data-preview-empty]').isVisible())) throw Error('Empty state ' + id);
    await panel.locator('[data-workspace-search]').fill('');
    await panel.locator('[data-workspace-filter]').selectOption('all');
    if ((await panel.locator('[data-preview-row]:visible').count()) !== 4) throw Error('Filter reset ' + id);
    await panel.locator('.workspace-bottom a').click();
    const expected = new URL(page.url()).searchParams.get('interest');
    await page.waitForFunction(interest => document.querySelector('select[name="interest"]')?.value === interest, expected);
    await page.goto(origin + '/dashboard.html');
  }

  await page.goto(origin + '/dashboard.html?service=marketing');
  if (!(await page.locator('#panel-marketing').isVisible())) throw Error('Deep link selection');
  await page.locator('#tab-marketing').focus();
  await page.keyboard.press('Home');
  if (!(await page.locator('#panel-crm').isVisible())) throw Error('Keyboard tabs');
  await page.keyboard.press('End');
  if (!(await page.locator('#panel-marketing').isVisible())) throw Error('Keyboard End');
  await page.locator('.recruitment-menu summary').click();
  if (!(await page.locator('.recruitment-menu .service-menu-panel').isVisible())) throw Error('Recruitment dropdown');
  if ((await page.locator('.recruitment-menu .service-menu-panel a[href="/partnerships"]').count()) !== 1) throw Error('Partnerships missing under Recruitment dropdown');
  await page.locator('.ai-services-menu summary').click();
  if (!(await page.locator('.ai-services-menu .service-menu-panel').isVisible())) throw Error('Services dropdown');
  await page.keyboard.press('Escape');

  // 6. Enquiry flow verification (Client Commercial Brief, Candidate Enquiry, Territory Review)
  await page.addInitScript(() => {
    window.addEventListener(
      'click',
      e => {
        const a = e.target.closest('a[href^="mailto:"]');
        if (a) e.preventDefault();
      },
      true
    );
  });

  await page.goto(origin + '/contact?service=crm&email=should-be-scrubbed@example.com');
  if (page.url().includes('should-be-scrubbed')) {
    throw Error('PII email query parameter was not scrubbed from URL');
  }
  if ((await page.locator('select[name="interest"]').inputValue()) !== 'AI services: CRM') {
    throw Error('Service alias mapping failed');
  }
  if (!(await page.locator('#selected-intent-banner').innerText()).includes('AI services: CRM')) {
    throw Error('Selected intent banner did not reflect preselected service');
  }
  if (!(await page.locator('#enquiry-form button[type="submit"]').innerText()).includes('Send commercial enquiry')) {
    throw Error('Configured direct form button must state Send commercial enquiry');
  }
  await page.goto(origin + '/contact?interest=UnknownCustomService');
  if ((await page.locator('select[name="interest"]').inputValue()) !== 'Growth partnership') {
    throw Error('Unknown interest fallback failed');
  }
  if (!(await page.locator('#interest-fallback-note').isVisible())) {
    throw Error('Fallback notice not shown for unknown interest');
  }
  await page.goto(origin + '/contact?interest=Regional%20growth%20partnership');
  if ((await page.locator('select[name="interest"]').inputValue()) !== 'Regional growth partnership' || !(await page.locator('[data-partnership-fields]').isVisible())) {
    throw Error('Regional growth partnership fields did not show when selected');
  }

  await page.locator('#enquiry-form input[name="name"]').fill('Synthetic Tester');
  await page.locator('#enquiry-form button[type="submit"]').click();
  if ((await page.locator('#enquiry-form .field-error').count()) < 1) {
    throw Error('Client brief field-level validation did not trigger');
  }
  if (!(await page.locator('#enquiry-form input[name="email"]').getAttribute('aria-describedby'))) {
    throw Error('Invalid field missing programmatic aria-describedby link');
  }
  if ((await page.locator('#enquiry-form input[name="name"]').inputValue()) !== 'Synthetic Tester') {
    throw Error('Client brief discarded entered value on validation failure');
  }

  // Test direct submission against local synthetic receiver (/api/test-enquiry), failure recovery, and private-channel guard
  await page.evaluate(() => {
    window.POWERUP_ENQUIRY_CONFIG = {
      commercialEndpoint: '/api/test-enquiry',
      candidateEndpoint: '/api/test-enquiry',
      candidateChannelPrivate: false,
      territoryEndpoint: '/api/test-enquiry',
      timeoutMs: 5000,
      extraHeaders: { 'X-Test-Simulate-Error': '1' }
    };
  });
  await page.locator('#enquiry-form input[name="email"]').fill('synthetic@example.co.uk');
  await page.locator('#enquiry-form textarea[name="message"]').fill('Synthetic commercial walkthrough enquiry for testing.');
  await page.locator('#enquiry-form button[type="submit"]').click();
  await page.locator('#enquiry-form-feedback.is-error').waitFor({ state: 'visible', timeout: 5000 });
  if ((await page.locator('#enquiry-form textarea[name="message"]').inputValue()) !== 'Synthetic commercial walkthrough enquiry for testing.') {
    throw Error('Form did not preserve entered values after submission error');
  }
  await page.evaluate(() => {
    window.POWERUP_ENQUIRY_CONFIG.extraHeaders = {};
  });
  await page.locator('#enquiry-form button[type="submit"]').click();
  await page.locator('#enquiry-form-feedback.is-success').waitFor({ state: 'visible', timeout: 5000 });
  if (!(await page.locator('#enquiry-form-feedback').innerText()).includes('SYN-COM-')) {
    throw Error('Direct commercial submission did not show receiver reference');
  }

  // Candidate private-channel guard & direct synthetic submission
  await page.goto(origin + '/contact?path=candidate#candidate-path');
  if (!(await page.locator('#candidate-path').isVisible())) {
    throw Error('Candidate tab did not activate via ?path=candidate');
  }
  await page.locator('#candidate-form input[name="cand_name"]').fill('Synthetic Candidate');
  await page.locator('#candidate-form button[type="submit"]').click();
  if ((await page.locator('#candidate-form .field-error').count()) < 1) {
    throw Error('Candidate form validation did not trigger on missing contact');
  }
  await page.locator('#candidate-form input[name="cand_email"]').fill('candidate.test@example.co.uk');
  await page.evaluate(() => {
    window.POWERUP_ENQUIRY_CONFIG = { candidateEndpoint: '/api/test-enquiry', candidateChannelPrivate: true, timeoutMs: 5000 };
  });
  await page.locator('#candidate-form button[type="submit"]').click();
  await page.locator('#candidate-form-feedback.is-success').waitFor({ state: 'visible', timeout: 5000 });
  if (!(await page.locator('#candidate-form-feedback').innerText()).includes('SYN-CAN-')) {
    throw Error('Direct candidate submission did not show receiver reference');
  }

  await page.goto(origin + '/check');
  await page.locator('#territory-check-form input[name="name"]').fill('Synthetic Director');
  await page.locator('#territory-check-form button[type="submit"]').click();
  if ((await page.locator('#territory-check-form .field-error').count()) < 1) {
    throw Error('Territory form validation did not trigger');
  }
  await page.locator('#territory-check-form input[name="title"]').fill('Managing Director');
  await page.locator('#territory-check-form input[name="company"]').fill('Synthetic UK Ltd');
  await page.locator('#territory-check-form input[name="email"]').fill('director@example.co.uk');
  await page.locator('#territory-check-form input[name="industry"]').fill('Commercial Services');
  await page.locator('#territory-check-form input[name="region"]').fill('Midlands');
  await page.evaluate(() => {
    window.POWERUP_ENQUIRY_CONFIG = { territoryEndpoint: '/api/test-enquiry', timeoutMs: 5000 };
  });
  await page.locator('#territory-check-form button[type="submit"]').click();
  await page.locator('#territory-check-form-feedback.is-success').waitFor({ state: 'visible', timeout: 5000 });
  if (!(await page.locator('#territory-check-form-feedback').innerText()).includes('SYN-TER-')) {
    throw Error('Direct territory submission did not show receiver reference');
  }

  // 7. Mobile menu & service navigation
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/');
  await page.locator('.menu-toggle').click();
  if (!(await page.locator('#navigation').isVisible())) throw Error('Mobile menu');
  await page.locator('.ai-services-menu summary').click();
  await page.locator('.ai-services-menu .service-menu-panel a[href="/crm"]').click();
  if (!page.url().endsWith('/crm')) throw Error('Mobile service navigation');

  if (errors.length) throw Error(errors.join('\n'));
  console.log(
    `PASS: ${checked} responsive page checks; 7 responsive product captures; 4 guided scenarios (complete/feedback/reset/CTA); 7 demo tabs; client/candidate/territory enquiry checks; keyboard & mobile menu. No browser errors.`
  );

  if (process.env.SCREENSHOT_DIR) {
    fs.mkdirSync(process.env.SCREENSHOT_DIR, { recursive: true });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(origin + '/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index_html-1440.png' });
    await page.locator('#headhunting-overview').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index-headhunting.png' });
    await page.locator('#coaching-overview').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index-coaching.png' });
    await page.locator('#strategic-difference').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index-difference.png' });
    await page.locator('#what-you-can-do').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index-seven-services.png' });
    await page.locator('#one-company-per-sector').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index-unstoppable.png' });
    await page.goto(origin + '/platforms.html');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/platforms-hub.png' });
    await page.goto(origin + '/sales-intelligence.html');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/sales-intelligence-final.png' });
    await page.goto(origin + '/contact.html');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/contact-final.png' });
    await page.goto(origin + '/dashboard.html');
    await page.locator('[data-workspace]').screenshot({ path: process.env.SCREENSHOT_DIR + '/dashboard-final.png' });
    await page.goto(origin + '/crm.html');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/crm-final.png' });
    await page.goto(origin + '/information.html');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/information-final.png' });
    await page.goto(origin + '/about.html');
    if ((await page.locator('#about-faq').count()) !== 1) {
      throw Error('Missing #about-faq section on about.html');
    }
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/about-final.png' });
    await page.locator('#about-faq').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/about-faq.png' });
    await page.locator('#one-company-per-sector').scrollIntoViewIfNeeded();
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/about-unstoppable.png' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + '/');
    await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/index_html-390.png' });
    await page.goto(origin + '/dashboard.html');
    await page.locator('[data-workspace]').screenshot({ path: process.env.SCREENSHOT_DIR + '/dashboard-mobile.png' });
  }
} finally {
  await browser.close();
}
