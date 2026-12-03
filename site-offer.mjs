import { productScreenshot } from './suite-screenshots.mjs';
import { ico, iconBadge } from './icons.mjs';

const arrow = '<span aria-hidden="true">↗</span>';
const eyebrow = text => `<p class="eyebrow"><span></span>${text}</p>`;
const button = (text, href = '/contact', secondary = false) => `<a class="button ${secondary ? 'secondary' : ''}" href="${href}">${text}${arrow}</a>`;
const enquiry = interest => `/contact?interest=${encodeURIComponent(interest)}`;

export const POWER_CRM_URL = 'https://power-up-crm-portal.web.app/';
export const EXCLUSIVITY_STATEMENT = 'Where agreed in writing, we do not headhunt for named direct competitors within the agreed scope and territory.';

export const aiGroups = [
  {
    id: 'crm',
    title: 'CRM',
    displayTitle: 'Business / Personal CRM & Power CRM Service Desk',
    bucket: 'manage-retain',
    bestFor: 'Managing directors, regional leaders, recruiters and account teams',
    hubLine: 'Prepare for meetings, capture decisions and keep recruitment moving.',
    hubProblem: 'Overdue cases, pre-meeting notes, post-call follow-ups and candidate updates sit in separate places, risking missed actions or mixed private contacts.',
    hubWorkflow: 'Live in Power CRM: owner Service Desk briefing and mobile jobs pipeline. Tested locally · walkthrough available: scoped pre-meeting brief, reviewed meeting recaps (TXT/VTT/SRT import), client shortlist decisions, standalone Business CRM and strictly separate Personal CRM.',
    hubGain: 'Owners jump straight from flagged cases to source records, teams leave meetings with reviewed next steps saved, and private relationships stay isolated.',
    whereItFits: 'In a regional growth partnership, CRM anchors Step 3 (improving how the team sells) and Step 4 (putting systems around account reviews, meeting follow-through and live hiring pipelines).',
    beforeWorkflowResult: {
      before: 'Overdue cases, pre-meeting context, call notes and candidate shortlist feedback sit across scattered spreadsheets and inboxes.',
      workflow: 'Managers inspect known contacts and prior outcomes before a meeting, review imported transcripts and save confirmed tasks afterwards, track client shortlist decisions, and keep Business and Personal workspaces separate.',
      result: 'Every client meeting and recruitment shortlist leads to owned tasks, clear decisions and auditable next steps.'
    },
    outcomeLine: 'Prepare for meetings, capture decisions and keep recruitment moving — keeping Power CRM, standalone Business CRM and private Personal CRM clearly distinct.',
    short: 'Walk into the meeting prepared.',
    plainBenefit: 'Prepare for meetings, capture decisions and keep recruitment moving across Power CRM (Service Desk briefing & mobile pipeline), standalone Business CRM and strictly separate private Personal CRM.',
    cardCopy: 'Prepare for meetings, capture decisions and keep recruitment moving.',
    actionSummary: 'Review pre-meeting context and meeting recaps, manage client shortlist decisions, or open flagged Service Desk cases in Power CRM.',
    description: 'Brings together the Power CRM Service Desk briefing, mobile recruitment pipeline, client shortlist decisions, reviewed meeting preparation & recaps, standalone Business CRM and private Personal CRM.',
    benefit: 'Enter client calls with full context, save reviewed recaps and follow-ups afterwards, track shortlist feedback and keep company and personal networks separate.',
    statusBadge: 'Live in Power CRM · Tested locally · walkthrough available',
    powerCrmLinkLabel: 'Sign in to Power CRM',
    liveBriefing: {
      badge: 'Live in Power CRM',
      heading: 'Owner Service Desk briefing & mobile recruitment pipeline.',
      copy: 'In Power CRM, signed-in owners open the Service Desk briefing to inspect overdue cases, missing stage evidence and drafts awaiting review — each showing the source case, named owner, due date and suggested action. On mobile, recruiters place candidates into active pipeline stages with visible confirmation.',
      accessPath: 'Power CRM → Service Desk briefing & Mobile Jobs Pipeline',
      verificationNote: 'Owner Service Desk briefing and mobile recruitment pipeline are live in Power CRM. Meeting preparation/recap workflows, client shortlist decision portals, standalone Business CRM and private Personal CRM are Tested locally · walkthrough available; signed transcript webhook intake Requires provider setup.',
      boundaryNote: 'Reviewed meeting recaps (TXT/VTT/SRT) and scoped client shortlist decision links were verified locally in Power CRM unit tests and standalone builds; signed automatic transcript delivery from a meeting provider Requires provider setup and meeting recording is not claimed.'
    },
    meetingPrep: {
      badge: 'Tested locally · walkthrough available · Signed provider intake Requires provider setup',
      heading: 'Walk into the meeting prepared. Leave with the next steps recorded.',
      copy: 'See known contacts, open commitments and previous outcomes before the meeting. Import a transcript, review the recap and confirm who is doing what next. Save reviewed notes and follow-ups to the CRM and prepare a client-facing follow-up for review.',
      stages: [
        ['01 · Before the meeting', 'Account brief, known contacts, prior outcomes and open work', 'Brings together the prospect or account brief, known contacts, open follow-up tasks, active vacancies and prior reviewed meetings before the call starts.'],
        ['02 · After the meeting', 'TXT, VTT or SRT transcript import, then recap and commitment review', 'Import a .txt, .vtt or .srt transcript supplied by the team (or enter notes manually) to draft a recap and up to eight dated, owner-assigned commitments. Signed transcript intake from external meeting providers Requires provider setup; no automatic meeting recording is claimed.'],
        ['03 · Follow-through', 'Saved CRM activity and tasks, plus a downloadable client-facing follow-up', 'Save reviewed recaps onto prospect and company timelines (with private excerpts restricted to owners), generate CRM tasks without duplicates, and download a reviewed client-facing follow-up or won-deal Delivery proposal for team inspection.']
      ]
    },
    shortlistDecisions: {
      badge: 'Tested locally · walkthrough available',
      heading: 'Client shortlist decisions',
      copy: 'Verified locally in Power CRM alongside the mobile recruitment pipeline: hiring clients open an expiring, link-scoped shortlist without logging into the full CRM, enter an access PIN where enabled, and record Interested or Not suitable feedback with optional notes.',
      bullets: [
        'Recipient view: scoped, expiring shortlist displaying only the candidate fields permitted for that brief, protected by PIN where enabled.',
        'Client action: records a locked first decision (Interested or Not suitable) plus an optional comment up to 1,000 characters per candidate.',
        'Recruiter review: recruiters inspect the recorded client decision directly beside the pipeline stage and review the suggested next action.',
        'Release boundary: tested locally in unit tests; production hosting verification on Power CRM is still completing, so labelled Tested locally · walkthrough available.'
      ]
    },
    whatYouCanTry: 'Live in Power CRM: owner Service Desk briefing (overdue cases, missing stage evidence, drafts awaiting review) and mobile jobs pipeline. Tested locally · walkthrough available: pre-meeting brief, TXT/VTT/SRT meeting recap & follow-up export, Client shortlist decisions, standalone Business CRM and private Personal CRM. Requires provider setup: signed external transcript intake and two-way external provider sync.',
    ctaLabel: 'Request a CRM walkthrough',
    problemsSolved: [
      'Teams walk into regional client calls without seeing open tasks, active vacancies or past meeting outcomes in one brief.',
      'Actions agreed on calls stay buried in call notes instead of turning into dated CRM tasks and a reviewed client follow-up.',
      'Shortlist feedback arrives in scattered emails while commercial accounts and private personal contacts risk mixing.'
    ],
    whatWeOffer: [
      'Walk into the meeting prepared (Tested locally · walkthrough available): before-the-meeting context, TXT/VTT/SRT transcript import, reviewed recaps/commitments and downloadable client follow-ups.',
      'Live in Power CRM: owner Service Desk briefing and mobile recruitment pipeline — paired with locally tested Client shortlist decisions (scoped expiring link + PIN + Interested / Not suitable decision).',
      'Standalone Business CRM (including its own scoped pre-meeting account brief and reviewed meeting recaps) plus strictly separate private Personal CRM.'
    ],
    exampleToShow: 'A regional director opens a scheduled call brief, reviews known contacts and open tasks, imports the call transcript afterwards, confirms two owner-assigned follow-ups, and downloads the client follow-up for review.',
    roles: 'Managing directors, regional leads, recruiters, account managers and professionals wanting clear ownership without mixing team and private records.',
    practicalExample: 'Before the call, Power CRM (or standalone Business CRM) assembles known contacts, open tasks, active vacancies and prior meeting outcomes. After the meeting, staff import the TXT/VTT/SRT transcript, edit the recap and commitments, save tasks to the CRM, and download the client follow-up or recruitment brief for review — while Personal CRM keeps private contacts strictly separate.',
    relatedIds: ['sales', 'communications'],
    outcomes: [
      ['Prepared meetings & reviewed recaps (Tested locally)', 'See contacts, open work and prior outcomes before the call; import TXT/VTT/SRT transcripts afterwards, review commitments and save tasks plus downloadable follow-ups.'],
      ['Client shortlist decisions & mobile pipeline', 'Run live mobile pipeline stages in Power CRM and share PIN-protected, expiring shortlists (Tested locally) so hiring managers record clear decisions for recruiters.'],
      ['Separate Power CRM, Business CRM & Personal CRM', 'Keep team commercial accounts (including Business CRM’s pre-meeting account brief) and private Personal CRM circles on independent sign-ins and data boundaries.']
    ],
    workspaces: [
      {
        name: 'Power CRM · Service Desk, Meetings & Recruitment',
        badge: 'Live in Power CRM · Tested locally · walkthrough available',
        summary: 'Owner Service Desk briefing and mobile recruitment pipeline live in Power CRM, plus locally tested meeting briefs/recaps and scoped Client shortlist decisions.',
        items: [
          'Live in Power CRM: owner Service Desk briefing surfacing overdue cases, missing stage evidence and drafts awaiting review.',
          'Live in Power CRM: mobile jobs pipeline with direct stage placement and visible stage-move feedback.',
          'Tested locally · walkthrough available: pre-meeting brief, TXT/VTT/SRT transcript recap & commitment saving, plus downloadable client follow-ups and recruitment briefs.',
          'Tested locally · walkthrough available: Client shortlist decisions — expiring scoped link with PIN option where clients mark Interested / Not suitable and notes for recruiter review.'
        ]
      },
      {
        name: 'Standalone Business CRM (Independent Workspace)',
        badge: 'Tested locally · walkthrough available · Standalone Business CRM',
        summary: 'Team commercial accounts, pre-meeting account briefs, reviewed meeting recaps, 30-day renewal checks and CSV/JSON import preview.',
        items: [
          'Pre-meeting account brief: assembles account contacts/decision-makers, recent interactions, open follow-ups and open opportunities before a call.',
          'Reviewed meeting recaps: save meeting timestamp, recap and an optional owner-assigned follow-up task with duplicate protection.',
          '30-day renewal flags, mapped CSV import preview and role-scoped team permissions.'
        ]
      },
      {
        name: 'Private Personal CRM (Strictly Separate)',
        badge: 'Tested locally · walkthrough available · Private Workspace',
        summary: 'Independent login and row-level isolation for an individual’s private personal and professional network.',
        items: [
          'Separate authentication and row-level data isolation from Power CRM and Business CRM.',
          'Relationship circles, remembered personal notes and configurable reconnect cadence (snooze, dismiss, off).',
          'Portable private exports never exposed to company or recruiter accounts.'
        ]
      }
    ],
    boundaryNote: 'Power CRM (power-up-crm-portal.web.app) is a separate application housing the live Service Desk briefing and mobile pipeline. Standalone Business CRM and Private Personal CRM are independent applications with separate sign-ins and zero shared personal records.',
    included: [
      'Live in Power CRM: owner Service Desk briefing and mobile recruitment pipeline',
      'Tested locally · walkthrough available: Walk into the meeting prepared (before/after/follow-through), Client shortlist decisions, Business CRM account briefs & private Personal CRM',
      'Duplicate-safe task creation, audited merges and role-scoped access'
    ],
    inDevelopment: [
      'Requires provider setup: signed external transcript webhook delivery from a meeting provider and two-way external CRM/mail/ERP sync.',
      'Planned: managed multi-factor authentication and self-service recovery across standalone workspaces; automated meeting recording is not claimed.'
    ],
    extra: 'Shows Power CRM, standalone Business CRM (with its own scoped meeting brief) and private Personal CRM side by side — separating Live in Power CRM features from locally tested walkthroughs and provider-dependent integrations.',
    use: 'Open a pre-meeting account brief, save a reviewed meeting recap with follow-ups, or share a PIN-protected Client shortlist for decisions.'
  },
  {
    id: 'communications',
    title: 'Communications',
    displayTitle: 'Shared Communications',
    bucket: 'manage-retain',
    bestFor: 'Branch managers, client service leads and operations coordinators',
    hubLine: 'Give every enquiry an owner and a next step.',
    hubProblem: 'Enquiry follow-up varies across branches, waiting or reopened threads sit behind saved drafts, and staff lack approved source citations.',
    hubWorkflow: 'Incoming enquiry → reply draft grounded in approved knowledge with source citations → human takeover or dated callback (Needs human reply queue) → reviewed CRM handoff where configured.',
    hubGain: 'Consistent branch-by-branch enquiry ownership so no incoming quote request or reopened conversation disappears without a dated follow-up.',
    whereItFits: 'In a regional growth partnership, Communications stops enquiries leaking across branches by giving every inbound thread a named owner, a cited draft and a timed callback.',
    beforeWorkflowResult: {
      before: 'Inbound enquiries are answered differently across branches, and saved drafts look like completed replies while clients stay waiting.',
      workflow: 'Enquiries enter the shared inbox; Needs human reply highlights waiting, reopened or unowned threads; staff inspect source-cited drafts from approved knowledge, take over or set a dated callback, and pass reviewed handoffs onward.',
      result: 'Every enquiry shows a named owner, verified source policy and a timed next step — keeping external channels cleanly gated until configured.'
    },
    outcomeLine: 'Give every enquiry an owner and a next step with source-cited drafts, weak-evidence escalation and the Needs human reply queue.',
    short: 'Give every enquiry an owner and a next step.',
    plainBenefit: 'Route incoming enquiries into a shared inbox with Needs human reply filtering, reply drafts grounded in approved knowledge, weak-evidence escalation and dated callbacks.',
    cardCopy: 'Give every enquiry an owner and a next step.',
    actionSummary: 'Filter waiting, reopened or unowned threads under Needs human reply, review source citations and take over directly.',
    description: 'Shared inbox surfacing Needs human reply threads first, drafting responses strictly from approved knowledge with source citations, escalating weak evidence to staff and supporting reviewed CRM handoffs.',
    benefit: 'Standardise enquiry handling across branches so unassigned or reopened threads always receive a named owner and timed callback.',
    statusBadge: 'Tested locally · walkthrough available · Requires provider setup',
    whatYouCanTry: 'Tested locally · walkthrough available: incoming enquiry triage, Needs human reply filter (waiting, reopened and unowned threads plus saved drafts awaiting a reply), source-cited reply drafts grounded in approved knowledge, weak-evidence escalation, human takeover and downloadable/reviewed handoff steps. Requires provider setup: direct CRM handoff activation, external voice/telephony, WhatsApp Cloud API, Gmail/Outlook sync and calendar booking.',
    ctaLabel: 'Request a Communications walkthrough',
    problemsSolved: [
      'Enquiry response quality varies between branches, leaving urgent commercial quote requests unowned.',
      'Saved drafts make waiting or reopened conversations look finished when no reply has been sent.',
      'Staff spend time hunting for approved SLA, warranty or opening-hours wording before answering.'
    ],
    whatWeOffer: [
      'Shared inbox & Needs human reply filter (Tested locally · walkthrough available): surfaces waiting, reopened and unowned threads alongside saved drafts that still require human sending.',
      'Source-cited reply drafts & escalation (Tested locally · walkthrough available): grounds suggestions in approved company knowledge with citations and escalates when evidence is weak.',
      'Human takeover, dated callbacks & reviewed handoffs: CRM meeting follow-up stays a downloadable, reviewed handoff, while direct CRM handoff and external channels live in Requires provider setup.'
    ],
    exampleToShow: 'A regional client sends a delivery-schedule question; Communications places it in Needs human reply, drafts a cited response from approved policy, flags weak branch-slot evidence for escalation, and a supervisor claims the thread with a 14:00 callback.',
    roles: 'Branch managers, client service desks, sales coordinators and operations leads handling commercial enquiries.',
    practicalExample: 'Enquiry ENQ-402 arrives in Needs human reply without an owner. The draft cites approved service-level notes and flags unconfirmed Monday slot availability so staff never guess; Sarah Jenkins takes over the thread, confirms the slot manually and schedules a 14:00 callback, while downloadable CRM follow-up notes remain ready for human review.',
    relatedIds: ['crm', 'sales'],
    outcomes: [
      ['Shared inbox & Needs human reply first', 'Keeps waiting threads, reopened conversations, missing owners and saved-but-unsent drafts at the top of the queue for immediate human takeover.'],
      ['Source-cited drafts & weak-evidence escalation', 'Reply drafts link directly to approved knowledge entries and escalate automatically to a person whenever source support is weak.'],
      ['Reviewed CRM handoff & external channels', 'Treats meeting follow-ups as downloadable, reviewed handoffs and keeps direct CRM integration plus Twilio/WhatsApp/email/calendar connections in Requires provider setup.']
    ],
    featureGroups: [
      ['Shared inbox & Needs human reply queue (Tested locally · walkthrough available)', 'Surfaces incoming enquiries, waiting conversations, reopened threads, missing owners and saved drafts still awaiting a human reply.'],
      ['Approved-knowledge reply drafts & citations (Tested locally · walkthrough available)', 'Drafts replies anchored to approved policies and FAQs with clickable citations, escalating to staff whenever supporting evidence is thin.'],
      ['Human takeover, callbacks & reviewed handoffs (Tested locally · walkthrough available)', 'Staff take over in one click, set dated callbacks and export reviewed client-facing follow-ups cleanly without claiming silent CRM sync.'],
      ['Direct CRM handoff & external channels (Requires provider setup)', 'Live Twilio/SIP telephony, Meta WhatsApp Cloud API, Gmail/Outlook inbox sync, Google Calendar booking and direct automated CRM handoffs require configured tenant credentials.']
    ],
    included: [
      'Tested locally · walkthrough available: shared inbox, Needs human reply filter, source-cited reply drafts and weak-evidence escalation',
      'Human takeover, named callback ownership and reviewed/downloadable handoff support',
      'Sandbox enquiry exclusion so test messages never inflate operational counts'
    ],
    inDevelopment: [
      'Requires provider setup: direct CRM handoff activation, live voice/SIP/Twilio, Meta WhatsApp Cloud API, Gmail/Outlook sync and calendar booking.',
      'Planned: attachment object storage and automated closed-window WhatsApp template management.'
    ],
    extra: 'Shared inbox, Needs human reply filtering, source citations and escalation are Tested locally · walkthrough available; direct CRM handoff activation and external telephony, WhatsApp, email and booking channels Require provider setup.',
    use: 'Filter Needs human reply, inspect the cited draft and weak-evidence flag, and assign a named owner and 14:00 callback.'
  },
  {
    id: 'sales',
    title: 'Sales & Intelligence',
    displayTitle: 'Sales & Intelligence',
    bucket: 'find-win',
    bestFor: 'Managing directors, regional sales managers and commercial directors',
    hubLine: 'Find businesses by industry and area, then review the evidence.',
    hubProblem: 'Commercial teams waste hours searching directories without knowing who operates a local branch, who owns the company, or which signals warrant a follow-up.',
    hubWorkflow: 'Find and research businesses by Industry and Area (Google Maps + Website check + Companies House), review company officers separately from recorded account contacts, then turn Opportunity Radar signals, UK tenders and 14-day stale alerts into Action Queue follow-ups and won-deal proposals.',
    hubGain: 'Evidence-backed regional target lists that distinguish a branch trading address from its registered office before anyone calls.',
    whereItFits: 'In a regional growth partnership, Sales & Intelligence powers Step 1 (mapping the regional opportunity by industry and area) and feeds qualified accounts directly into your team’s Action Queue.',
    beforeWorkflowResult: {
      before: 'Salespeople prospect blind across unverified directories, confuse parent legal offices with local trading branches, and let quotes go cold for weeks.',
      workflow: 'Enter Industry and Area in Find and research businesses to view Google Maps trading locations, website registration checks and Companies House officers/PSCs alongside separately labelled account contacts, before saving a reviewed prospect.',
      result: 'Regional directors build clean target maps backed by verifiable UK source links, active quote reminders and won-deal handover proposals.'
    },
    outcomeLine: 'Search by industry and area. See which businesses trade locally, review their website and company records, and decide who to follow up.',
    short: 'Find businesses by industry and area.',
    plainBenefit: 'Search by industry and area. See which businesses trade locally, review their website and company records, and decide who to follow up.',
    cardCopy: 'Find businesses by industry and area, then review the evidence.',
    actionSummary: 'Run Find and research businesses by Industry and Area, inspect trading location vs Companies House evidence, and review before adding a prospect.',
    description: 'Brings together Find and research businesses (Google Maps trading locations, website registration checks, Companies House officers/PSCs and account relationship mapping) plus Opportunity Radar, UK Planning Data, Find a Tender, 14-day stale alerts and won-deal proposals.',
    benefit: 'Distinguish verified local trading branches from registered parent offices, keep registry officers distinct from account contacts and convert evidence into owned follow-ups.',
    statusBadge: 'Tested locally · walkthrough available · Requires provider setup',
    whatYouCanTry: 'Tested locally · walkthrough available: Find and research businesses by Industry & Area (Google Maps trading locations, website evidence and Companies House officers/PSCs with matched/unconfirmed/unavailable states), Account relationships mapping, Opportunity Radar follow-ups, UK Planning Data & Find a Tender lookup, 14-day stale flags and Delivery proposal builder. Requires provider setup: live production Google Maps/Companies House API activation, first live Opportunity Radar feed and mailbox outreach sending.',
    ctaLabel: 'Request a Sales & Intelligence walkthrough',
    leadDiscovery: {
      badge: 'Tested locally · walkthrough available · Live provider keys Require provider setup',
      heading: 'Find and research businesses',
      intro: 'Search by Industry and Area first, inspect local trading branches alongside UK statutory company records, and require an explicit review step before adding anyone to your prospect list.',
      searchExample: {
        industry: 'Electrical & Building Supplies',
        area: 'Littlehampton & West Sussex',
        mode: 'Market discovery and UK registry (Google Maps + Website check + Companies House)'
      },
      branchVsRegisteredNote: 'Why trading address and registered office are kept separate: a regional branch often trades on an industrial estate under a local name while its legal entity’s registered office sits at an accountant’s address or distant head office. Find and research businesses displays both clearly so reviewers confirm who actually operates the local site.',
      sampleResult: {
        company: 'Northfield Technical Wholesale — Littlehampton Branch (Synthetic Sample)',
        tradingLocation: 'Unit 4, Lineside Industrial Estate, Littlehampton, BN17 7EH (Google Maps · 01903 000 000 · northfield.example)',
        websiteStates: [
          ['Matched', 'Official website footer lists Company No. 08412901; confirmed active against Companies House profile (Northfield Technical Wholesale Ltd, Registered office: 12 Bishopsgate Lane, London, EC2N 4AA).'],
          ['Unconfirmed / Ambiguous', 'Example subsidiary site lists two group numbers or is linked via a group legal page — flagged “Confirm branch operator” until checked by a user.'],
          ['Unavailable / Missing', 'Google Maps returned no website, or website blocked checks — flagged honestly without guessing a legal match.']
        ],
        officersAndPsc: [
          'Martin Bell — Director (Companies House active officer)',
          'Claire Bell — Person with Significant Control (Companies House PSC · 75%+ shares)'
        ],
        accountContacts: [
          'Jordan Smith — Hiring Manager / Branch Operations Lead (Recorded account relationship · jordan@northfield.example)',
          'Taylor Reed — Finance & Procurement Approver (Recorded account contact · CRM account)'
        ],
        reviewStep: 'Prospects remain out of your CRM/pipeline until a team member confirms the evidence (optionally checking the website registration wording against Companies House) and clicks Save to Prospects.'
      }
    },
    problemsSolved: [
      'Reps pull lists without verifying whether a local branch belongs to an active independent company or a national group.',
      'Statutory company directors are confused with day-to-day hiring managers and operational budget owners.',
      'Open opportunities go quiet for 14+ days without Action Queue escalation or structured won-deal Delivery proposals.'
    ],
    whatWeOffer: [
      'Find and research businesses (Tested locally · walkthrough available): Industry + Area search combining Google Maps trading locations, website verification (matched/unconfirmed/unavailable states) and Companies House officers & PSCs, verified locally across standalone Sales Growth and Power CRM branch builds.',
      'Separately labelled Account Relationships (synthetic account map example): record hiring managers, budget owners and role evidence distinct from statutory officers.',
      'Opportunity Radar hiring signals, UK Planning Data & Find a Tender lookup, 14-day stale-opportunity alerts, quote follow-up and won-deal Delivery proposals.'
    ],
    exampleToShow: 'Searching "Electrical Wholesale" in "Littlehampton" surfaces a local Google Maps branch address, matches its website registration number to its London registered office, lists Companies House officers alongside separately recorded branch hiring managers, and waits for user confirmation before saving as a prospect.',
    roles: 'Managing directors, regional sales leaders, commercial directors and business development teams.',
    practicalExample: 'A regional sales director enters Industry and Area in Find and research businesses, reviews why a local branch matches an active UK company with a separate registered office, records the branch hiring manager separately from statutory directors, saves the reviewed prospect, and assigns a dated Action Queue follow-up.',
    relatedIds: ['crm', 'delivery'],
    outcomes: [
      ['Find and research businesses (Tested locally)', 'Search by Industry and Area across Google Maps trading locations, official websites and Companies House records — separating branch trading addresses from registered offices before saving prospects.'],
      ['Opportunity Radar, Tenders & Planning Data', 'Spot local England Planning Data approvals and Find a Tender procurement notices (up to 300 notices), and accept dated Opportunity Radar hiring signals into existing prospect tasks.'],
      ['Account mapping, stale alerts & Delivery proposals', 'Keep statutory officers separate from hiring/budget contacts, flag 14-day stale opportunities and overdue quotes, and build confirmed Delivery proposals for won deals.']
    ],
    featureGroups: [
      ['Find and research businesses (Tested locally · walkthrough available)', 'Primary Industry and Area search returning Google Maps trading locations, website check states (matched, unconfirmed, unavailable), Companies House company numbers/SIC codes/officers/PSCs and an explicit review-and-save gate. Tested locally in standalone Sales Intelligence (32 passing unit tests) and Power CRM branch build.'],
      ['Companies House officers vs Account contacts', 'Displays active officers and PSCs from Companies House in their own evidence block while recording operational contacts (hiring managers, budget owners) and supporting notes separately under Account Relationships.'],
      ['Opportunity Radar: hiring signal to follow-up', 'Reviews dated hiring evidence from an approved source with ranking reason and source link; owner acceptance adds a dated follow-up on a matching existing prospect (reusing existing tasks on repeat submissions).'],
      ['Market Intelligence: UK Planning & Tenders', 'Searches England Planning Data (top 10 of up to 100 matching records) and Find a Tender (up to 300 notices by region) across UK towns/cities or full NI postcodes with direct official source links.'],
      ['Action Queue, quote tracking & Delivery proposals', 'Flags opportunities untouched for 14 days alongside overdue quotes (1 tracked quote limit), keeps outreach drafts human-approved and creates Delivery proposals for recorded wins.']
    ],
    marketIntelligence: {
      heading: 'Market Intelligence: UK Planning Data & Find a Tender',
      exampleTitle: 'Example · Leeds regional opportunity search',
      exampleBody: 'A regional sales lead enters "Leeds", picks a 25-mile radius, 90-day lookback and optional keyword "expansion" to spot nearby commercial builds on Planning Data and regional tenders on Find a Tender before deciding which accounts to research.',
      bullets: [
        'Search any UK town/city or full Northern Ireland postcode with 5–100 mile radius and 30/90-day lookback.',
        'Planning Data (planning.data.gov.uk): covers participating local authorities in England (coverage varies by area; capped at first 100 matching records, top 10 shown).',
        'Find a Tender (find-tender.service.gov.uk): scans up to 300 recent UK procurement notices matched by wider delivery region with explicit partial-coverage notices.',
        'Displays direct source links and clear temporary outage messages.'
      ]
    },
    prospectIntelligence: {
      heading: 'Prospect Intelligence & Account Relationships',
      exampleTitle: 'Example · Synthetic account relationship map',
      exampleBody: 'After verifying the legal entity ("Northfield Technical Wholesale Ltd · 08412901"), the team adds two operational contacts under Account Relationships — Jordan Smith (Hiring Manager · verified from intro call) and Taylor Reed (Finance Approver · CRM account) — kept visibly distinct from statutory directors.',
      bullets: [
        'Import mapped CSV columns (company, sector, location, source) or save reviewed candidates from Find and research businesses.',
        'Scores Customer fit, Evidence strength and Contactability independently so missing phone details never hide high-fit prospects.',
        'Separates Companies House statutory officers/PSCs from day-to-day operational contacts with per-contact role and evidence source.',
        'Human review gate: Accept and assign, Further research, Reject, or Revoke with reason (stale evidence blocked until refreshed).'
      ]
    },
    opportunityRadar: {
      badge: 'Tested locally · walkthrough available · First live feed Requires provider setup',
      heading: 'Opportunity Radar: hiring evidence to dated prospect follow-up',
      exampleTitle: 'Example · Accepted hiring signal linked to an existing prospect',
      exampleBody: 'An approved hiring signal arrives with a dated source record and ranking reason. The owner reviews the evidence, accepts the signal and sets a due date — creating a dated follow-up task directly on the matching existing prospect while reusing existing tasks on repeat submissions.',
      bullets: [
        'Surfaces dated hiring evidence from an approved source with ranking reason and original source record.',
        'Owner reviews and accepts the signal before any follow-up is added to the matching existing prospect.',
        'Repeat submissions reuse the existing follow-up task cleanly without creating duplicates.',
        'Tested locally · walkthrough available; connecting the first live Opportunity Radar hiring feed Requires provider setup.'
      ]
    },
    included: [
      'Tested locally · walkthrough available: Find and research businesses (Industry & Area across Google Maps, Website check and Companies House)',
      'Tested locally · walkthrough available: Account relationships mapping, Opportunity Radar follow-ups and 14-day Action Queue alerts',
      'Market Intelligence (England Planning Data & UK Find a Tender) with direct official source links',
      'Delivered win proposals ready for Automation Studio approval and Business Delivery'
    ],
    inDevelopment: [
      'Requires provider setup: production activation of live Google Maps Places and Companies House keys in live client tenants, first live Opportunity Radar hiring feed and connected mailbox sending.',
      'Planned: scheduled background web monitoring, automated contact enrichment and registry webhooks.'
    ],
    extra: 'Find and research businesses, Account Relationships, UK Planning/Tender search, Prospect Intelligence, Opportunity Radar follow-ups and Delivery proposals are Tested locally · walkthrough available (backed by 32 passing tests); production API keys, live Opportunity Radar feeds and live mailbox sending Require provider setup.',
    use: 'Search Industry and Area in Find and research businesses, verify local branch vs registered office evidence, and assign an Action Queue follow-up.'
  },
  {
    id: 'delivery',
    title: 'Business Delivery',
    displayTitle: 'Business Delivery',
    bucket: 'deliver-scale',
    bestFor: 'Operations directors, delivery leads and finance owners',
    hubLine: 'Turn agreed work and client approvals into a billing handoff.',
    hubProblem: 'Client approvals, delivery milestone evidence and internal billing drafts sit in separate places, and overdue invoice checks lack an auditable portal log.',
    hubWorkflow: 'Milestone evidence → client decision (authenticated portal) → internal billing draft → finance CSV download or reviewed JSON download/upload to Power CRM Service Desk. Separately, track overdue invoice portal checks live in Power CRM.',
    hubGain: 'Zero guesswork between approved delivery work and finance billing prep, plus an auditable evidence trail on every overdue invoice.',
    whereItFits: 'In a regional growth partnership, Business Delivery ensures newly won regional accounts move cleanly through agreed milestones, client sign-offs and billing handoffs.',
    beforeWorkflowResult: {
      before: 'Finance waits for verbal confirmation that a milestone was approved, while delivery evidence and overdue invoice checks sit across scattered emails.',
      workflow: 'Delivery logs milestone evidence in an authenticated client progress portal (approved vs changes requested), locks an internal billing draft and exports a finance CSV or reviewed JSON handoff for Power CRM — separate from live Power CRM overdue-invoice portal checks.',
      result: 'Finance receives verified internal billing drafts tied to client approval, and every overdue invoice shows what staff checked in the billing portal.'
    },
    outcomeLine: 'Turn approved delivery milestones into an internal billing draft and finance/CRM handoff — alongside live Power CRM overdue-invoice tracking.',
    short: 'Turn agreed work into a billing handoff.',
    plainBenefit: 'Turn agreed work and client approvals into an internal billing draft (finance CSV or reviewed JSON download/upload to Power CRM), alongside the separate Live in Power CRM overdue-invoice check workflow.',
    cardCopy: 'Turn agreed work and client approvals into a billing handoff.',
    actionSummary: 'Review client milestone approvals, create an internal billing draft for CSV or Power CRM JSON handoff, or record overdue invoice portal evidence.',
    description: 'Combines the locally tested delivery project plan, client progress portal and milestone-to-billing draft workflow (internal billing draft + finance CSV + reviewed JSON upload to Power CRM) with the separate Live in Power CRM overdue-invoice check.',
    benefit: 'Link client-approved milestones to locked internal billing drafts without duplicating handovers or claiming unverified bank/accounting automation.',
    statusBadge: 'Live in Power CRM · Tested locally · walkthrough available',
    powerCrmLinkLabel: 'Sign in to Power CRM Service Desk',
    billingHandoff: {
      badge: 'Tested locally · walkthrough available · Verified in Business Delivery & Power CRM branch tests',
      heading: 'Turn approved delivery milestones into a billing draft.',
      copy: 'See what the client approved and which milestones need changes. When the delivery record is ready for billing review, create an internal draft, download a finance CSV, or review and link the draft to the matching Power CRM Service Desk case.',
      steps: [
        ['01 · Milestone evidence', 'Track agreed deliverables, named owners, due dates and evidence gaps, then publish shareable milestone packs while private internal notes stay excluded.'],
        ['02 · Client decision', 'Recipients sign into the tenant-isolated client progress portal (read-only or approve permissions) to record Approved or Changes requested on shared milestones.'],
        ['03 · Internal billing draft', 'Once the delivery record reaches invoice stage, create a locked internal billing draft capturing reference, GBP amount and approved milestone description (invalidated automatically if milestone evidence changes).'],
        ['04 · Finance export or CRM handoff', 'Download a finance CSV (GBP amount and description) or use a reviewed JSON download and upload to link the internal billing draft to the matching Power CRM Service Desk case.']
      ],
      boundaryNote: 'Consistently called an internal billing draft and transferred via reviewed JSON download and upload between Business Delivery and Power CRM. Automated live accounting sync, bank reconciliation and automated payment collection remain Planned.'
    },
    liveBriefing: {
      badge: 'Live in Power CRM',
      heading: 'Overdue invoice case workflow with manual portal evidence.',
      copy: 'Separate from preparing a new internal billing draft, Power CRM Service Desk helps owners chase issued overdue invoices: filter overdue cases, open the source billing portal, manually record the observed status and source link, inspect prior check history and send a follow-up draft to Personal AI Team for separate review.',
      accessPath: 'Power CRM → Service Desk → Overdue Invoice Cases',
      verificationNote: 'Manual portal observation workflow is Live in Power CRM. Client milestone approvals, internal billing drafts, finance CSV and reviewed JSON handoff to Power CRM Service Desk are Tested locally · walkthrough available (backed by Business Delivery & Power CRM tests).',
      boundaryNote: 'Live accounting integrations, automated bank reconciliation, payment collection and automated portal scraping are Planned (not currently live).'
    },
    whatYouCanTry: 'Tested locally · walkthrough available: stable won-deal onboarding, project plan deliverables & evidence gaps, tenant-isolated client progress portal, internal billing drafts, finance CSV download and reviewed JSON upload to Power CRM Service Desk. Live in Power CRM: overdue-invoice portal evidence checks and Personal AI Team follow-up draft review.',
    ctaLabel: 'Request a Business Delivery walkthrough',
    problemsSolved: [
      'Finance raises invoices late or incompletely because client milestone approvals live in separate email threads.',
      'Repeated handover imports create duplicate onboarding records with conflicting delivery owners.',
      'Overdue invoice follow-ups rely on memory rather than recording what staff actually checked in the source portal.'
    ],
    whatWeOffer: [
      'Turn approved delivery milestones into a billing draft (Tested locally · walkthrough available): milestone evidence → client decision → internal billing draft → finance CSV or reviewed JSON download/upload to Power CRM Service Desk.',
      'Tenant-isolated client progress portal (Tested locally · walkthrough available): shareable milestone packs exclude private internal notes and distinguish read-only vs approve links.',
      'Overdue invoice check workflow (Live in Power CRM): filter overdue issued invoices, record manual portal status + source link and send a follow-up draft to Personal AI Team for human review.'
    ],
    exampleToShow: 'A client approves a Shortlist Milestone Pack in the delivery portal; Operations creates a locked internal billing draft (£2,500.00), downloads the finance CSV and uploads the reviewed JSON handoff to the matching Power CRM Service Desk case.',
    roles: 'Operations directors, delivery managers, finance controllers and client onboarding leads.',
    practicalExample: 'After onboarding opens cleanly from a reviewed won-deal proposal, Tom Vance publishes a shareable milestone pack for Client Alpha, receives their Approved decision in the client progress portal, locks an internal billing draft and exports both a finance CSV and a reviewed JSON file linking to Power CRM Service Desk — while separately tracking any issued overdue invoices live in Power CRM.',
    relatedIds: ['sales', 'automation'],
    outcomes: [
      ['Milestone approvals to internal billing drafts (Tested locally)', 'Connect milestone evidence and client approval/change requests directly to locked internal billing drafts, finance CSV downloads and reviewed JSON handoffs into Power CRM.'],
      ['Tenant-isolated client progress portal & project plan', 'Keep private delivery notes strictly internal while clients view milestones and approve shareable items using scoped read-only or approve links.'],
      ['Live in Power CRM overdue-invoice checks', 'Maintain a separate, auditable log of staff-entered billing portal observations, check history and reviewable Personal AI Team follow-up drafts.']
    ],
    featureGroups: [
      ['Turn approved milestones into an internal billing draft (Tested locally · walkthrough available)', 'Moves cleanly across milestone evidence → client decision → internal billing draft → finance CSV export or reviewed JSON download/upload into Power CRM Service Desk.'],
      ['Project plan & tenant-isolated client portal (Tested locally · walkthrough available)', 'Tracks deliverables, owners, due dates, evidence gaps and structured client approvals while excluding internal-only evidence and other clients’ records.'],
      ['Live Power CRM overdue-invoice workflow (Live in Power CRM)', 'Filters overdue issued invoices so owners open the source portal, manually enter observed status + source link, check prior history and send a draft to Personal AI Team.'],
      ['Stable onboarding & duplicate protection', 'Preserves one stable onboarding reference across retried Sales-to-Delivery handovers so operations never create duplicate client records.']
    ],
    included: [
      'Tested locally · walkthrough available: project plan, tenant-isolated client portal approvals, internal billing drafts, finance CSV & reviewed JSON handoff to Power CRM',
      'Live in Power CRM: overdue-invoice portal observation log, check history and Personal AI Team draft review',
      'Duplicate-safe onboarding record creation matching by handover reference'
    ],
    inDevelopment: [
      'Planned: live accounting system connectors, automated bank reconciliation, online payment collection and automated billing portal checks.',
      'Planned: automated customer welcome sequences and self-service billing portals.'
    ],
    extra: 'Milestone approvals, internal billing drafts, finance CSV downloads and reviewed JSON uploads to Power CRM are Tested locally · walkthrough available (verified across local tests in both Business Delivery and Power CRM); overdue-invoice manual portal checks are Live in Power CRM; live accounting/reconciliation/payment collection remain Planned.',
    use: 'Approve a shareable client milestone, create an internal billing draft, and export a finance CSV or reviewed Power CRM handoff JSON.'
  },
  {
    id: 'automation',
    title: 'Automation',
    displayTitle: 'Automation Studio & Power CRM Briefing',
    bucket: 'deliver-scale',
    bestFor: 'Operations leads, commercial coordinators and finance owners',
    hubLine: 'See what’s waiting for approval, what failed and what can be retried.',
    hubProblem: 'Won deals wait between systems with unapproved edits, silent failures, or uncertainty over whether retry will duplicate an onboarding record.',
    hubWorkflow: 'Review recorded-win proposals in Automation Studio’s approval queue, inspect attempt history and failure details, verify uncertain receipts and retry only when eligible — alongside the on-demand Live in Power CRM Automation briefing.',
    hubGain: 'Zero silent drops or duplicate handovers, and immediate visibility into what failed and what needs human sign-off.',
    whereItFits: 'In a regional growth partnership, Automation sits between winning work and starting delivery — preventing messy handovers when a branch wins a contract.',
    beforeWorkflowResult: {
      before: 'Won-deal handoffs happen over ad-hoc emails or scripts with no visibility into exact approved scope, failed runs or safe retries.',
      workflow: 'Sales & Intelligence exports a recorded-win proposal into Automation Studio, staff approve the exact contents in the approval queue, inspect individual attempt history and retry timing if a failure occurs, and pass confirmed handovers into Business Delivery — separate from the on-demand Live in Power CRM Automation briefing.',
      result: 'Every handover has an exact-content approval record, explicit retry eligibility and one clean Business Delivery onboarding record.'
    },
    outcomeLine: 'See what’s waiting, what failed and what needs approval across Automation Studio handovers and the live Power CRM Automation briefing.',
    short: 'See what’s waiting, what failed and what needs approval.',
    plainBenefit: 'See what’s waiting for approval, what failed and what can be retried across Automation Studio handovers (Sales & Intelligence → Automation Studio → Business Delivery) and the on-demand Power CRM Automation briefing.',
    cardCopy: 'See what’s waiting for approval, what failed and what can be retried.',
    actionSummary: 'Review exact scope in the Automation Studio approval queue, inspect individual attempt history/retry eligibility, or generate the on-demand Power CRM Automation briefing.',
    description: 'Puts Automation Studio’s approval queue, attempt history, failure visibility and retry eligibility front and centre — naming which product approves and which receives, while keeping the on-demand Power CRM briefing separate from standalone workers and provider activation.',
    benefit: 'Give operators one clear approval queue and retry-safe receipt log between Sales wins and Business Delivery, plus live Power CRM attention alerts.',
    statusBadge: 'Live in Power CRM · Tested locally · walkthrough available',
    powerCrmLinkLabel: 'Sign in to Power CRM Service Desk',
    liveBriefing: {
      badge: 'Live in Power CRM',
      heading: 'On-demand Power CRM Automation briefing.',
      copy: 'Inside Power CRM (Outreach Centre → Service Desk → Generate briefing), signed-in owners generate an on-demand Automation briefing highlighting overdue Automation cases, missing stage evidence and drafts awaiting review — opening the source case to assign the next step or send a draft to Personal AI Team.',
      accessPath: 'Power CRM → Outreach Centre → Service Desk → Generate briefing',
      verificationNote: 'On-demand Automation briefing is Live in Power CRM. Standalone Automation Studio (exact-action approval queue, attempt history, retry eligibility, scheduled local briefings) remains Tested locally · walkthrough available, and standalone scheduled production workers & publisher activation Require provider setup.',
      boundaryNote: 'Power CRM owns the on-demand live briefing; Automation Studio owns proposal approval and handover execution receipts; Business Delivery receives confirmed won-deal handovers.'
    },
    whatYouCanTry: 'Live in Power CRM: on-demand Automation briefing under Outreach Centre → Service Desk → Generate briefing. Tested locally · walkthrough available: Automation Studio approval queue (exact contents sign-off), recorded-win handoff from Sales & Intelligence to Business Delivery, individual attempt history, failure visibility, retry eligibility, uncertain-receipt check and CLI fallback. Requires provider setup: standalone scheduled background workers and production publisher activation.',
    ctaLabel: 'Request an Automation walkthrough',
    problemsSolved: [
      'Scope changes slip past prior approvals during Sales-to-Delivery handovers.',
      'Failed or timed-out runs give no clear reason or safe window showing when a retry can run without creating duplicates.',
      'On-demand live case alerts in Power CRM get confused with standalone background worker orchestration.'
    ],
    whatWeOffer: [
      'Automation Studio approval queue (Tested locally · walkthrough available): Sales & Intelligence exports a recorded-win proposal into Automation Studio, where a human approves exact contents (any edit invalidates approval) before execution into Business Delivery.',
      'Attempt history, failure visibility & retry eligibility (Tested locally · walkthrough available): inspect every attempt, see failure reasons and retry eligibility, and flag uncertain outcomes for a receipt check before retrying.',
      'Live in Power CRM on-demand Automation briefing — kept distinct from standalone scheduled background workers and external provider activation (Requires provider setup).'
    ],
    exampleToShow: 'A recorded win exported from Sales & Intelligence sits waiting in Automation Studio; an operator approves exact scope, inspects Attempt #1 after a timeout (uncertain outcome -> receipt check), and confirms safe creation of one record in Business Delivery.',
    roles: 'Operations leads, commercial coordinators and finance/delivery managers overseeing sales handovers.',
    practicalExample: 'Step 1: Sales & Intelligence prepares a won-deal delivery proposal. Step 2: Automation Studio lists the proposal in its approval queue — an operator approves exact contents and monitors attempt history, retry eligibility and receipt outcome (`created`, `already_exists`, `rejected`, or `unconfirmed` receipt check). Step 3: Business Delivery receives the confirmed handover with a single stable onboarding reference.',
    relatedIds: ['delivery', 'ai-team'],
    outcomes: [
      ['Exact approval queue (Tested locally · walkthrough available)', 'Approves exact proposal scope inside Automation Studio before handing work to Business Delivery — invalidating sign-off automatically if any detail changes.'],
      ['Attempt history, failures & retry eligibility', 'Displays individual attempt history, failure reasons, retry windows and uncertain outcomes that explicitly require a receipt check rather than silent repeats.'],
      ['Distinct live briefing vs standalone workers', 'Keeps the Live in Power CRM on-demand Automation briefing clearly separate from standalone scheduled workers and publisher activation (Requires provider setup).']
    ],
    featureGroups: [
      ['Approval queue & recorded-win handoff (Tested locally · walkthrough available)', 'Sales & Intelligence sends a won proposal to Automation Studio; staff approve exact contents in Automation Studio, which then sends the confirmed handoff to Business Delivery.'],
      ['Attempt history, failure visibility & retry eligibility (Tested locally · walkthrough available)', 'Shows individual attempt timestamps, failure messages, retry eligibility timing and explicit receipt states so operators know what failed and what can safely retry.'],
      ['On-demand Power CRM Automation briefing (Live in Power CRM)', 'Signed-in owners run Generate briefing on demand in Power CRM Service Desk to catch overdue Automation cases and missing stage evidence.'],
      ['Standalone scheduled runs, workers & publishers (Requires provider setup)', 'Background standalone workers, scheduled autonomous runs and production external publishers are gated behind Requires provider setup.']
    ],
    included: [
      'Live in Power CRM: on-demand Automation briefing under Outreach Centre → Service Desk → Generate briefing',
      'Tested locally · walkthrough available: Automation Studio approval queue, Sales & Intelligence → Business Delivery worked handover, individual attempt history, failure visibility and retry eligibility',
      'Explicit receipt states (`created`, `already_exists`, `rejected`, `unconfirmed` receipt check)'
    ],
    inDevelopment: [
      'Requires provider setup: standalone scheduled production workers, production publisher activation and external ERP/accounting webhooks.',
      'Planned: configurable multi-stage approval rules per client workspace.'
    ],
    extra: 'Shows Automation Studio (Tested locally · walkthrough available) and the on-demand Live in Power CRM briefing cleanly separated from standalone scheduled runs, background workers and production publisher activation (Requires provider setup).',
    use: 'Review a won-deal proposal in Automation Studio, check its attempt history after a timeout and verify a clean receipt in Business Delivery.'
  },
  {
    id: 'ai-team',
    title: 'AI Team & Power Command Centre',
    displayTitle: 'Human-Approved AI Team',
    bucket: 'deliver-scale',
    bestFor: 'Directors, hiring leads and commercial research managers',
    hubLine: 'Review evidence, briefs and draft actions before using them.',
    hubProblem: 'Candidates, accounts and follow-up drafts make claims without an easy way to verify exact source quotes or keep human sign-off attached.',
    hubWorkflow: 'Shortlist evidence checks (compare Qualification, Experience and Project scale claims against exact quotes from supplied text), cited briefs from approved excerpts, human revisions and Personal AI Team draft review.',
    hubGain: 'Every shortlist claim, brief and follow-up draft links back to an exact quote or source case, with human judgement making the final decision.',
    whereItFits: 'In a regional growth partnership, AI Team helps partners verify candidate shortlist claims against supplied text and review case-linked follow-up drafts before anything goes out.',
    beforeWorkflowResult: {
      before: 'Managers spend hours cross-checking shortlist claims, notes and drafted emails without knowing where each statement came from.',
      workflow: 'Reviewers run Shortlist evidence review against supplied source text (flagging found vs missing exact quotes for human decision), inspect approved-source cited briefs, and check Personal AI Team case-linked drafts.',
      result: 'Finding an exact quote is fast and verifiable, missing evidence stands out immediately, and people always decide what a quote supports.'
    },
    outcomeLine: 'Review evidence, briefs and draft actions before using them — anchored to exact quotes and human approval.',
    short: 'Review evidence, briefs and draft actions.',
    plainBenefit: 'Compare shortlist claims with exact quotes from supplied source text, prepare cited briefs from approved notes and review case-linked draft actions before using them.',
    cardCopy: 'Review evidence, briefs and draft actions before using them.',
    actionSummary: 'Check shortlist qualification/experience/scale claims against supplied source text, review cited briefs, or approve case-linked drafts in Power CRM.',
    description: 'Connects Shortlist evidence checks (exact quote verification for Qualification, Experience and Project scale claims), approved-source cited briefs, Research Workbench and Personal AI Team draft review — while keeping cross-service citation fetching honestly gated.',
    benefit: 'Verify exact supporting quotes before sharing shortlists or approving case-linked follow-ups, with no unverified autonomous sending.',
    statusBadge: 'Live in Power CRM · Tested locally · walkthrough available · Requires provider setup',
    powerCrmLinkLabel: 'Sign in to Power CRM Personal AI Team',
    shortlistEvidence: {
      badge: 'Tested locally · walkthrough available · Verified in AI Team unit tests (3000da7)',
      heading: 'Check the evidence before sharing a shortlist',
      copy: 'Compare claims about qualifications, experience or project scale with an exact quote from supplied source text. See where a quote is missing, then have a reviewer decide whether the evidence supports the claim.',
      checks: [
        ['1. Supply permitted source text', 'Reviewer pastes permitted interview notes, candidate write-up or supplied source document (stays in the page, up to 20,000 chars).'],
        ['2. Match claims to exact quotes', 'Checks claims across Qualification, Experience and Project scale against exact contiguous quotes (minimum 12 characters), reporting "Quote missing from the source" or "Quote found. Confirm it supports the claim before sharing."'],
        ['3. Reviewer makes the decision', 'Finding a quote is only one review step — the reviewer reads the highlighted context and decides whether the quote genuinely supports the shortlist claim before sharing with a client.']
      ]
    },
    whatYouCanTry: 'Live in Power CRM: Personal AI Team draft review queue for Service Desk follow-ups. Tested locally · walkthrough available: Check the evidence before sharing a shortlist (Qualification, Experience and Project scale quote matching in AI Team), approved-source extractive cited briefs, human revision rounds and Research Workbench. Requires provider setup: live cross-service citation fetching across separate applications.',
    ctaLabel: 'Request an AI Team walkthrough',
    problemsSolved: [
      'Shortlist summaries risk overstating qualifications, experience or project scale without verified source quotes.',
      'AI-generated briefs fail to show exact passages from approved company material.',
      'Case follow-up drafts need human review before reaching customers.'
    ],
    whatWeOffer: [
      'Check the evidence before sharing a shortlist (Tested locally · walkthrough available): compares Qualification, Experience and Project scale claims against exact quotes from supplied text, flags missing quotes, and leaves final claim judgement to a reviewer.',
      'Approved-source cited briefs & Research Workbench (Tested locally · walkthrough available): extractive briefs with citations, human revision rounds and session continuity.',
      'Personal AI Team draft review (Live in Power CRM): owners review case-linked follow-ups before separate approval; cross-service citation fetching remains Requires provider setup.'
    ],
    exampleToShow: 'Before issuing a regional director shortlist, a partner pastes permitted interview notes into AI Team Shortlist Evidence, spots one project-scale claim with a missing quote, confirms two valid qualification/experience quotes and finalises the shortlist for review.',
    roles: 'Hiring directors, search partners, commercial managers and operations heads reviewing briefs and shortlists.',
    practicalExample: 'A hiring partner runs Shortlist evidence review on a three-claim candidate summary (`Qualification`, `Experience`, `Project scale`), checks why one quote is flagged missing and updates it before sending the shortlist link; separately, owners inspect case-linked follow-up drafts inside Power CRM Personal AI Team.',
    relatedIds: ['crm', 'automation'],
    outcomes: [
      ['Shortlist evidence review (Tested locally)', 'Checks Qualification, Experience and Project scale claims against exact quotes in supplied source text so missing quotes are caught before sharing — with humans making the final support decision.'],
      ['Cited briefs & Research Workbench (Tested locally)', 'Keeps extractive briefs grounded in approved material with passage citations and revision rounds across sessions.'],
      ['Live CRM draft review & cross-service boundary', 'Personal AI Team case-linked draft approval is Live in Power CRM, while live cross-service citation fetching across applications Requires provider setup.']
    ],
    featureGroups: [
      ['Check the evidence before sharing a shortlist (Tested locally · walkthrough available)', 'Checks Qualification, Experience and Project scale claims against exact >=12-char quotes in supplied text, catching missing quotes and requiring human confirmation.'],
      ['Approved-source cited briefs & human revisions (Tested locally · walkthrough available)', 'Builds extractive briefs from permitted notes with inline citations, supporting revision requests and Research Workbench continuity.'],
      ['Case-linked next-action drafts (Live in Power CRM)', 'Owners open the linked Service Desk case in Power CRM to verify decisions before approving follow-up drafts in Personal AI Team.'],
      ['Cross-service citation fetching (Requires provider setup)', 'Automated cross-service citation retrieval across separate Power-Up applications is verified as Requires provider setup and is not claimed as live today.']
    ],
    included: [
      'Tested locally · walkthrough available: Check the evidence before sharing a shortlist, cited extractive briefs, human revision rounds and Research Workbench',
      'Live in Power CRM: Personal AI Team draft review queue for case-linked follow-ups',
      'Explicit boundary separating exact-quote checks from final human claim acceptance'
    ],
    inDevelopment: [
      'Requires provider setup: live cross-service citation fetching across separate Power-Up applications.',
      'Planned: expanded specialist workflow templates only where verified end to end.'
    ],
    extra: 'Keeps Shortlist evidence review and cited briefs (Tested locally · walkthrough available), Personal AI Team draft review (Live in Power CRM), and cross-service citation fetching (Requires provider setup) clearly distinct.',
    use: 'Check Qualification, Experience and Project scale claims against supplied interview notes before sharing a candidate shortlist.'
  },
  {
    id: 'marketing',
    title: 'Marketing & Social Media',
    displayTitle: 'Marketing & Social Media',
    bucket: 'find-win',
    bestFor: 'Managing directors, regional commercial leads and marketing managers',
    hubLine: 'Plan a campaign test and connect it to reviewed outcomes.',
    hubProblem: 'Campaign ideas, social/email drafts and revenue outcomes sit in disconnected files, and missing spend figures get guessed instead of flagged.',
    hubWorkflow: 'Cited observation → proposed campaign test → reviewed content (social post, email, article outline, plus reuse across channels on one ID) → imported outcomes against the same campaign ID with missing figures marked unknown.',
    hubGain: 'Every campaign asset links back to its research observation and imported outcome metrics without fabricated estimates.',
    whereItFits: 'In a regional growth partnership, Marketing & Social Media keeps regional campaign tests tied to real meeting, win and contribution numbers rather than vanity impressions.',
    beforeWorkflowResult: {
      before: 'Regional campaigns run ad-hoc posts with no link between the market insight that sparked them, approved copy versions and won commercial outcomes.',
      workflow: 'Log a cited competitor or trend observation, approve a campaign test, save and reuse approved copy across social, email and article formats on one campaign ID, and compare imported sales and finance outcomes.',
      result: 'Full visibility from observation through approved copy to cost per attended meeting, cost per win and contribution — leaving missing figures honestly marked unknown.'
    },
    outcomeLine: 'Connect campaign activity to outcomes your team can review — from cited observation through reused content to honest imported results.',
    short: 'Connect campaign activity to outcomes.',
    plainBenefit: 'Connect campaign activity to outcomes your team can review: cited observation → proposed campaign test → reviewed & reused content → imported outcomes against one campaign ID.',
    cardCopy: 'Plan a campaign test and connect it to reviewed outcomes.',
    actionSummary: 'Log a cited observation, approve a test, draft & reuse copy across channels, and compare imported outcomes on the same campaign ID.',
    description: 'Browser-local campaign workflow linking cited competitor/trend observations, campaign test approval, multi-channel copy reuse (social post, email, article outline) and imported outcome comparison under a single campaign ID.',
    benefit: 'Keep research notes, approved cross-channel copy and imported win/cost outcomes unified on one campaign ID with unknown-figure safeguards.',
    statusBadge: 'Tested locally · walkthrough available · Sample-data demo · Requires provider setup',
    whatYouCanTry: 'Tested locally · walkthrough available (browser-local): log a cited observation, propose and approve a campaign test, draft a social post/email/article outline, reuse approved copy across channels and compare imported outcomes against the same campaign ID with missing figures marked unknown. Sample-data demo: explore comparative campaign outcomes in the website dashboard. Requires provider setup / Planned: ad-spend connectors, external analytics sync and live social publishing.',
    ctaLabel: 'Request a Marketing walkthrough',
    problemsSolved: [
      'Regional marketing tests lack a shared campaign ID tying market research, copy drafts and pipeline wins together.',
      'Rewriting social posts, outreach emails and articles manually wastes time and introduces inconsistent claims.',
      'Missing finance cost entries get zeroed out instead of remaining visibly marked unknown.'
    ],
    whatWeOffer: [
      'Tested locally · walkthrough available (browser-local): cited observation → proposed campaign test → human approval → social post, email and article outline drafting on one campaign ID.',
      'Cross-channel reuse: repurpose starting copy from an approved test cleanly across channels without losing the shared campaign ID.',
      'Sample-data demo & honest outcome comparison: import Sales outcomes JSON and finance figures to review cost per attended meeting, cost per win and contribution while keeping Unattributed rows and unknown figures visible.'
    ],
    exampleToShow: 'A regional marketer cites an industry expansion trend, approves test CMP-REG-01, creates and reuses approved copy across a LinkedIn post, email and article brief, then compares imported outcomes for CMP-REG-01 with unentered print costs shown as unknown.',
    roles: 'Managing directors, marketing managers and regional commercial directors tracking real pipeline return.',
    practicalExample: 'Inside the browser-local Marketing loop, a marketer cites an observation under ID CMP-REG-01, approves the test, saves a social post and reuses its approved points for an email and article outline, then imports Sales outcomes JSON to inspect qualified leads, attended meetings and wins while missing finance inputs remain marked unknown.',
    relatedIds: ['sales', 'communications'],
    outcomes: [
      ['Observation → test approval → copy reuse (Tested locally · browser-local)', 'Links a cited observation and approved test directly to reusable social, email and article content under one campaign ID.'],
      ['Imported outcome comparison (Sample-data demo)', 'Upload manual Sales JSON and finance figures to track cost per attended meeting, cost per win and contribution side by side while rejecting duplicate prospect IDs.'],
      ['Unknown-figure & channel honesty', 'Never converts missing finance spend into synthetic zeros, and marks live ad-spend connectors, analytics sync and social publishing clearly as Requires provider setup / Planned.']
    ],
    featureGroups: [
      ['Cited observation & proposed test (Tested locally · browser-local)', 'Records a cited trend or competitor observation and passes the proposed test for human approval before drafting content.'],
      ['Reviewed copy & cross-channel reuse (Tested locally · browser-local)', 'Drafts a social post, email or article outline and reuses approved starting copy across channels on the exact same campaign ID.'],
      ['Outcome review & unknown-figure guard (Sample-data demo)', 'Imports manual Sales outcomes and finance records in the browser, keeping Unattributed rows visible and marking missing costs as unknown.'],
      ['Ad-spend, analytics & publishing connectors (Requires provider setup / Planned)', 'Live ad-platform connectors, external analytics syncing and automated social post publishing remain Requires provider setup / Planned.']
    ],
    included: [
      'Tested locally · walkthrough available (browser-local): cited observations, campaign test approval, content drafting and cross-channel copy reuse',
      'Sample-data demo: manual Sales JSON & finance import comparison on the same campaign ID',
      'Duplicate prospect ID rejection and explicit unknown-figure handling'
    ],
    inDevelopment: [
      'Requires provider setup: live ad-spend API connectors and external analytics sync.',
      'Planned: live social media scheduling, automated publishing and social inbox engagement.'
    ],
    extra: 'Research observations, campaign test approval and multi-channel copy reuse are Tested locally · walkthrough available (browser-local) alongside the website Sample-data demo; live ad-spend connectors, analytics sync and publishing remain Requires provider setup or Planned.',
    use: 'Cite an observation, approve a test, reuse approved copy across channels and compare imported campaign outcomes with unknown figures kept explicit.'
  }
];

