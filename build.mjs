import fs from 'node:fs';
import {
  partnershipHome,
  aiServicesPage,
  unstoppableSection,
  refreshPage,
  refreshShared,
  POWER_CRM_URL,
  EXCLUSIVITY_STATEMENT
} from './site-offer.mjs';
import { servicePages, dashboardPage, professionalPage, professionalShell } from './professional-site.mjs';
import { ico, iconBadge } from './icons.mjs';

const nav = [
  ['partnerships', 'Growth Partnerships'],
  ['talent', 'Recruitment &amp; Headhunting'],
  ['coaching', 'Coaching'],
  ['platforms', 'AI Business Services'],
  ['information', 'Information'],
  ['about', 'About']
];

const siteBaseUrl = 'https://power-up-talent.web.app';
const arrow = '<span aria-hidden="true">↗</span>';
const button = (text, href = '/contact', secondary = false) =>
  `<a class="button ${secondary ? 'secondary' : ''}" href="${href}">${text}${arrow}</a>`;
const tag = t => `<p class="eyebrow"><span></span>${t}</p>`;
const sectionHead = (small, title, desc = '') =>
  `<div class="section-head"><div>${tag(small)}<h2>${title}</h2></div>${desc ? `<p>${desc}</p>` : ''}</div>`;
const cta = (interest = 'Regional growth partnership') =>
  `<section class="cta wrap cta-signature"><span class="cta-power" aria-hidden="true">${ico('power')}</span><div>${tag('NEXT STEP')}<h2>Discuss your regional growth<br>plans with Power-Up Talent.</h2><p>Start with one critical hire, a coaching sprint or a joined-up plan across your branch, division or territory.</p></div><div class="actions">${button('Discuss your growth plans', `/contact?interest=${encodeURIComponent(interest)}`)}${button('See how a partnership works', '/partnerships', true)}</div></section>`;

function canonicalFor(id) {
  if (id === 'index') return `${siteBaseUrl}/`;
  if (id === 'intelligence') return `${siteBaseUrl}/platforms`;
  return `${siteBaseUrl}/${id}`;
}

function robotsFor(id) {
  if (['dashboard', 'intelligence', '404'].includes(id)) return 'noindex,follow';
  return 'index,follow';
}

const shell = (id, title, description, body) => {
  const canonicalUrl = canonicalFor(id);
  const robots = robotsFor(id);
  const fullTitle = title.includes('Power-Up Talent') ? title : `${title} | Power-Up Talent`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${fullTitle}</title><meta name="description" content="${description}"><meta name="robots" content="${robots}"><link rel="canonical" href="${canonicalUrl}"><meta name="theme-color" content="#151815"><meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonicalUrl}"><meta property="og:image" content="${siteBaseUrl}/assets/logo-brand.png"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${fullTitle}"><meta name="twitter:description" content="${description}"><link rel="icon" href="assets/favicon.svg"><link rel="stylesheet" href="styles.css?v=7.0"><script type="application/ld+json">{}</script><script src="app.js" defer></script></head><body><a class="skip" href="#main">Skip to content</a><header class="header"><div class="nav-wrap"><a class="brand" href="/" aria-label="Power-Up Talent home"><img class="brand-logo-img" src="assets/logo-brand.png" width="360" height="60" alt="Power-Up Talent"></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation">Menu <span>☰</span></button><nav id="navigation" aria-label="Main navigation">${nav.map(([link, label]) => `<a ${id === link ? 'aria-current="page"' : ''} href="/${link}">${label}</a>`).join('')}<a href="/contact?path=candidate#candidate-path">Candidate Register</a><a class="nav-contact" ${id === 'contact' ? 'aria-current="page"' : ''} href="/check">Claim territory ${arrow}</a></nav></div></header><main id="main">${body}</main><footer><div class="wrap footer-grid"><div><a class="brand" href="/"><img class="brand-logo-img" src="assets/logo-brand.png" width="400" height="67" alt="Power-Up Talent"></a><p>Great people. Stronger teams. Connected commercial systems.</p><p class="footer-note">Growth partnerships, headhunting, coaching &amp; 7 business platforms<br>for ambitious organisations across all UK regions and sectors.</p></div><div><h3>Explore</h3>${nav.map(([l, t]) => `<a href="/${l}">${t}</a>`).join('')}</div><div><h3>Start a conversation</h3><a href="/contact?interest=Regional%20growth%20partnership">Discuss your growth plans ${arrow}</a><a href="/contact?path=candidate#candidate-path">Confidential Candidate Register ${arrow}</a><a href="${POWER_CRM_URL}" target="_blank" rel="noopener">Sign in to Power CRM ${arrow}</a><a href="mailto:info@power-uptalent.co.uk">info@power-uptalent.co.uk ${arrow}</a><p>${EXCLUSIVITY_STATEMENT}</p></div></div><div class="wrap footer-bottom"><span>&copy; ${new Date().getFullYear()} Power-Up Talent.</span><a href="https://power-uptalent.co.uk/privacy">Privacy</a><a href="https://power-uptalent.co.uk/terms">Terms</a><a href="https://power-uptalent.co.uk/cookies">Cookies</a><span class="footer-end">Growth Partnerships · Headhunting · Business Systems.</span></div></footer></body></html>`;
};

function pageHero(label, title, desc, video = 'about-hero.mp4', actionsHtml = '') {
  return `<section class="page-hero"><video autoplay loop muted playsinline preload="metadata" class="hero-video-bg"><source src="assets/videos/${video}" type="video/mp4"></video><div class="video-overlay"></div><div class="wrap">${tag(label)}<h1>${title}</h1><p>${desc}</p>${actionsHtml ? `<div class="actions" style="margin-top:22px">${actionsHtml}</div>` : ''}</div></section>`;
}

const iconRules = [
  [/headhunt|search|mapping|people|right people|hire/i, 'target'], [/coach|habit|behaviour|develop|leader|sprint/i, 'users'],
  [/ai |ai&|platform|ownership|visibility|crm|system/i, 'cpu'], [/partner|engagement|conversation/i, 'handshake'],
  [/exclusiv|confiden|standard|written/i, 'shield'], [/measur|progress|indicator|track|review/i, 'chart'],
  [/enquir|callback|communicat/i, 'chat'], [/quote|sales|pipeline|intelligence/i, 'trend'],
  [/brief|handover|deliver|scope/i, 'file'], [/time|day|week|onboard/i, 'clock'], [/who|role|commercial|region/i, 'building']
];
const pickIcon = (...txt) => (iconRules.find(([re]) => re.test(txt.join(' '))) || [null, 'check'])[1];