export const connectedJourneyBand = () => `<section class="ai-connect-band" id="connected-journey" aria-labelledby="connected-journey-heading"><div class="wrap"><div>${eyebrow('FROM FIRST SEARCH TO DELIVERY AND BILLING')}<h2 id="connected-journey-heading">Five connected stages.<br>With people in control.</h2><p>Trace how a UK commercial team moves from finding businesses by industry and area through prepared meetings, approved delivery milestones and a billing draft — with manual and approval gates clearly marked.</p><p class="connect-honesty"><strong>Handoff honesty:</strong> Steps use real product workflows verified locally across Sales &amp; Intelligence, Power CRM / Business CRM, Automation Studio and Business Delivery — showing manual reviews and JSON/CSV transfers rather than claiming invisible auto-sync.</p></div><ol class="connected-steps-list"><li><div class="step-icon-wrap">${iconBadge('radar', 'glass')}</div><span>01 · <a href="/sales-intelligence#lead-discovery">Sales &amp; Intelligence</a> <em>Tested locally · walkthrough available</em></span><strong>Search for businesses by industry and area and review the evidence.</strong><p>Enter Industry and Area to inspect Google Maps trading locations, website registration checks (matched/unconfirmed/unavailable) and Companies House officers/PSCs separately from account contacts before saving a prospect.</p></li><li><div class="step-icon-wrap">${iconBadge('database', 'glass')}</div><span>02 · <a href="/crm#meeting-prep">Power CRM / Business CRM</a> <em>Tested locally · walkthrough available</em></span><strong>Prepare for a meeting with account context and known contacts.</strong><p>Open the scoped pre-meeting brief showing known contacts, prior meeting outcomes, open follow-up tasks and active vacancies before the call begins.</p></li><li><div class="step-icon-wrap">${iconBadge('check', 'glass')}</div><span>03 · <a href="/crm#meeting-prep">Power CRM / Business CRM</a> <em>Tested locally · walkthrough available</em></span><strong>Review the meeting recap and confirm next actions.</strong><p>Import a TXT, VTT or SRT transcript (or enter notes), edit the recap and owner-assigned commitments, save tasks to CRM and download a reviewed client follow-up or won-deal Delivery proposal JSON.</p></li><li><div class="step-icon-wrap">${iconBadge('cog', 'glass')}</div><span>04 · <a href="/automation">Automation Studio</a> → <a href="/business-delivery">Business Delivery</a> <em>Reviewed handoff · Tested locally</em></span><strong>Hand a recorded win into delivery with agreed scope and ownership.</strong><p>Export the won-deal proposal JSON, approve its exact contents inside Automation Studio (inspecting attempt history and retries), and open one duplicate-safe onboarding record in Business Delivery.</p></li><li><div class="step-icon-wrap">${iconBadge('file', 'glass')}</div><span>05 · <a href="/business-delivery#billing-drafts">Business Delivery</a> → <a href="/business-delivery#live-power-crm-briefing">Power CRM</a> <em>Reviewed CSV / JSON handoff</em></span><strong>Review client milestones and prepare a billing draft.</strong><p>Collect client milestone decisions in the tenant-isolated progress portal, create a locked internal billing draft, and export a finance CSV or upload the reviewed JSON into the matching Power CRM Service Desk case.</p></li></ol></div></section>`;

const evidenceToActionWalkthrough = () => `<section class="wrap section editorial-centrepiece" id="evidence-to-action" aria-labelledby="evidence-to-action-heading"><div class="centrepiece-header"><div>${eyebrow('SEPARATE WORKFLOW · OVERDUE INVOICE FOLLOW-UP · LIVE IN POWER CRM')}<h2 id="evidence-to-action-heading">How overdue invoice evidence becomes a reviewed action.</h2><p>Kept distinct from milestone billing drafts: one worked Power CRM example showing the difference between <strong>rules-based alerts</strong>, <strong>staff-entered evidence</strong> and <strong>AI-assisted drafting</strong> — so buyers see where people stay in control.</p></div></div><ol class="intel-pipeline-grid handover-steps-3col"><li><span class="intel-step-num">01 · RULES-BASED ALERT · LIVE IN POWER CRM</span><h3>Spot the overdue invoice case.</h3><p>The owner Service Desk briefing flags issued overdue invoice case <code>INV-2026-108</code> with missing portal evidence, showing its owner, due date and source case link.</p><div class="intel-chip"><a href="/crm" style="text-decoration:underline">Power CRM Service Desk ↗</a></div></li><li><span class="intel-step-num">02 · STAFF-ENTERED EVIDENCE · LIVE IN POWER CRM</span><h3>Record what was seen in the portal.</h3><p>The owner opens the billing portal, manually records the observed status and source link alongside prior checks — never relying on unverified automated scraping.</p><div class="intel-chip"><a href="/business-delivery#live-power-crm-briefing" style="text-decoration:underline">Business Delivery invoice flow ↗</a></div></li><li><span class="intel-step-num">03 · AI-ASSISTED DRAFTING · HUMAN APPROVAL</span><h3>Queue a draft for separate review.</h3><p>The owner sends a follow-up draft to Personal AI Team; a person inspects the saved evidence card and approves separately before anything is sent.</p><div class="intel-chip ok"><a href="/dashboard?service=delivery&scenario=invoice#guided-demo" style="text-decoration:underline">Try in Sample-data demo ↗</a></div></li></ol></section>`;