function cards(items) {
  return `<div class="cards">${items.map(([n, t, d, list]) => `<article>${iconBadge(pickIcon(n, t), 'ink')}<span class="card-num">${n}</span><h3>${t}</h3><p>${d}</p>${list ? `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</article>`).join('')}</div>`;
}

// Partnerships Page — Main commercial sales page
const partnership =
  pageHero(
    'POWER-UP TALENT | GROWTH PARTNERSHIPS',
    'One joined-up plan.<br><em>Built to grow your region.</em>',
    'For a UK business expanding into a region, strengthening a branch, launching a division or improving how a commercial team finds, wins and delivers work.',
    'platform-video.mp4',
    `${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('Request territory exclusivity review', '/check', true)}`
  ) +
  `<section class="partnership-section" aria-labelledby="illustrative-division-heading"><div class="wrap partnership-grid"><div>${tag('ILLUSTRATIVE REGIONAL SCENARIO')}<h2 id="illustrative-division-heading">How a regional division<br>moves from friction to focus.</h2><p class="large-copy" style="color:var(--ink)">“A UK operator wants to grow a regional division. Enquiries are coming in, but follow-up varies by branch. The owner needs a regional leader and a clearer picture of where the division can win profitable work.”</p><p class="muted"><strong>Illustrative example:</strong> Sample outputs and milestones below demonstrate how a commercial team connects search, coaching and software. We do not publish invented results, testimonials or market-share guarantees.</p></div><div class="pathway"><div><span>01</span><h3>Shared market view</h3><p>Map target businesses by industry and area so every branch focuses on verified accounts rather than random cold calling.</p></div><div><span>02</span><h3>Right regional leadership</h3><p>Define the commercial role brief, search discreetly for proven leaders and hand over structured 90-day priorities.</p></div><div><span>03</span><h3>Consistent branch habits &amp; systems</h3><p>Coach quote follow-up and margin discipline every week while routing enquiries, meeting recaps and approved milestones through clear tools.</p></div></div></div></section>` +
  `<section class="wrap section" id="five-steps">${sectionHead(
    'FIVE-STEP PARTNERSHIP MODEL',
    'What happens at each step —<br>and what your team receives.',
    'Every stage clarifies the client’s involvement, Power-Up Talent’s contribution and a concrete deliverable.'
  )}<div class="cards">${[
    [
      'STEP 01 · OPPORTUNITY',
      'Map the opportunity',
      'Establish where profitable regional growth sits before hiring or buying software.',
      [
        '<strong>Client involvement:</strong> Agree target geography, ideal customers, competitor set and priority accounts.',
        '<strong>Our contribution:</strong> Structure UK market and company-record research around those sectors and branches.',
        '<strong>Tangible output:</strong> Regional opportunity map and agreed starting commercial measures.'
      ]
    ],
    [
      'STEP 02 · LEADERSHIP & SELLERS',
      'Build the team',
      'Ensure critical regional leadership and commercial roles match the commercial goal.',
      [
        '<strong>Client involvement:</strong> Confirm the commercial brief, P&amp;L scope, reporting lines and hiring criteria.',
        '<strong>Our contribution:</strong> Run a confidential headhunting search where commissioned and assess candidates against the scorecard.',
        '<strong>Tangible output:</strong> Role scorecard, evidence-led shortlist pack and 90-day onboarding priorities.'
      ]
    ],
    [
      'STEP 03 · COMMERCIAL HABITS',
      'Improve how the team sells',
      'Lift everyday commercial execution across new starters and existing branch teams.',
      [
        '<strong>Client involvement:</strong> Share anonymised or authorised live quotes, meetings and commercial workflows for weekly practice.',
        '<strong>Our contribution:</strong> Coach consultative discovery, dated quote follow-up and margin discipline across 1-to-1 and team sessions.',
        '<strong>Tangible output:</strong> Weekly team review cadence with named owners, clear standards and due dates.'
      ]
    ],
    [
      'STEP 04 · OPERATIONAL SYSTEMS',
      'Put systems around the work',
      'Add only the workflows that remove your actual bottleneck — with human approvals explicit.',
      [
        '<strong>Client involvement:</strong> Nominate workflow owners and confirm which manual steps, approvals or external accounts to connect.',
        '<strong>Our contribution:</strong> Configure <a href="/sales-intelligence" style="text-decoration:underline;font-weight:600">Sales Intelligence</a> (account research), <a href="/crm" style="text-decoration:underline;font-weight:600">CRM</a> (meeting review), <a href="/communications" style="text-decoration:underline;font-weight:600">Communications</a> (enquiry assignment) and <a href="/business-delivery" style="text-decoration:underline;font-weight:600">Business Delivery</a> (approved milestones).',
        '<strong>Tangible output:</strong> Documented team workflow with clear manual JSON/CSV handoffs and human review gates.'
      ]
    ],
    [
      'STEP 05 · COMMERCIAL CADENCE',
      'Review what changed',
      'Keep partners aligned around observable commercial indicators rather than vague commentary.',
      [
        '<strong>Client involvement:</strong> Review qualified regional meetings, ageing quotes, margin band and delivery milestones with the lead partner.',
        '<strong>Our contribution:</strong> Audit bottlenecks honestly and adjust coaching focus, hiring criteria or platform configuration.',
        '<strong>Tangible output:</strong> Scheduled partner review record and agreed next-quarter improvement priorities.'
      ]
    ]
  ].map(([n, t, d, list]) => `<article>${iconBadge(pickIcon(n, t), 'ink')}<span class="card-num">${n}</span><h3>${t}</h3><p>${d}</p><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></section>` +
  `<section class="wrap section" id="ways-to-start">${sectionHead(
    'THREE WAYS TO START',
    'Start with one priority —<br>or connect all three.',
    'You never have to commission everything on day one. Every option produces its own clear deliverables.'
  )}${cards([
    [
      'ROUTE 01 · SINGLE APPOINTMENT',
      'Critical hire',
      'A defined confidential or specialist search built around a commercial role brief.',
      [
        'Role brief and commercial scorecard',
        'Discreet competitor mapping and evidence-led shortlist',
        'Offer management and 90-day onboarding priorities'
      ]
    ],
    [
      'ROUTE 02 · FOCUSED COACHING',
      'Team performance sprint',
      'A focused coaching engagement around one commercial work habit or measure.',
      [
        'Choice of Sales Performance, Operational Accelerator, Leadership or Hiring Manager sprint',
        'Weekly review checklist built around authorised real work',
        'Trackable measures agreed at start and review dates'
      ]
    ],
    [
      'ROUTE 03 · JOINED-UP PLAN',
      'Regional growth partnership',
      'A tailored scope uniting the people, coaching and operational platforms required for a branch, division or region.',
      [
        'Scope, client/Power-Up responsibilities, fees, review dates and measures set in writing before start',
        'Sample deliverables: opportunity map, role scorecard, weekly quote review &amp; milestone-to-billing handoff',
        'Option to request written single-client competitor exclusivity via our manual territory review'
      ]
    ]
  ])}<div class="actions" style="margin-top:24px">${button('Discuss a regional growth partnership', '/contact?interest=Regional%20growth%20partnership')}${button('Start with a critical hire', '/contact?interest=Critical%20hire', true)}${button('Discuss a coaching sprint', '/contact?interest=Coaching', true)}</div></section>` +
  `<section class="wrap section split"><div>${tag('AGREEMENT BEFORE WORK STARTS · EXCLUSIVITY')}<h2>Written scope, clear fees<br>and verified boundaries.</h2></div><div><p class="large-copy">Before any work begins, scope, responsibilities, fees, review dates and commercial measures are agreed clearly in writing.</p><p><strong>Written exclusivity statement:</strong> ${EXCLUSIVITY_STATEMENT} Exclusivity is never assumed on enquiry; it applies only after a manual director review via <a href="/check" style="text-decoration:underline;font-weight:600">/check</a> confirms capacity and signed competitor boundaries.</p><div class="actions" style="margin-top:20px">${button('Request a manual territory review', '/check')}${button('Explore why partner with us', '/about#why-partner', true)}</div></div></section>${cta('Regional growth partnership')}`;

// Talent / Headhunting Page
const talent =
  pageHero(
    'SPECIALIST RECRUITMENT &amp; HEADHUNTING',
    'The right person.<br><em>For what comes next.</em>',
    'Permanent recruitment and targeted headhunting for leadership, commercial and operational appointments across UK regions and sectors — ' + EXCLUSIVITY_STATEMENT,
    'talent-video.mp4',
    `${button('Discuss a vacancy', '/contact?interest=Critical%20hire')}${button('Confidential candidate enquiry', '/contact?path=candidate#candidate-path', true)}`
  ) +
  `<section class="wrap section"><div class="crm-split-grid"><article class="crm-workspace-card" id="recruitment-problems"><span class="platform-status-pill">Problems we solve</span><h3>Why critical searches stall</h3><ul class="workspace-feature-list"><li>Critical regional or branch leadership seats remain empty while pipeline conversion drops.</li><li>Open adverts attract volume CVs rather than proven commercial accountability.</li><li>High-performing directors and sales leaders rarely browse job boards.</li></ul></article><article class="crm-workspace-card" id="recruitment-offer"><span class="platform-status-pill">What we offer</span><h3>Commercial, evidence-led search</h3><ul class="workspace-feature-list"><li>Retained search, specialist commercial recruitment and connected multi-hire regional partnerships.</li><li>Every search starts with a commercial role scorecard before discreet passive mapping begins.</li><li>${EXCLUSIVITY_STATEMENT}</li></ul></article></div><div class="crm-split-grid" style="margin-top:24px"><figure class="crm-workspace-card" style="padding:14px"><img src="assets/headhunting-selection.webp" alt="Magnifying glass selecting the standout leadership figure within a shortlist" width="1024" height="536" loading="lazy" style="width:100%;height:260px;object-fit:cover;border-radius:6px"><figcaption style="margin-top:10px;font-size:13px;color:var(--muted)">Passive market mapping and evidence-led shortlists built around the role’s commercial objectives.</figcaption></figure><figure class="crm-workspace-card" style="padding:14px"><img src="assets/strategic-difference-handshake.webp" alt="Commercial director and hiring leader shaking hands following an executive appointment" width="1024" height="536" loading="lazy" style="width:100%;height:260px;object-fit:cover;border-radius:6px"><figcaption style="margin-top:10px;font-size:13px;color:var(--muted)">Structured offer management and 90-day onboarding priorities aligned with the hiring director.</figcaption></figure></div></section>` +
  `<section class="wrap section">${sectionHead(
    'HOW WE RECRUIT FOR EMPLOYERS',
    'Three ways to engage<br>our search team.',
    'Choose a critical hire, specialist commercial search or multi-hire expansion linked to our Growth Partnerships model.'
  )}${cards([
    [
      '01',
      'Retained &amp; exclusive search',
      'For confidential, senior or regional leadership appointments.',
      ['Managing directors and regional division leaders', 'General managers and commercial directors', 'Confidential succession and branch turnaround appointments']
    ],
    [
      '02',
      'Specialist commercial &amp; operational recruitment',
      'Focused search for revenue-generating and operational roles.',
      ['Branch and profit-centre managers', 'External business development and account directors', 'Commercial, project and operations leads']
    ],
    [
      '03',
      'Connected multi-hire partnerships',
      'Coordinated hiring for regional expansion and new division launches.',
      ['Multi-role regional or branch team build-outs', 'Combined role scorecards and onboarding cadence', 'Optional post-hire coaching and CRM/pipeline workflows via <a href="/partnerships" style="text-decoration:underline;font-weight:600">Growth Partnerships</a>']
    ]
  ])}</section>` +
  `<section class="wrap process-section" id="employer-journey">${sectionHead(
    'THE EMPLOYER SEARCH PROCESS',
    'From commercial role blueprint<br>through shortlist, offer and onboarding.'
  )}<ol class="process-list">${[
    ['Commercial role blueprint', 'Turn the business growth goal into a role scorecard, P&amp;L scope and must-have evidence.'],
    ['Market mapping', 'Identify target companies and passive performers across your agreed UK territory.'],
    ['Discreet direct approach', 'Approach relevant leaders under NDA and assess verified track record and motivation.'],
    ['Evidence-led shortlist', 'Present a focused shortlist with interview evidence notes, compensation alignment and notice risks.'],
    ['Offer &amp; post-hire onboarding', 'Manage offer negotiation and hand over 30-, 60- and 90-day onboarding priorities.']
  ].map(([t, d], i) => `<li><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>` +
  `<section class="wrap section" id="recruitment-deliverables">${sectionHead(
    'ILLUSTRATIVE DELIVERABLES · ROLE SCORECARD &amp; SHORTLIST',
    'Concrete outputs at shortlist — and<br>what success looks like after the appointment.',
    'Illustrative examples showing how a hiring brief translates into structured shortlist evidence and post-hire onboarding priorities.'
  )}<div class="resource-guide-grid"><article class="resource-guide-card" id="shortlist-deliverable"><span class="platform-status-pill">Illustrative deliverable · Role scorecard &amp; shortlist evidence</span><h3>Role scorecard &amp; shortlist pack</h3><p style="font-size:14px;color:var(--muted);margin:0 0 14px">Prepared before outreach starts and updated at shortlist delivery so panels assess every candidate against the same commercial standard.</p><ul class="workspace-feature-list"><li><strong>Illustrative Role Scorecard (Regional Division Lead):</strong> Agreed target geography, margin/mix expectation, direct report span and 90-day branch stabilisation goals.</li><li><strong>Shortlist Evidence Pack:</strong> Verified commercial scale delivered in prior roles, direct interview notes, notice period and compensation expectations — plus source quote checks where <a href="/ai-team#shortlist-evidence" style="text-decoration:underline;font-weight:600">AI Team evidence review</a> is used locally.</li><li><strong>Scoped Client Shortlist Decisions:</strong> Track client Interested / Not suitable notes cleanly alongside recruitment stages.</li></ul></article><article class="resource-guide-card" id="what-success-looks-like"><span class="platform-status-pill">Onboarding continuity · Days 1 to 90</span><h3>What success looks like after the appointment</h3><p style="font-size:14px;color:var(--muted);margin:0 0 14px">A search does not end on offer signature. Every mandate defines practical 30/60/90-day onboarding priorities before start date.</p><ul class="workspace-feature-list"><li><strong>Days 1–30 · Context &amp; accounts:</strong> The new hire steps straight into key customer dossiers, open quotes and team 1-to-1 priorities rather than guessing where work stands.</li><li><strong>Days 31–60 · Habits &amp; cadence:</strong> Weekly pipeline reviews, branch discovery coaching and overdue quote discipline become routine.</li><li><strong>Days 61–90 · Measurable momentum:</strong> Hiring director and partner review qualified regional meetings, quote follow-up timeliness and commercial ownership — or expand into a full <a href="/partnerships" style="text-decoration:underline;font-weight:600">Regional Growth Partnership</a>.</li></ul></article></div></section>` +
  `<section class="wrap note-band offer-link-band" id="post-hire-support"><div>${tag('EXPANDING A REGION OR LAUNCHING A DIVISION?')}<h2>Connect critical hiring with coaching and practical systems.</h2><p>If your business needs more than a single vacancy filled — such as fixing branch follow-up or strengthening team selling habits alongside a hire — explore our joined-up <a href="/partnerships" style="text-decoration:underline;font-weight:600">Growth Partnerships</a>.</p></div><div class="actions">${button('See how a partnership works', '/partnerships')}${button('Discuss a critical hire', '/contact?interest=Critical%20hire', true)}</div></section>` +
  `<section class="wrap note-band" id="candidate-route"><div>${tag('CONFIDENTIAL CANDIDATE ROUTE')}<h2>Considering your own next career move?</h2><p>Contact our search team privately across any UK commercial, operational or leadership sector — we never approach an employer without express written permission.</p></div><div class="actions">${button('Open confidential candidate enquiry', '/contact?path=candidate#candidate-path')}</div></section>${cta('Critical hire')}`;

// Coaching & Development Page
const coaching =
  pageHero(
    'COACHING &amp; DEVELOPMENT',
    'Better habits.<br><em>Measurable commercial follow-through.</em>',
    '1-to-1 and team coaching for regional leaders, branch managers and commercial sellers — pairing each habit with a weekly review and connected platform support.',
    'coaching-video.mp4',
    `${button('Discuss your coaching needs', '/contact?interest=Coaching')}${button('See Growth Partnerships', '/partnerships', true)}`
  ) +
  `<section class="wrap section"><div class="crm-split-grid"><article class="crm-workspace-card" id="coaching-problems"><span class="platform-status-pill">Problems we solve</span><h3>Where commercial execution slips</h3><ul class="workspace-feature-list"><li>Promoted managers handle technical issues well but avoid structured feedback and weekly reviews.</li><li>Quotes go out on time, then sit unfollowed until buyers default to price negotiation.</li><li>Meeting outcomes stay in notebooks instead of turning into dated commitments.</li></ul></article><article class="crm-workspace-card" id="coaching-offer"><span class="platform-status-pill">What we offer</span><h3>Practical habits built into weekly work</h3><ul class="workspace-feature-list"><li>Six structured programmes focused on work habits practised on authorised real deals and accounts.</li><li>Every programme defines the exact work habit, weekly review format and client-trackable measure.</li><li>Cross-linked only to software tools that reinforce that specific habit (CRM, Sales Intelligence, Communications or Delivery).</li></ul></article></div><div class="crm-split-grid" style="margin-top:24px"><figure class="crm-workspace-card" style="padding:14px"><img src="assets/team-growth-crane.webp" alt="Hand guiding a yellow crane lifting person blocks onto a rising column representing team capability building" width="1024" height="536" loading="lazy" style="width:100%;height:260px;object-fit:cover;border-radius:6px"><figcaption style="margin-top:10px;font-size:13px;color:var(--muted)">Structured capability building — lifting commercial confidence one habit and one weekly review at a time.</figcaption></figure><figure class="crm-workspace-card" style="padding:14px"><img src="assets/coaching-notebook.jpg" alt="Structured coaching action plan and goal follow-through notes" width="800" height="533" loading="lazy" style="width:100%;height:260px;object-fit:cover;border-radius:6px"><figcaption style="margin-top:10px;font-size:13px;color:var(--muted)">Authorised real deals and open quotes used in practical weekly 15-minute review sessions.</figcaption></figure></div></section>` +
  `<section class="wrap in-dev-section" aria-labelledby="coaching-example-heading"><div class="in-dev-card"><div class="in-dev-intro">${tag('FEATURED COACHING SPRINT · ILLUSTRATIVE EXAMPLE')}<h2 id="coaching-example-heading">Quote Follow-Up &amp; Margin<br><em>Discipline Sprint.</em></h2><p style="color:rgba(255,255,255,.82)">Shows how a team coaching sprint moves from an anonymised live quote clinic into weekly pipeline discipline reinforced in Sales &amp; Intelligence and CRM.</p><div class="actions" style="margin-top:18px">${button('Discuss this programme', '/contact?interest=Coaching&programme=Operational%20Performance%20Accelerator')}</div></div><div><ul class="in-dev-list"><li><span>Work habit built</span><p>Log a named owner and next-action date on every open quote above threshold, ask two discovery questions before quoting, and record closed win/loss reasons.</p></li><li><span>Sample weekly review</span><p>Every Monday for 15 minutes, the manager and rep inspect open quotes older than 7 days inside <a href="/sales-intelligence" style="color:#7a6015;text-decoration:underline;font-weight:700">Sales &amp; Intelligence</a> and confirm pre-call notes in <a href="/crm" style="color:#7a6015;text-decoration:underline;font-weight:700">CRM</a>.</p></li><li><span>Client-trackable measure</span><p>Reduction in overdue unfollowed quotes, recorded win/loss reasons on closed quotes and gross margin band kept on reviewed proposals.</p></li></ul></div></div></section>` +
  `<section class="wrap section" id="programmes">${sectionHead(
    'SIX STRUCTURED COACHING PROGRAMMES',
    'Work habit, sample weekly review<br>and measure for every programme.',
    'Each programme can run standalone as a Team Performance Sprint or anchor Step 3 of a Regional Growth Partnership.'
  )}<div class="cards cards-3col">${[
    [
      '01',
      'Sales Performance Sprint',
      'External BDM and account teams facing slow conversion or early price discounting.',
      'Pre-quote commercial discovery and dated quote follow-up before price concessions happen.',
      '15-minute Friday review of open quotes over 7 days with owner &amp; agreed callback confirmed.',
      'Quote follow-up timeliness, conversion rate on qualified quotes and preserved margin band.',
      '/sales-intelligence',
      'Paired workflow: Sales &amp; Intelligence Action Queue',
      'Sales%20Performance%20Sprint'
    ],
    [
      '02',
      'Operational Performance Accelerator',
      'Branch managers, general managers and commercial supervisors.',
      'Proactive top-account check-ins, pre-meeting preparation and weekly branch review discipline.',
      'Monday 20-minute branch scorecard reviewing due commitments, callbacks and account risks.',
      'Dormant account reactivation count, SLA adherence and average order contribution.',
      '/crm#meeting-prep',
      'Paired workflow: CRM meeting briefs &amp; recaps',
      'Operational%20Performance%20Accelerator'
    ],
    [
      '03',
      'Leadership Accelerator',
      'Newly appointed regional directors, general managers and multi-site heads.',
      'Running structured 1-to-1s, setting clear quarterly goals and holding managers to written commitments.',
      'Fortnightly partner + MD check-in tracking live branch bottlenecks, retention risks and coaching uptake.',
      '90-day onboarding milestone completion, manager review consistency and team retention.',
      '/partnerships#five-steps',
      'Paired route: Regional Growth Partnerships',
      'Leadership%20Accelerator'
    ],
    [
      '04',
      'AI Adoption Sprint',
      'Sales, customer desk and operations staff adopting Power-Up workflows.',
      'Claiming incoming enquiries under Needs human reply and approving exact delivery handovers before sending.',
      'Weekly queue audit verifying zero unowned callbacks and clean transcript-to-CRM recap quality.',
      'Unassigned enquiry wait time, Needs human reply clearance rate and handover accuracy.',
      '/communications',
      'Paired workflow: Shared Communications &amp; Delivery',
      'AI%20Adoption%20Sprint'
    ],
    [
      '05',
      'Intelligence-Led Growth Programme',
      'Commercial and marketing leads building targeted regional territory pipelines.',
      'Verifying trading branch vs Companies House evidence before adding target accounts to pipeline.',
      'Weekly territory target review sorting verified regional prospects by fit and Opportunity Radar signals.',
      'Qualified regional meetings booked per target territory and campaign-to-win attribution clarity.',
      '/sales-intelligence#lead-discovery',
      'Paired workflow: Sales Intelligence &amp; Marketing',
      'Intelligence-Led%20Growth%20Programme'
    ],
    [
      '06',
      'Hiring Manager Academy',
      'Operations heads, branch directors and founders interviewing candidates.',
      'Converting commercial priorities into role scorecards and assessing candidate evidence against fixed criteria.',
      'Pre-interview alignment check plus post-interview shortlist decision review with the search partner.',
      'Shortlist-to-offer conversion consistency, probation pass rate and 90-day ramp traction.',
      '/talent#what-success-looks-like',
      'Paired workflow: Headhunting &amp; Shortlist Decisions',
      'Hiring%20Manager%20Academy'
    ]
  ].map(([num, name, who, habit, review, measure, pairHref, pairLabel, progSlug], idx) => `<article style="display:flex;flex-direction:column">${iconBadge(['trend', 'building', 'award', 'cpu', 'radar', 'users'][idx], 'ink')}<span class="card-num">${num} / PROGRAMME</span><h3>${name}</h3><p style="font-size:13.5px;color:var(--ink);font-weight:600;margin-bottom:8px">For: <span style="font-weight:400;color:var(--muted)">${who}</span></p><ul style="padding-left:18px;margin:10px 0;font-size:13px;color:var(--muted);flex:1"><li><strong>Work habit:</strong> ${habit}</li><li><strong>Sample weekly review:</strong> ${review}</li><li><strong>Trackable measure:</strong> ${measure}</li></ul><p style="font-size:12.5px;margin:8px 0 0"><a class="text-link" href="${pairHref}">${pairLabel} ↗</a></p><div class="actions" style="margin-top:14px">${button('Discuss programme', `/contact?interest=Coaching&programme=${progSlug}`)}</div></article>`).join('')}</div></section>${cta('Coaching')}`;

// Territory Exclusivity Review Page
const check =
  pageHero(
    'MANUAL SECTOR &amp; TERRITORY REVIEW',
    'Request a sector &amp;<br><em>territory review.</em>',
    'Request a manual partner check on whether single-client exclusivity is available for your proposed search or growth partnership — ' + EXCLUSIVITY_STATEMENT,
    'platform-video.mp4'
  ) +
  `<section class="wrap section">${sectionHead(
    'MANUAL TERRITORY EXCLUSIVITY REVIEW',
    'Manual check by a partner —<br>confirmed only in writing.',
    'This page sends a manual review request. It does not check a live database or grant automatic exclusivity online.'
  )}<div class="check-grid"><div class="check-form"><form id="territory-check-form" novalidate><h3 style="margin:0 0 8px;font-size:20px">1. Enter your sector and territory details</h3><p style="margin:0 0 18px;font-size:14px;color:var(--muted)">When the direct intake service is active, your request is submitted directly; otherwise it opens an email draft to <strong>info@power-uptalent.co.uk</strong> with a copyable backup.</p><div class="form-grid"><label>Your Name<input name="name" autocomplete="name" required placeholder="e.g. David Miller"></label><label>Job Title<input name="title" autocomplete="organization-title" required placeholder="e.g. Managing Director"></label></div><div class="form-grid"><label>Company Name<input name="company" autocomplete="organization" required placeholder="e.g. Northfield Commercial Ltd"></label><label>Work Email<input name="email" type="email" autocomplete="email" required placeholder="d.miller@company.co.uk"></label></div><div class="form-grid"><label>Industry Sector<input name="industry" required placeholder="e.g. Your UK sector or market"></label><label>Geographic Region / Postcode Area<input name="region" required placeholder="e.g. West Sussex, West Midlands, UK"></label></div><label>Proposed Partnership Scope<select name="priority"><option>Regional Growth Partnership (Search + Coaching + Systems)</option><option>Retained Executive Search &amp; Headhunting</option><option>Team Performance Coaching Sprint</option><option>Multi-Site Embedded Hiring</option></select></label><label>Brief Summary of Your Requirement<textarea name="plan" rows="4" placeholder="Target roles, regional locations or named competitors you want reviewed..."></textarea></label><button class="button" type="submit">Open email draft ${arrow}</button><p class="form-small">Submits directly when configured, or opens a clearly labelled email draft. Nothing is stored without confirmation. <a href="https://power-uptalent.co.uk/privacy">Privacy policy</a>.</p><div id="territory-result" hidden aria-live="polite" style="margin-top:20px; padding:18px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;"><h3 style="font-size:16px; color:#0f172a; margin-bottom:6px;">Email draft opened — nothing has been sent yet</h3><p id="territory-status-text" style="font-size:13.5px; color:#334155; margin:0 0 12px;"></p><label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px">Prepared request (copy and email to info@power-uptalent.co.uk if your mail app did not open):<textarea id="territory-email-copy" rows="6" readonly style="width:100%;margin-top:6px;font-family:monospace;font-size:12px"></textarea></label><button id="copy-territory-brief" type="button" class="button secondary" style="margin-top:8px">Copy review request</button><p id="copy-territory-status" role="status" style="font-size:12.5px;margin-top:6px;color:#0f172a"></p></div></form></div><div class="check-sidebar"><div class="check-card"><span class="eyebrow" style="color:var(--gold);"><span></span>WHAT HAPPENS NEXT</span><h3 style="font-size:20px; color:#fff; margin-bottom:12px;">From Review Request to Written Agreement</h3><ul class="check-steps"><li><strong>Step 1: Submit details</strong> — Send directly via the intake service or prepared email draft to <code>info@power-uptalent.co.uk</code>.</li><li><strong>Step 2: Manual mandate check (1 working day)</strong> — A partner reviews existing written agreements for your sector and geographic territory.</li><li><strong>Step 3: Scope &amp; competitor boundary call</strong> — Confirm roles, commercial scope and any named direct competitors.</li><li><strong>Step 4: Confirmed in writing</strong> — ${EXCLUSIVITY_STATEMENT}</li></ul></div><div class="check-card subtle"><span class="eyebrow"><span></span>WRITTEN EXCLUSIVITY POLICY</span><h3 style="font-size:18px; margin-bottom:10px;">What Exclusivity Covers</h3><p style="font-size:13px; color:var(--muted); line-height:1.6;">${EXCLUSIVITY_STATEMENT} Exclusivity covers only the agreed duration, territory, scope and named competitor list documented in your signed agreement.</p></div></div></div></section>${cta('Territory exclusivity audit')}`;

// About Page — Search + Coaching + Systems + Why Partner With Us + Human Judgement First image replaced
const about =
  pageHero(
    'ABOUT POWER-UP TALENT',
    'How search, coaching and<br><em>systems work together.</em>',
    'We help UK businesses grow regions, strengthen teams and install practical commercial workflows — led by named partner accountability.',
    'about-hero.mp4',
    `${button('See how a partnership works', '/partnerships')}${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership', true)}`
  ) +
  `<section class="wrap section split"><div>${tag('WHY EVERYTHING SITS TOGETHER')}<h2>People, coaching and systems<br>built around one goal.</h2><figure class="overview-media-light"><img src="assets/strategic-difference-handshake.webp" alt="Power-Up Talent leaders shaking hands over a commercial growth agreement" width="1024" height="536" loading="lazy"><figcaption>Direct partner ownership linking headhunting, commercial coaching and practical business systems.</figcaption></figure></div><div><p class="large-copy">Great hires struggle when teams lack structured coaching and clear day-to-day systems. Conversely, new software sits unused when nobody defines clear sales habits or assigns accountable leaders.</p><p>Power-Up Talent combines <strong>targeted headhunting</strong> (to appoint regional and commercial leaders), <strong>practical team coaching</strong> (to lift quote follow-up, discovery and margin habits), and <strong>seven human-controlled business platforms</strong> (to keep prospects, meetings, enquiries and milestones visible).</p><p>Client organisations can start with one critical hire or coaching sprint, or connect all three inside a <a href="/partnerships" style="text-decoration:underline;font-weight:600">Regional Growth Partnership</a>. Explore a sample shortlist deliverable on <a href="/talent#recruitment-deliverables" style="text-decoration:underline;font-weight:600">Recruitment deliverables ↗</a>.</p><div class="actions" style="margin-top:18px">${button('See how a partnership works', '/partnerships')}${button('Request a growth discussion', '/contact?interest=Regional%20growth%20partnership', true)}</div></div></section>` +
  `<section class="wrap section" id="why-partner">${sectionHead(
    'WHY PARTNER WITH US?',
    'Five practical commitments —<br>each backed by concrete outputs.',
    'How we structure mandates so accountability and evidence sit on the table from day one.'
  )}${cards([
    [
      '01 / OBJECTIVE FIRST',
      'The search starts with the commercial objective',
      'Every search translates your regional or division goal into a written role scorecard and shortlist evidence criteria before outreach begins.',
      ['Sample deliverable: <a href="/talent#shortlist-deliverable" style="text-decoration:underline;font-weight:600">Role scorecard &amp; shortlist pack</a>']
    ],
    [
      '02 / POST-HIRE CONTINUITY',
      'Support can continue after the hire',
      'Hires receive 30-, 60- and 90-day onboarding priorities paired with manager coaching behaviours so ramp-up holds.',
      ['Sample deliverable: <a href="/talent#what-success-looks-like" style="text-decoration:underline;font-weight:600">90-day onboarding priorities</a>']
    ],
    [
      '03 / REINFORCED HABITS',
      'The systems reinforce the habits being coached',
      'Pair weekly commercial behaviours directly with product actions: dated quote follow-ups in Sales Intelligence, meeting recaps in CRM and approved milestones in Delivery.',
      ['Paired workflows: <a href="/coaching#programmes" style="text-decoration:underline;font-weight:600">Coaching &amp; platform pairs</a>']
    ],
    [
      '04 / FOCUSED FIRST STEP',
      'Start with one focused assignment',
      'Clients can commission a single critical hire, one coaching sprint or a scoped software walkthrough before expanding further.',
      ['Entry options: <a href="/partnerships#ways-to-start" style="text-decoration:underline;font-weight:600">Three ways to start</a>']
    ],
    [
      '05 / NAMED ACCOUNTABILITY',
      'A named partner owns the work and review points',
      'Each engagement names the lead partner, review dates and measures up front. Named client references and case studies are shared privately only where client-approved.',
      ['Proof policy: <a href="/contact?interest=Regional%20growth%20partnership" style="text-decoration:underline;font-weight:600">Request a tailored discussion</a>']
    ]
  ])}</section>` +
  unstoppableSection('about') +
  `<section class="pillars-dark-section" aria-labelledby="hybrid-heading"><div class="wrap"><div class="pillars-head"><p class="eyebrow" style="justify-content:center;color:var(--gold)"><span></span>OUR APPROACH<span></span></p><h2 id="hybrid-heading">Search, coaching and platforms:<br><em>How we work in practice.</em></h2><p>Human judgement leads every decision; transparent research and structured workflows handle the busywork.</p></div><div class="pillars-grid">${[
    ['01 / DISCOVERY & STRATEGY', 'Commercial Role Blueprint', 'Work with directors up front to map regional opportunity and define commercial role requirements before any candidate outreach.', ['Opportunity mapping &amp; role scorecard', 'Agreed commercial review measures']],
    ['02 / PASSIVE MAPPING', 'Discreet Direct Headhunting', 'Map relevant UK companies and discreetly approach proven performers under NDA — presenting evidence-backed shortlists.', ['NDA-protected outreach', 'Confidential Candidate Register']],
    ['03 / COACHING & 7 PLATFORMS', 'Habits Reinforced Daily', 'Connect 1-to-1 and team coaching sprints with Sales Intelligence, CRM, Communications, Business Delivery, Automation, AI Team and Marketing.', ['Quote follow-up &amp; margin discipline', 'Prepared meetings to billing handoffs']],
    ['04 / WRITTEN EXCLUSIVITY', 'Agreed Competitor Boundaries', EXCLUSIVITY_STATEMENT + ' Requested manually and confirmed strictly in written partnership agreements.', ['Written scope, territory &amp; named competitors', '1-working-day manual territory review']]
  ].map(([num, title, desc, pts], idx) => `<article class="pillar-white-card">${iconBadge(['compass', 'radar', 'users', 'shield'][idx], 'gold')}<span class="card-num">${num}</span><h3>${title}</h3><p>${desc}</p><ul class="workspace-feature-list">${pts.map(p => `<li>${p}</li>`).join('')}</ul></article>`).join('')}</div></div></section>` +
  `<section class="partnership-section"><div class="wrap"><div class="overview-split overview-split-light" style="margin-bottom:36px"><div>${tag('HOW WE OPERATE')}<h2>Clear standards.<br>Human judgement first.</h2><p class="overview-light-copy">Every shortlist selection, coaching conversation and software handoff stays under clear human sign-off — supported by verifiable records rather than black-box automation.</p><div class="actions">${button('See Partnerships five-step model', '/partnerships#five-steps')}${button('Start a commercial enquiry', '/contact?interest=Regional%20growth%20partnership', true)}</div></div><figure class="overview-media-light" style="margin:0"><img src="assets/human-judgement-selection.webp" alt="Three structured candidate cards with a golden checkmark selecting the verified choice" width="1024" height="536" loading="lazy"><figcaption>Clear selection criteria — human reviewers confirm the evidence behind every shortlist decision and commercial handoff.</figcaption></figure></div><div class="cards"><article><span class="card-num">01 / HONEST AVAILABILITY</span><h3>No inflated claims</h3><p>Every platform feature states honestly whether it is Live in Power CRM, Tested locally · walkthrough available, Requires provider setup, Sample-data demo or Planned.</p></article><article><span class="card-num">02 / HUMAN IN CONTROL</span><h3>Technology supports; people decide</h3><p>Prospect verification, shortlist quote checks, meeting recaps, handover approvals and billing drafts require explicit human confirmation.</p></article><article><span class="card-num">03 / WRITTEN EXCLUSIVITY</span><h3>Scoped clearly in writing</h3><p>${EXCLUSIVITY_STATEMENT} Client and candidate confidentiality is protected under bilateral NDA protocols.</p></article></div></div></section>` +
  `<section class="wrap faq-section" id="about-faq" aria-labelledby="about-faq-heading"><div>${tag('FREQUENTLY ASKED QUESTIONS')}<h2 id="about-faq-heading">Frequently Asked<br><em>Questions.</em></h2><p style="color:var(--muted);max-width:420px">Straightforward answers covering written exclusivity, cross-sector coverage, coaching and connected business platforms.</p></div><div class="faqs"><details open><summary>How does written exclusivity work?</summary><p>${EXCLUSIVITY_STATEMENT} Request a manual review on our <a href="/check" style="text-decoration:underline;font-weight:600">Sector &amp; Territory Exclusivity page</a>; exclusivity takes effect only once confirmed in writing.</p></details><details><summary>Do you specialise in one industry, or work across all UK sectors?</summary><p>We work across UK commercial, industrial, technical distribution, engineering and B2B service sectors — building each search and opportunity map around your specific market, region and competitor list.</p></details><details><summary>How is confidentiality protected during senior or passive searches?</summary><p>Mandates operate under bilateral NDAs. We never advertise client names blindly on job boards or contact a candidate’s employer without consent.</p></details><details><summary>Can we start with one hire or coaching sprint before a full partnership?</summary><p>Yes. Most clients start with a single <a href="/talent" style="text-decoration:underline;font-weight:600">Critical Hire</a>, a <a href="/coaching" style="text-decoration:underline;font-weight:600">Team Performance Sprint</a> or one platform walkthrough, and add connected stages as they grow.</p></details><details><summary>How do the seven software services align with real production status?</summary><p>Explore the <a href="/platforms" style="text-decoration:underline;font-weight:600">AI Business Services hub</a>, where every capability carries an explicit label: Live in Power CRM, Tested locally · walkthrough available, Requires provider setup, Sample-data demo or Planned.</p></details></div></section>${cta('Regional growth partnership')}`;

// Information Hub Page
const information =
  pageHero(
    'INFORMATION &amp; PRACTICAL GUIDES',
    'Regional growth guides.<br><em>Working checklists.</em>',
    'Actionable UK commercial planning guides covering regional territory setup, source-led prospect research, pre-meeting preparation and delivery-to-billing handoffs.',
    'platform-video.mp4',
    `${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('See Growth Partnerships', '/partnerships', true)}`
  ) +
  `<section class="wrap section" id="regional-growth-guide">${sectionHead(
    'GUIDE 01 · REGIONAL GROWTH PLANNING',
    'Planning regional, branch or<br>division growth.',
    'A structured 5-part planning checklist built around our Partnerships methodology — free from arbitrary targets or unsupported guarantees.'
  )}<div class="resource-guide-grid"><article class="resource-guide-card" id="territory-planning-guide"><span class="platform-status-pill">Planning guide · Territory, accounts &amp; hires</span><h3>Regional growth checklist (Parts 1–3)</h3><ol class="workspace-feature-list resource-ol"><li><strong>Territory &amp; branch focus:</strong> Define the specific counties, postcodes or branches to strengthen first, alongside named direct competitors to ring-fence via <a href="/check" style="text-decoration:underline;font-weight:600">manual territory review</a>.</li><li><strong>Target account criteria:</strong> Combine Industry and Area searches with Companies House verification so local branches are never confused with distant holding offices.</li><li><strong>Key leadership hires:</strong> Build a commercial role scorecard tied to P&amp;L and 90-day onboarding priorities before approaching passive candidates in <a href="/talent" style="text-decoration:underline;font-weight:600">Recruitment &amp; Headhunting</a>.</li></ol><div class="actions" style="margin-top:20px">${button('Explore Growth Partnerships', '/partnerships')}${button('Request territory review', '/check', true)}</div></article><article class="resource-guide-card" id="habits-measures-guide"><span class="platform-status-pill">Planning guide · Habits &amp; review measures</span><h3>Commercial habits &amp; review measures (Parts 4–5)</h3><ol class="workspace-feature-list resource-ol"><li><strong>Weekly commercial habits:</strong> Standardise quote follow-up, discovery questioning and pre-meeting briefs across branches via <a href="/coaching" style="text-decoration:underline;font-weight:600">Commercial Coaching</a>.</li><li><strong>Connected system bottlenecks:</strong> Introduce only the modules that fix live drops — shared enquiry ownership, meeting recaps or milestone billing drafts.</li><li><strong>Agreed review measures:</strong> Track qualified regional meetings booked, ageing open quotes, maintained margin band and approved delivery milestones at fixed partner review dates.</li></ol><div class="actions" style="margin-top:20px">${button('Explore Coaching programmes', '/coaching')}${button('Explore 7 Platforms', '/platforms', true)}</div></article></div></section>` +
  `<section class="wrap section" id="practical-resources">${sectionHead(
    'OPERATIONAL PLAYBOOKS · RESEARCH, MEETINGS &amp; BILLING HANDOFF',
    'Source-led prospecting, meeting prep<br>and delivery-to-billing handoffs.',
    'Three practical workflow guides showing human review gates, dataset limits and provider prerequisites clearly.'
  )}<div class="cards cards-3col">${[
    [
      'PLAYBOOK 01 · SALES &amp; INTELLIGENCE',
      'Source-led prospect research',
      'How to distinguish a trading branch from its registered office and verify legal entities honestly.',
      ['Search by Industry and Area across local locations and UK registry records', 'Check Google Maps website matches cleanly (`matched`, `unconfirmed`, `unavailable`) before saving a prospect', 'Separate Companies House officers/PSCs from recorded hiring or finance contacts', 'Note: England Planning Data, Find a Tender and live Google Maps/CH lookups depend on API scope, participating councils and tenant configuration'],
      '/sales-intelligence#lead-discovery',
      'Explore Find &amp; Research Businesses'
    ],
    [
      'PLAYBOOK 02 · POWER CRM &amp; BUSINESS CRM',
      'Pre-meeting prep &amp; post-call recaps',
      'Stop leaving actions inside raw call transcripts or walking into meetings cold.',
      ['Review known contacts, open commitments, active vacancies and prior recaps before the call', 'Import TXT, VTT or SRT transcript files manually after the call — edit recap &amp; dated commitments before saving', 'Download client-facing follow-ups or won-deal proposals for team review', 'Note: signed external provider transcript intake Requires provider setup; no automatic meeting recording is claimed'],
      '/crm#meeting-prep',
      'Explore Pre-Meeting Brief &amp; Recap'
    ],
    [
      'PLAYBOOK 03 · BUSINESS DELIVERY',
      'Delivery-to-billing handoff guide',
      'Move from approved client milestones to an internal billing draft without duplicate work.',
      ['Publish shareable milestone packs while keeping private internal delivery notes excluded', 'Collect client Approved / Changes requested decisions inside the authenticated progress portal', 'Create a locked internal billing draft once ready and export a finance CSV or reviewed JSON download/upload for Power CRM Service Desk', 'Note: live accounting sync, bank reconciliation and payment collection remain Planned'],
      '/business-delivery#billing-drafts',
      'Explore Milestone Billing Drafts'
    ]
  ].map(([num, title, desc, bullets, href, linkTxt], idx) => `<article class="info-card" style="display:flex;flex-direction:column">${iconBadge(['radar', 'database', 'file'][idx], 'ink')}<span class="card-num">${num}</span><h3>${title}</h3><p>${desc}</p><ul style="flex:1">${bullets.map(b => `<li>${b}</li>`).join('')}</ul><p style="margin-top:16px"><a class="text-link" href="${href}">${linkTxt} ${arrow}</a></p></article>`).join('')}</div></section>` +
  `<section class="wrap section" id="checklist-library">${sectionHead(
    'QUICK TEAM CHECKLISTS',
    'Quote follow-up &amp; sales-to-delivery<br>working sheets.',
    'Use these checklists during weekly branch reviews or alongside an AI Adoption Sprint.'
  )}<div class="resource-guide-grid"><article class="resource-guide-card" id="quote-followup-checklist"><span class="platform-status-pill">Checklist 01 · Commercial discipline</span><h3>Quote Follow-Up Checklist</h3><ol class="workspace-feature-list resource-ol"><li><strong>Named owner &amp; next date:</strong> Every open quote above threshold has one owner and dated follow-up task.</li><li><strong>14-day stale check:</strong> Flag open opportunities untouched for 14 days in the Sales Action Queue.</li><li><strong>Commercial value before price:</strong> Review discovery notes and decision criteria before considering any discount.</li><li><strong>Log decision reasons:</strong> Capture won/lost reasons on closed quotes for coaching reviews.</li><li><strong>Weekly 15-minute branch review:</strong> Clear overdue quotes with dated actions each Monday.</li></ol></article><article class="resource-guide-card" id="handover-guide"><span class="platform-status-pill">Checklist 02 · Operations handover</span><h3>Won-Deal to Delivery Checklist</h3><ol class="workspace-feature-list resource-ol"><li><strong>1. Record the win &amp; scope:</strong> Build the structured proposal in Sales &amp; Intelligence with owner and target start date.</li><li><strong>2. Approve exact contents:</strong> Inspect and sign off inside Automation Studio (re-approve if scope edits occur).</li><li><strong>3. Confirm one onboarding record:</strong> Check the receipt outcome so retries preserve one stable Delivery reference.</li><li><strong>4. Track milestones to billing draft:</strong> Gather evidence, capture client portal approval and prepare the internal billing draft.</li></ol></article></div></section>${cta('Regional growth partnership')}`;

// Dual-Path Contact Page (Direct submission with labelled Open email draft fallback)
const contact = `<section class="wrap contact-layout"><div>${tag('CONTACT POWER-UP TALENT')}<h1>Let’s start a<br><em>conversation.</em></h1><p class="large-copy">A regional growth plan.<br>A critical hire. Practical commercial systems.</p><p>Select the commercial enquiry for growth partnerships, hiring, coaching or platform walkthroughs — or switch to Path 2 for confidential candidate enquiries. Direct submission confirms on screen when configured; otherwise the form prepares a labelled email draft to <strong>info@power-uptalent.co.uk</strong> with a copyable backup.</p><a class="email-link" href="mailto:info@power-uptalent.co.uk">info@power-uptalent.co.uk ↗</a><div class="contact-note"><h3>What the first conversation covers</h3><ul style="padding-left:18px;margin:8px 0 14px;font-size:13.5px;color:var(--muted);line-height:1.65"><li>Your target UK territory, branch or division priorities</li><li>Whether the immediate priority is a hire, team coaching habit or platform workflow</li><li>How written scope, fees, review dates and territory boundaries are agreed before work starts</li></ul><p><strong>Privacy &amp; URLs:</strong> Contact details and candidate notes are kept out of page URLs and browser console logs. Candidate enquiries use direct submission only when a private candidate endpoint is verified; otherwise they open an email draft. Need a written exclusivity check? <a href="/check" style="text-decoration:underline;font-weight:700">Use our manual territory review page ↗</a>.</p></div></div><div><div class="path-tabs" role="tablist" aria-label="Enquiry type"><button type="button" role="tab" aria-selected="true" class="path-tab-btn active" data-path-tab="client-path">PATH 1: Business, Growth or Platform Enquiry</button><button type="button" role="tab" aria-selected="false" class="path-tab-btn" data-path-tab="candidate-path">PATH 2: Confidential Candidate Enquiry</button></div><div id="client-path" class="path-panel active" role="tabpanel"><form id="enquiry-form" novalidate><h2>Client Commercial Brief</h2><p>Your selected topic appears below before submission. Choose Regional growth partnership or any specific service below.</p><p id="selected-intent-banner" class="intent-banner" role="status" aria-live="polite">Selected enquiry topic: Regional growth partnership</p><p id="interest-fallback-note" class="form-small" hidden role="status" style="padding:10px 12px;background:#fef9c3;border:1px solid #fde047;border-radius:6px;color:#1e293b;margin-bottom:12px"></p><div class="form-grid"><label>Your name<input name="name" autocomplete="name" required placeholder="Full name"></label><label>Business<input name="company" autocomplete="organization" placeholder="Company or organisation name"></label></div><label>Work email<input name="email" type="email" autocomplete="email" required placeholder="you@company.co.uk"></label><label>Area of interest<select name="interest"><option>Regional growth partnership</option><option>Growth partnership</option><option>Critical hire</option><option>Embedded hiring</option><option>Coaching</option><option>AI services walkthrough</option><option>AI services: CRM</option><option>AI services: Communications</option><option>AI services: Sales & Intelligence</option><option>AI services: Business Delivery</option><option>AI services: Automation</option><option>AI services: AI Team & Power Command Centre</option><option>AI services: Marketing & Social Media</option><option>Confidential Candidate</option><option>Intelligence walkthrough</option><option>Territory exclusivity audit</option></select></label><div id="partnership-extra-fields" data-partnership-fields><div class="form-grid"><label>Target UK territory or branch<input name="territory" placeholder="e.g. Midlands division, Kent branch"></label><label>Main priority<select name="priority_focus"><option value="Map opportunity & build regional team">Map opportunity &amp; build regional team</option><option value="Critical regional or branch hire">Critical regional or branch hire</option><option value="Team sales & quote follow-up coaching">Team sales &amp; quote follow-up coaching</option><option value="Install CRM / Sales / Delivery workflows">Install CRM / Sales / Delivery workflows</option></select></label></div><label>Target timing<select name="timing"><option value="Immediate (this month)">Immediate (this month)</option><option value="This quarter (1-3 months)">This quarter (1–3 months)</option><option value="Next quarter (3-6 months)">Next quarter (3–6 months)</option><option value="Exploratory conversation">Exploratory conversation</option></select></label></div><label>Short description of your need<textarea name="message" rows="5" required placeholder="Tell us your region, branch context, role, coaching goal or platform workflow (at least 10 characters)..."></textarea></label><button class="button" type="submit">Open email draft ${arrow}</button><p class="form-small">Submits directly when the approved intake endpoint is active, or opens a labelled email draft. Nothing is sent without your action. <a href="https://power-uptalent.co.uk/privacy">Privacy policy</a>.</p><div id="email-result" hidden aria-live="polite"><h3>Email draft opened — nothing has been sent yet</h3><p>Review and press <strong>Send</strong> in your email app. If your mail app did not open, copy the prepared brief below and email it to <strong>info@power-uptalent.co.uk</strong>.</p><textarea id="email-copy" readonly aria-label="Prepared commercial brief"></textarea><button id="copy-brief" type="button" class="button secondary">Copy brief to clipboard</button><p id="copy-status" role="status"></p></div></form></div><div id="candidate-path" class="path-panel" role="tabpanel" hidden><form id="candidate-form" novalidate><h2>Confidential Candidate Enquiry</h2><p>Start a private career conversation with our search team. Kept strictly separate from employer enquiries; please do not attach identity documents here.</p><div class="form-grid"><label>Your name<input name="cand_name" autocomplete="name" required placeholder="Full name"></label><label>Current or target role<input name="cand_role" placeholder="e.g. Regional Director, General Manager"></label></div><label>Preferred confidential email or mobile<input name="cand_email" required placeholder="personal@email.com or 07..."></label><label>Sector, UK region &amp; what you are considering<textarea name="cand_notes" rows="4" placeholder="Current sector, preferred UK region and the type of move you are considering..."></textarea></label><button class="button" type="submit">Open email draft ${arrow}</button><p class="form-small">We never contact an employer without your express written permission. Uses private intake where enabled, otherwise opens a labelled email draft. <a href="https://power-uptalent.co.uk/privacy">Privacy policy</a>.</p><div id="candidate-email-result" hidden aria-live="polite" style="margin-top:18px;padding:16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px"><h3>Email draft opened — nothing has been sent yet</h3><p>Review and press <strong>Send</strong> in your email app. If your mail app did not open, copy the text below and send it to <strong>info@power-uptalent.co.uk</strong>.</p><textarea id="candidate-email-copy" rows="6" readonly aria-label="Prepared confidential candidate enquiry" style="width:100%;margin-top:8px;font-family:monospace;font-size:12px"></textarea><button id="copy-candidate-brief" type="button" class="button secondary" style="margin-top:8px">Copy candidate enquiry</button><p id="copy-candidate-status" role="status" style="font-size:12.5px;margin-top:6px"></p></div></form></div></div></section><section class="wrap faq-section" aria-labelledby="contact-faq-heading"><div>${tag('CONTACT FAQS')}<h2 id="contact-faq-heading">Before you<br><em>get in touch.</em></h2><p style="color:var(--muted);max-width:420px">Practical details on first conversations, confidentiality, manual exclusivity checks and project scoping.</p></div><div class="faqs"><details open><summary>What does a first commercial conversation cover?</summary><p>We look at the region, branch or role behind the enquiry, agree whether the right starting point is a single search, a coaching sprint or a platform walkthrough, and outline proposed scope, fees and review dates.</p></details><details><summary>How quickly do you review written sector and territory exclusivity?</summary><p>Once requested via <a href="/check" style="text-decoration:underline;font-weight:600">/check</a> or this form, a partner reviews active client commitments within one working day. ${EXCLUSIVITY_STATEMENT}</p></details><details><summary>Is my client brief or candidate enquiry completely confidential?</summary><p>Yes. Search briefs operate under bilateral NDAs and confidential candidate enquiries are never shared with any employer without express written permission.</p></details></div></section>`;

const pages = [
  ['index', 'Power-Up Talent UK | Regional Growth Partnerships, Headhunting & Business Systems', 'Build the team to win more of the right work in your region across UK headhunting, coaching and seven connected AI & business platforms.', partnershipHome],
  ['partnerships', 'Growth Partnerships | Regional Expansion, Headhunting, Coaching & Systems', 'Five-step UK regional growth partnership model uniting opportunity mapping, critical hiring, coaching habits and operational software.', partnership],
  ['talent', 'Specialist Recruitment & Headhunting | Role Scorecards, Shortlists & Onboarding', 'Permanent recruitment and targeted headhunting from commercial role scorecard to shortlist evidence and 90-day onboarding priorities.', talent],
  ['coaching', 'Commercial Coaching & Development | Habits, Weekly Reviews & Trackable Measures', '1-to-1 and team coaching built around commercial discovery, quote follow-up discipline, weekly team reviews and aligned software habits.', coaching],
  ['platforms', 'AI Business Services Hub | Seven Platforms With Verified Availability', 'Compare CRM, Communications, Sales & Intelligence, Business Delivery, Automation, AI Team and Marketing with verified availability labels.', aiServicesPage],
  ['intelligence', 'AI Business Services Hub | Seven Platforms With Verified Availability', 'Compare CRM, Communications, Sales & Intelligence, Business Delivery, Automation, AI Team and Marketing with verified availability labels.', aiServicesPage],
  ['information', 'Information Hub & Regional Growth Guides | Power-Up Talent', 'Practical regional growth planning guides covering territory mapping, source-led prospect research, meeting recaps and delivery-to-billing handoffs.', information],
  ['check', 'Manual Sector & Territory Exclusivity Review | Power-Up Talent', 'Request a manual partner check on written competitor exclusivity for your UK sector, territory and scope.', check],
  ['about', 'About Power-Up Talent | Why Partner With Us & Clear Standards', 'How headhunting, coaching and seven human-controlled platforms work together under named partner accountability and written exclusivity.', about],
  ['contact', 'Contact Power-Up Talent | Growth Partnerships, Hiring & Confidential Candidates', 'Discuss a regional growth partnership, critical hire, coaching sprint or platform walkthrough, or start a confidential candidate conversation.', contact],
  ['dashboard', 'Interactive Sample-Data Demo | Five Guided Workflows & 7 Platforms', 'Try five interactive sample-data walkthroughs and explore all seven Power-Up Talent platform queues locally in your browser.', dashboardPage],
  ...servicePages
];

fs.mkdirSync('dist', { recursive: true });
for (const [id, title, description, rawBody] of pages) {
  const content = id === 'index' ? partnershipHome : ['intelligence', 'platforms'].includes(id) ? aiServicesPage : refreshPage(id, rawBody);
  fs.writeFileSync(`dist/${id}.html`, professionalShell(refreshShared(shell(id, title, description, professionalPage(id, content))), id));
}
fs.writeFileSync('dist/404.html', professionalShell(refreshShared(shell('404', 'Page not found', 'Find your next step with Power-Up Talent.', pageHero('PAGE NOT FOUND', 'Let’s find your<br><em>next step.</em>', 'The page you’re looking for isn’t here. Use the navigation to explore Growth Partnerships, Headhunting, Coaching and AI Business Services.', 'about-hero.mp4', `${button('Return to homepage', '/')}${button('See Growth Partnerships', '/partnerships', true)}`))), '404'));

const sitemapRoutes = [
  '/',
  '/partnerships',
  '/talent',
  '/coaching',
  '/platforms',
  '/information',
  '/check',
  '/about',
  '/contact',
  '/crm',
  '/communications',
  '/sales-intelligence',
  '/business-delivery',
  '/automation',
  '/ai-team',
  '/marketing-social-media'
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(r => `  <url><loc>${siteBaseUrl}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync('dist/sitemap.xml', sitemapXml);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /intelligence\nSitemap: ${siteBaseUrl}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages, 404 page, sitemap.xml and robots.txt.`);