const hubFiveStepJourney = () => `<section class="wrap section editorial-centrepiece" id="from-search-to-billing" aria-labelledby="from-search-billing-heading"><div class="centrepiece-header"><div>${eyebrow('CONNECTED JOURNEY · TESTED LOCALLY · FILE & APPROVAL HANDOFFS SHOWN EXPLICITLY')}<h2 id="from-search-billing-heading">From first search to delivery and billing</h2><p>Follow the five steps showing which product performs each step, what action your team takes, and where manual reviews or reviewed JSON/CSV transfers sit between separate applications.</p></div><span class="editorial-specimen-badge">Worked Suite Route</span></div><ol class="intel-pipeline-grid grid-5col"><li><span class="intel-step-num">01 · SALES &amp; INTELLIGENCE</span><h3>Search &amp; review evidence</h3><p>Search by industry and area, check Google Maps, website registration and Companies House officers separately from account contacts, and confirm before saving a prospect.</p><div class="intel-chip"><a href="/sales-intelligence#lead-discovery">Find businesses ↗</a></div></li><li><span class="intel-step-num">02 · POWER CRM / BUSINESS CRM</span><h3>Prepare with context</h3><p>Open the scoped pre-meeting brief showing known contacts, prior meeting outcomes, open tasks and active vacancies ahead of your call.</p><div class="intel-chip"><a href="/crm#meeting-prep">Meeting brief ↗</a></div></li><li><span class="intel-step-num">03 · POWER CRM / BUSINESS CRM</span><h3>Recap &amp; confirm actions</h3><p>Import a TXT, VTT or SRT transcript, edit the recap and dated commitments, save CRM tasks and download a reviewed follow-up or won-deal proposal JSON.</p><div class="intel-chip"><a href="/crm#meeting-prep">Meeting recap ↗</a></div></li><li><span class="intel-step-num">04 · AUTOMATION → DELIVERY</span><h3>Hand a win into delivery</h3><p>Upload the won-deal JSON into Automation Studio for exact scope sign-off and attempt visibility, confirming one onboarding record in Business Delivery.</p><div class="intel-chip"><a href="/automation">Studio handoff ↗</a></div></li><li><span class="intel-step-num">05 · BUSINESS DELIVERY → CRM</span><h3>Milestones to billing draft</h3><p>Record client milestone approvals, lock an internal billing draft and export a finance CSV or upload a reviewed JSON file to the matching Power CRM case.</p><div class="intel-chip ok"><a href="/business-delivery#billing-drafts">Billing draft ↗</a></div></li></ol></section>`;

const homeRegionalGrowthOverview = () => `<section class="service-overview-band" id="regional-growth-sequence" aria-labelledby="regional-growth-heading"><div class="wrap"><div class="overview-split overview-split-light"><div>${eyebrow('REGIONAL GROWTH PARTNERSHIP · HOW WORK CONNECTS')}<h2 id="regional-growth-heading">Map the opportunity.<br><em>Build, coach and deliver.</em></h2><p class="overview-light-copy">Most growing UK businesses do not suffer from a shortage of isolated software. They need one joined-up plan across headhunting, practical commercial coaching and the operational systems that stop leads, quotes and handovers dropping between people.</p><div class="actions">${button('See how a partnership works', '/partnerships')}${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership', true)}</div></div><aside class="crm-workspace-card" aria-label="Illustrative regional division example"><span class="platform-status-pill">Illustrative regional example</span><h3 style="font-size:20px;margin:0 0 10px">Growing a regional division</h3><p style="font-size:14.5px;color:var(--ink);margin:0 0 14px">“A UK operator wants to grow a regional division. Enquiries are coming in, but follow-up varies by branch. The owner needs a regional leader and a clearer picture of where the division can win profitable work.”</p><p style="font-size:13px;color:var(--muted);margin:0">Illustrative scenario showing how research, search, coaching and platform workflows work together. <a href="/partnerships" style="color:#7a6015;text-decoration:underline;font-weight:600">Inspect the 5-step partnership plan ↗</a></p></aside></div><ol class="intel-pipeline-grid grid-5col" style="margin-top:32px"><li><span class="intel-step-num">STEP 01</span><h3>Map the opportunity</h3><p>Define territory, target accounts and competitors using verifiable UK sources.</p><div class="intel-chip"><a href="/partnerships#five-steps">Partnership Step 1 ↗</a></div></li><li><span class="intel-step-num">STEP 02</span><h3>Build the team</h3><p>Agree the commercial role brief and run confidential search where commissioned.</p><div class="intel-chip"><a href="/talent">Headhunting ↗</a></div></li><li><span class="intel-step-num">STEP 03</span><h3>Improve how it sells</h3><p>Coach discovery, quote follow-up and margin habits on weekly team reviews.</p><div class="intel-chip"><a href="/coaching">Coaching ↗</a></div></li><li><span class="intel-step-num">STEP 04</span><h3>Put systems around the work</h3><p>Select Sales, CRM, Communications or Delivery where real bottlenecks sit.</p><div class="intel-chip"><a href="/platforms">7 Platforms ↗</a></div></li><li><span class="intel-step-num">STEP 05</span><h3>Review progress</h3><p>Track agreed regional meetings, ageing quotes, margin band and milestones.</p><div class="intel-chip ok"><a href="/partnerships#ways-to-start">Three ways to start ↗</a></div></li></ol><div class="crm-split-grid grid-3col" style="margin-top:26px"><article class="crm-workspace-card"><span class="platform-status-pill">Single Service · Hire</span><h3 style="font-size:19px">Recruitment &amp; Headhunting</h3><p>Commission a single retained search or regional hiring brief with role scorecard and onboarding priorities.</p><a class="text-link" href="/talent">Explore headhunting ↗</a></article><article class="crm-workspace-card"><span class="platform-status-pill">Single Service · Habits</span><h3 style="font-size:19px">Commercial Coaching</h3><p>Start with a focused team performance sprint on quote follow-up, discovery or management cadence.</p><a class="text-link" href="/coaching">Explore coaching ↗</a></article><article class="crm-workspace-card"><span class="platform-status-pill">Single Service · Software</span><h3 style="font-size:19px">AI Business Services</h3><p>Explore any of the seven separate platforms with clear Live, Tested locally and Sample-data status labels.</p><a class="text-link" href="/platforms">Compare all 7 platforms ↗</a></article></div></div></section>`;

const homeBriefServices = () => `<section class="service-overview-soft" id="what-you-can-do" aria-labelledby="what-you-can-do-heading"><div class="wrap"><div class="overview-split overview-split-light"><div>${eyebrow('OUR SERVICES · 03 · SEVEN SEPARATE PLATFORMS')}<h2 id="what-you-can-do-heading">Seven practical platforms.<br><em>Human-controlled execution.</em></h2><p class="overview-light-copy">Pick one workflow to fix a live bottleneck today — or connect them inside a regional growth plan. Every capability is labelled clearly as Live in Power CRM, Tested locally · walkthrough available, Requires provider setup, Sample-data demo or Planned.</p><div class="actions">${button('Explore AI Business Services', '/platforms')}${button('Sample-data demo', '/dashboard', true)}</div></div><figure class="overview-media-light" style="margin:0"><img src="assets/commercial-systems-meeting.webp" alt="Two commercial directors shaking hands across a boardroom table with regional growth plans and laptop" width="1024" height="536" loading="lazy"><figcaption>Practical systems scoped around commercial decisions — keeping evidence, approvals and customer relationships with people.</figcaption></figure></div><div class="capability-matrix-grid" id="seven-services" style="margin-top:36px">${aiGroups.map(g => `<a class="capability-matrix-item" id="home-service-${g.id}" href="/${g.id === 'sales' ? 'sales-intelligence' : g.id === 'delivery' ? 'business-delivery' : g.id === 'marketing' ? 'marketing-social-media' : g.id}"><span class="service-brand-icon small"><img src="assets/services-v2/${g.id}.svg" width="22" height="22" alt=""></span><div><h3>${g.title} <span>↗</span></h3><span class="mini-status-tag">${g.statusBadge}</span><p>${g.hubLine}</p></div></a>`).join('')}</div></div></section>`;

const homeHeadhuntingOverview = () => `<section class="service-overview-dark" id="headhunting-overview" aria-labelledby="headhunting-overview-heading"><div class="wrap"><div class="overview-split"><div>${eyebrow('OUR SERVICES · 01 · RECRUITMENT &amp; HEADHUNTING')}<h2 id="headhunting-overview-heading">Recruit the leaders and sellers<br><em>to grow your region.</em></h2><p class="overview-dark-copy">The strongest regional directors, branch managers and commercial sellers rarely apply to adverts. We map target businesses discreetly, assess passive talent against commercial scorecards and stay involved into onboarding.</p><ul class="overview-bullets"><li><strong>Commercial role scorecards:</strong> Search starts with the regional revenue, branch turnaround or division-launch goal.</li><li><strong>Discreet direct approach:</strong> Passive mapping across your UK market under written exclusivity where agreed.</li><li><strong>Post-hire priorities:</strong> Shortlist evidence and 90-day onboarding priorities handed cleanly to hiring managers.</li></ul><div class="actions">${button('Explore Recruitment & Headhunting', '/talent')}${button('Discuss a Critical Hire', '/contact?interest=Critical%20hire', true)}</div></div><figure class="overview-media-card"><img src="assets/headhunting-selection.webp" alt="Magnifying glass focusing on the standout executive figure within a row of candidates" width="1024" height="536" loading="lazy"><figcaption>Evidence-led passive search — identifying proven leaders before they hit the open market.</figcaption></figure></div><div class="candidate-dark-strip"><div><strong>Approached by us or considering a confidential career move?</strong><p>Speak with our search team privately — we never share candidate details or contact an employer without express permission.</p></div><a class="button secondary" href="/contact?path=candidate#candidate-path">Confidential Candidate Register ${arrow}</a></div></div></section>`;

const homeCoachingOverview = () => `<section class="service-overview-band" id="coaching-overview" aria-labelledby="coaching-overview-heading"><div class="wrap"><div class="overview-split overview-split-light"><div>${eyebrow('OUR SERVICES · 02 · COACHING &amp; DEVELOPMENT')}<h2 id="coaching-overview-heading">Turn strong hires into<br><em>high-performing teams.</em></h2><p class="overview-light-copy">Appointing strong people is only half the work. Our 1-to-1 and team coaching embeds discovery questioning, timely quote follow-up, margin discipline and structured weekly reviews across branches and regional teams.</p><div class="actions">${button('Explore Coaching Programmes', '/coaching')}${button('Discuss Coaching Needs', '/contact?interest=Coaching', true)}</div></div><figure class="overview-media-light" style="margin:0"><img src="assets/team-growth-crane.webp" alt="Hand guiding a yellow model crane lifting team blocks onto a growing column representing capability building" width="1024" height="536" loading="lazy"><figcaption>Step-by-step capability building — pairing commercial coaching with practical weekly review habits.</figcaption></figure></div><div class="outcome-grid" style="margin-top:36px"><article><span>01 · LEADERSHIP HABITS</span><h3>Directors &amp; Branch Leaders</h3><p>Establish weekly 1-to-1 review cadences, constructive feedback and local branch accountability.</p></article><article><span>02 · QUOTE &amp; MARGIN DISCIPLINE</span><h3>Commercial &amp; Sales Teams</h3><p>Replace passive price discounting with commercial discovery, dated quote follow-ups and reviewed call outcomes.</p></article><article><span>03 · REINFORCED IN SOFTWARE</span><h3>Habits Connected to Systems</h3><p>Pair coached behaviours directly with CRM meeting recaps, Sales Action Queues and Business Delivery milestones.</p></article></div></div></section>`;

const homeStrategicDifference = () => `<section class="difference-white-section" id="strategic-difference" aria-labelledby="diff-heading"><div class="wrap"><div class="overview-split overview-split-light" style="margin-bottom:40px"><div>${eyebrow('WHY PARTNER WITH US? · POWER-UP TALENT')}<h2 id="diff-heading">THE STRATEGIC <em>DIFFERENCE.</em></h2><p class="overview-light-copy">Every search, coaching sprint and platform deployment connects back to measurable commercial outcomes — backed by written competitor exclusivity where agreed and direct partner ownership.</p><div class="actions">${button('Request Sector Exclusivity Review', '/check')}${button('See Why Partner With Us on About', '/about#why-partner', true)}</div></div><figure class="overview-media-light" style="margin:0"><img src="assets/strategic-difference-handshake.webp" alt="Two UK business leaders shaking hands inside a light modern commercial office" width="1024" height="536" loading="lazy"><figcaption>Direct partner ownership from regional mapping through search, coaching and operational handover.</figcaption></figure></div><div class="crm-split-grid" id="why-partner">${[
  ['01 / COMMERCIAL OBJECTIVE FIRST', 'The search starts with the commercial objective', 'A growth goal (such as lifting regional meetings or stabilising a branch) is translated into a role scorecard and shortlist evidence criteria before candidate outreach begins.'],
  ['02 / CONTINUITY BEYOND START DATE', 'Support can continue after the hire', 'Hires receive agreed 90-day onboarding priorities alongside coached manager behaviours — protecting ramp-up across teams and branches.'],
  ['03 / HABITS BUILT INTO WORKFLOWS', 'The systems reinforce the habits being coached', 'Weekly coaching habits map directly to product actions: pre-meeting briefs and reviewed recaps in CRM, 14-day quote follow-ups in Sales Intelligence and approved milestones in Delivery.'],
  ['04 / START WITH ONE PRIORITY', 'A client can start with one focused assignment', 'Begin with a single Critical Hire, a Team Performance Sprint or one platform walkthrough — delivering tangible outputs before expanding scope.'],
  ['05 / ACCOUNTABILITY & WRITTEN EXCLUSIVITY', 'Named partner ownership — plus written exclusivity', 'A named partner owns the brief, sets review dates and shares verified progress; approved client references are provided strictly with permission. ' + EXCLUSIVITY_STATEMENT]
].map(([kicker, title, desc], idx) => `<article class="diff-card"${idx === 4 ? ' style="grid-column:1/-1"' : ''}>${iconBadge(['target', 'users', 'cpu', 'compass', 'shield'][idx], 'ink')}<div><span class="card-num">${kicker}</span><h3>${title}</h3><p>${desc}</p></div></article>`).join('')}</div></div></section>`;

export const unstoppableSection = (variant = 'home') => `<section class="unstoppable-section" id="one-company-per-sector" aria-labelledby="unstoppable-heading"><div class="wrap"><div class="unstoppable-shell"><div class="unstoppable-header"><div>${eyebrow('WRITTEN EXCLUSIVITY · AGREED IN SCOPE')}<h2 id="unstoppable-heading">Clear boundaries.<br><em>Focused regional growth.</em></h2></div><div><p class="unstoppable-lead">${EXCLUSIVITY_STATEMENT}</p><p class="unstoppable-sub">${variant === 'about' ? 'Before any exclusivity takes effect, we conduct a manual director review of active commitments and confirm the sector, geographic territory, named competitors, service scope and duration in writing.' : 'Instead of treating growth as isolated transactions, we align search, coaching and software around your branch, division or regional plan — with exclusivity confirmed in writing where agreed.'}</p></div></div><div class="unstoppable-formula" role="list" aria-label="Three connected pillars of support"><article class="unstoppable-pillar" role="listitem"><div class="unstoppable-pillar-top">${iconBadge('target', 'gold')}<span class="unstoppable-step">01 · CRITICAL HIRES</span></div><h3>Role briefs &amp; shortlists</h3><p>Define commercial objectives up front, map passive talent across the territory and present evidence-backed shortlists with onboarding priorities.</p></article><article class="unstoppable-pillar" role="listitem"><div class="unstoppable-pillar-top">${iconBadge('users', 'gold')}<span class="unstoppable-step">02 · COMMERCIAL COACHING</span></div><h3>Discovery, quotes &amp; margin</h3><p>Coach regional managers and sellers on real authorised accounts with named weekly actions and trackable commercial measures.</p></article><article class="unstoppable-pillar" role="listitem"><div class="unstoppable-pillar-top">${iconBadge('cpu', 'gold')}<span class="unstoppable-step">03 · SEVEN PLATFORMS</span></div><h3>Prepared calls to billing drafts</h3><p>Support the team across prospect research, meeting preparation, enquiry ownership, approved delivery handovers and internal billing drafts.</p></article></div><div class="unstoppable-outcome-bar"><div class="unstoppable-outcome-copy">${iconBadge('shield', 'gold')}<div><span>WRITTEN EXCLUSIVITY POLICY</span><strong>${EXCLUSIVITY_STATEMENT} Manual sector &amp; territory reviews respond within one working day.</strong></div></div><div class="actions">${button('Request Territory Review', '/check')}${button('Discuss Your Growth Plans', '/contact?interest=Regional%20growth%20partnership', true)}</div></div></div></div></section>`;

const homeFinalAction = () => `<section class="wrap cta cta-signature" aria-labelledby="home-cta-heading"><span class="cta-power" aria-hidden="true">${ico('power')}</span><div>${eyebrow('NEXT STEP')}<h2 id="home-cta-heading">Ready to grow your region,<br>branch or commercial team?</h2><p>Start with one hire, a coaching sprint or a joined-up regional growth partnership — we will direct your enquiry to the right partner.</p></div><div class="actions">${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('See how a partnership works', '/partnerships', true)}</div></section>`;

export const partnershipHome = `<section class="hero offer-hero hero-handshake"><img src="assets/handshake-hero.jpg" alt="Power-Up Talent commercial leadership partnership handshake" class="hero-photo-bg" width="900" height="885" fetchpriority="high"><div class="video-overlay handshake-overlay"></div><div class="wrap hero-grid hero-grid-single"><div>${eyebrow('UK GROWTH PARTNERSHIPS · HEADHUNTING, COACHING &amp; BUSINESS SYSTEMS')}<h1 style="color:#ffffff!important">Build the team to win more of the right work in your region.</h1><p class="hero-copy">We help ambitious UK businesses map their market, recruit the people to grow it, and put the coaching and systems in place to win and deliver work consistently. Start with one priority, or agree a joined-up plan for a branch, division or territory.</p><div class="strategic-hero-box" role="note"><div class="strategic-hero-icon" aria-hidden="true">${ico('shield')}</div><div><span class="strategic-hero-label">WRITTEN EXCLUSIVITY SCOPE</span><p>${EXCLUSIVITY_STATEMENT}</p></div></div><div class="actions">${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('See how a partnership works', '/partnerships', true)}</div><p class="hero-candidate-link"><a href="/contact?path=candidate#candidate-path">Considering a confidential career move? Open the Candidate Register ↗</a></p></div></div></section>${homeRegionalGrowthOverview()}${homeHeadhuntingOverview()}${homeCoachingOverview()}${homeBriefServices()}${homeStrategicDifference()}${unstoppableSection('home')}${homeFinalAction()}`;

export const aiServicesPage = `<section class="page-hero"><video autoplay loop muted playsinline preload="metadata" class="hero-video-bg" aria-hidden="true"><source src="assets/videos/ai-hero.mp4" type="video/mp4"></video><div class="video-overlay"></div><div class="wrap">${eyebrow('POWER-UP TALENT | AI BUSINESS SERVICES HUB')}<h1>Seven practical services for finding work,<br><em>winning deals and delivering it.</em></h1><p>Compare <strong>Live in Power CRM</strong> capabilities, <strong>Tested locally · walkthrough available</strong> workflows, <strong>Sample-data demos</strong> and <strong>Requires provider setup</strong> integrations across CRM, Communications, Sales &amp; Intelligence, Business Delivery, Automation, AI Team and Marketing &amp; Social Media.</p><div class="actions">${button('Request a walkthrough', enquiry('AI services walkthrough'))}${button('Try Sample-data demo', '/dashboard', true)}${button('Sign in to Power CRM', POWER_CRM_URL, true)}</div></div></section>${hubFiveStepJourney()}<section class="ai-overview" aria-labelledby="ai-overview-heading"><div class="wrap"><div class="ai-centred"><h2 id="ai-overview-heading">Explore the seven services</h2></div></div></section>${evidenceToActionWalkthrough()}<section class="wrap section split"><div>${eyebrow('AVAILABILITY LABELS &amp; GOVERNANCE')}<h2>Clear status on every<br>feature and handoff.</h2></div><div><p class="large-copy">Every service page distinguishes honestly between <strong>Live in Power CRM</strong>, <strong>Tested locally · walkthrough available</strong>, <strong>Requires provider setup</strong>, <strong>Sample-data demo</strong> and <strong>Planned</strong>.</p><p>Try the five interactive sample-data workflows (including our new regional growth walkthrough from prospect discovery to billing draft, plus the separate Power CRM overdue-invoice example) before booking a live walkthrough.</p><div class="actions">${button('Request a walkthrough', enquiry('AI services walkthrough'))}${button('Open sample-data demo', '/dashboard', true)}</div></div></section>`;

const connectedLink = id => `<section class="wrap note-band offer-link-band"><div>${eyebrow('CONNECTED REGIONAL GROWTH SUPPORT')}<h2>${id === 'coaching' ? 'Reinforce coached habits inside everyday systems.' : id === 'partnerships' ? 'Explore the seven software services behind each stage.' : 'Connect a new hire with regional growth partnerships and coaching.'}</h2><p>${id === 'coaching' ? 'Pair meeting preparation and dated follow-ups with CRM, overdue quotes with Sales &amp; Intelligence and inbound callbacks with Communications.' : id === 'partnerships' ? 'Compare the seven platforms (Sales &amp; Intelligence, CRM, Communications, Business Delivery, Automation, AI Team and Marketing &amp; Social Media) with honest status labels.' : 'Planning a multi-hire expansion or launching a regional division? See how search, coaching and connected platforms fit together in Partnerships.'}</p></div><div class="actions">${button(id === 'talent' ? 'See Growth Partnerships' : id === 'partnerships' ? 'Explore AI Business Services' : 'Explore Growth Partnerships', id === 'talent' || id === 'coaching' ? '/partnerships' : '/platforms', true)}</div></section>`;

export function refreshPage(id, html) {
  if (id === 'contact') return html
    .replace('An exclusive headhunting mandate.<br>A stronger commercial team. Seven connected platforms.', 'A regional growth plan.<br>A critical hire. Practical commercial systems.')
    .replace('autocomplete="organisation"', 'autocomplete="organization"');
  if (['talent', 'coaching', 'partnerships'].includes(id)) {
    const marker = '<section class="cta wrap';
    const index = html.lastIndexOf(marker);
    if (index >= 0) html = html.slice(0, index) + connectedLink(id) + html.slice(index);
  }
  return html;
}

export function refreshShared(html) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Power-Up Talent UK',
    alternateName: 'Power-Up Talent',
    url: 'https://power-up-talent.web.app',
    logo: 'https://power-up-talent.web.app/assets/logo-brand.png',
    description: 'UK regional growth partnerships, specialist headhunting, commercial coaching and seven practical AI & business platforms. ' + EXCLUSIVITY_STATEMENT,
    email: 'info@power-uptalent.co.uk',
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'client & candidate enquiries',
      email: 'info@power-uptalent.co.uk',
      areaServed: 'GB',
      availableLanguage: ['English']
    },
    knowsAbout: ['Regional Growth Partnerships', 'Executive Headhunting', 'Commercial Coaching', 'AI Business Systems', 'Written Territory Exclusivity']
  };
  return html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .replace('styles.css?v=7.0', 'styles.css?v=9.0')
    .replace('<script src="app.js"', '<link rel="stylesheet" href="ai-services.css?v=9.0"><link rel="stylesheet" href="assets/css/concierge-chat.css?v=1"><script src="app.js"')
    .replace('href="/check">Claim territory', 'href="/contact">Contact')
    .replace('href="check.html">Claim territory', 'href="/contact">Contact')
    .replace('</head>', '<link rel="stylesheet" href="signature.css?v=8"></head>')
    .replace('</body>', '<script src="assets/js/concierge-chat.js?v=1" defer></script></body>')
    .replace('Specialist talent, performance coaching and AI intelligence', 'Growth partnerships, headhunting, coaching &amp; 7 business platforms')
    .replace('Strict single-client territory exclusivity across the UK.', EXCLUSIVITY_STATEMENT)
    .replace('for UK technical distribution, engineering, construction &amp; industry.', 'for ambitious organisations across all UK regions and sectors.')
    .replace('Human judgement. Better intelligence.', 'Growth Partnerships · Headhunting · Business Systems.');
}
