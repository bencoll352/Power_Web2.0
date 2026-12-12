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
    hubLine: 'Give salespeople more time to sell. Let prospects book a time and give your team the right account history before the call.',
    hubProblem: 'Overdue cases, pre-meeting notes, candidate shortlists, coaching actions and placement onboarding sit in separate places — risking missed actions, data leaks or mixed private contacts.',
    hubWorkflow: 'Live in Power CRM: owner Service Desk briefing, mobile recruitment pipeline, Commercial Specialists (Discovery Coach, Deal Review, Pipeline Analyst with optional server-validated Gemini), Commercial Coaching Practice, Headhunting mandates with confidentiality-redacted Shortlist PDFs & 30/60/90-day onboarding plans, Monday Morning Leadership Pack, and multi-device Firestore sync — plus standalone Business CRM and strictly separate Personal CRM.',
    hubGain: 'Owners jump straight from flagged cases to source records, recruiters protect candidate confidentiality while exporting branded shortlists and onboarding plans, and leadership reviews one unified weekly pack.',
    whereItFits: 'In a regional growth partnership, CRM anchors Step 3 (improving how the team sells) and Step 4 (putting systems around account reviews, meeting follow-through and live hiring pipelines).',
    beforeWorkflowResult: {
      before: 'Overdue cases, pre-meeting context, call notes and candidate shortlist feedback sit across scattered spreadsheets and inboxes.',
      workflow: 'Managers inspect known contacts and prior outcomes before a meeting, review imported transcripts and save confirmed tasks afterwards, track client shortlist decisions, and keep Business and Personal workspaces separate.',
      result: 'Every client meeting and recruitment shortlist leads to owned tasks, clear decisions and auditable next steps.'
    },
    outcomeLine: 'Prepare for meetings, capture decisions and keep recruitment moving — keeping Power CRM, standalone Business CRM and private Personal CRM clearly distinct.',
    short: 'Tools and time back to sell and close.',
    plainBenefit: 'Give salespeople more time to sell. Let prospects book a time and give your team the right account history before the call.',
    cardCopy: 'Gives salespeople and recruiters the pre-call context, clean pipelines and shortlist tools that cut daily admin — handing back hours to sell and close.',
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
    exampleToShow: 'Before a client call, a salesperson or recruiter opens one pre-meeting brief with known contacts, open tasks and prior outcomes; afterwards, they import the transcript (.txt/.vtt/.srt), confirm owner-assigned follow-ups in one click, and keep private personal contacts strictly separate in Personal CRM.',
    roles: 'Managing directors, regional leads, recruiters, account managers and professionals wanting clear ownership without mixing team and private records.',
    practicalExample: 'Before a client call, Power CRM (or standalone Business CRM) assembles known contacts, open tasks, active vacancies and prior meeting outcomes in one brief. Afterwards, staff import the TXT, VTT or SRT transcript, confirm owner-assigned follow-ups in one click and download a reviewed follow-up or confidential redacted Shortlist PDF — while Personal CRM keeps private contacts strictly separate.',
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
          'Tested locally · walkthrough available: reply suppression — recording an opt-out marks a prospect Do not contact, blocking subsequent outreach drafts and sending.',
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
    bestFor: 'Operations leads, client service managers and commercial coordinators',
    hubLine: 'Give customers a clear next step. They can ask by voice or chat, and your team can pick up the conversation without starting again.',
    hubProblem: 'Enquiry follow-up varies across teams, waiting or reopened threads sit behind saved drafts, and staff lack approved source citations.',
    hubWorkflow: 'Browser voice or website chat → grounded answer from approved knowledge with source citations → human takeover or confirmed callback in the Shared Inbox → reviewed CRM handoff where configured.',
    hubGain: 'Consistent team-by-team enquiry ownership so no incoming quote request or reopened conversation disappears without a dated follow-up.',
    whereItFits: 'In a regional growth partnership, Communications stops enquiries leaking across teams by giving every inbound thread a named owner, a cited draft and a timed callback.',
    beforeWorkflowResult: {
      before: 'Inbound enquiries are answered inconsistently across locations, and saved drafts look like completed replies while clients stay waiting.',
      workflow: 'Enquiries enter the shared inbox; Needs human reply highlights waiting, reopened or unowned threads; staff inspect source-cited drafts from approved knowledge, take over or set a dated callback, and pass reviewed handoffs onward.',
      result: 'Every enquiry shows a named owner, verified source policy and a timed next step — keeping external phone/SIP channels separately priced and gated until approved.'
    },
    outcomeLine: 'Give customers a clear next step. They can ask by voice or chat, and your team can pick up the conversation without starting again.',
    short: 'Every enquiry owned, with no chasing.',
    plainBenefit: 'Give customers a clear next step. They can ask by voice or chat, and your team can pick up the conversation without starting again.',
    cardCopy: 'Give customers a clear next step. They can ask by voice or chat, and your team can pick up the conversation without starting again.',
    actionSummary: 'Filter waiting, reopened or unowned threads under Needs human reply, review source citations and take over directly.',
    description: 'Shared inbox surfacing Needs human reply threads first, drafting responses strictly from approved knowledge with source citations, escalating weak evidence to staff and supporting reviewed CRM handoffs.',
    benefit: 'Standardise enquiry handling across teams so unassigned or reopened threads always receive a named owner and timed callback.',
    statusBadge: 'Tested locally · walkthrough available · Requires provider setup',
    whatYouCanTry: 'Tested locally · walkthrough available: incoming enquiry triage, Needs human reply filter (waiting, reopened and unowned threads plus saved drafts awaiting a reply), source-cited reply drafts grounded in approved knowledge, weak-evidence escalation, human takeover and downloadable/reviewed handoff steps. Requires provider setup: direct CRM handoff activation, external voice/telephony, WhatsApp Cloud API, Gmail/Outlook sync and calendar booking.',
    ctaLabel: 'Request a Communications walkthrough',
    problemsSolved: [
      'Enquiry response quality varies between teams, leaving urgent commercial quote requests unowned.',
      'Saved drafts make waiting or reopened conversations look finished when no reply has been sent.',
      'Staff spend time hunting for approved SLA, warranty or opening-hours wording before answering.'
    ],
    whatWeOffer: [
      'AI Support Desk Agent (Tested locally · walkthrough available) — Give your team the case history, relevant guidance and a draft reply in one place, so customers spend less time repeating themselves.',
      'AI Voice Receptionist (Tested locally · walkthrough available) — Let website visitors ask a question aloud and request a callback when they need a person.',
      'AI Website Chat Agent (Tested locally · walkthrough available) — Answer routine questions from information you approve and pass the conversation to your team when needed.',
      'Combined Customer Service (Tested locally · walkthrough available) — Let customers talk or type, then give your team the context to pick up where they left off.'
    ],
    exampleToShow: 'A regional client sends a delivery-schedule question; Communications places it in Needs human reply, drafts a cited response from approved policy, flags weak delivery-slot evidence for escalation, and a supervisor claims the thread with a 14:00 callback.',
    roles: 'Operations directors, client service desks, sales coordinators and commercial managers handling inbound enquiries.',
    practicalExample: 'Enquiry ENQ-402 arrives in Needs human reply without an owner. The draft cites approved service-level notes and flags unconfirmed Monday slot availability so staff never guess; Alex Morgan takes over the thread, confirms the slot manually and schedules a 14:00 callback, while downloadable CRM follow-up notes remain ready for human review.',
    relatedIds: ['crm', 'sales', 'automation', 'ai-team'],
    outcomes: [
      ['AI Support Desk Agent (staff review mode)', 'Summarises case history, facts and approved guidance into an editable customer-safe draft with SLA breach warnings and explicit staff review before sending.'],
      ['AI Voice Receptionist (browser microphone)', 'Speaks short, sourced answers using local UK neural speech (Kokoro + faster-whisper), handles barge-in interruptions and logs confirmed callbacks without external API fees.'],
      ['AI Website Chat Agent & seamless handoff', 'Provides cited answers, switches smoothly from voice to chat without losing context, and pauses AI immediately when a person takes over.']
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
    hubLine: 'Takes the guesswork out of prospecting so business development teams focus their calling hours on verified UK businesses instead of outdated directories.',
    hubProblem: 'Commercial teams waste hours searching directories without knowing who operates a local site, who owns the company, or which signals warrant a follow-up.',
    hubWorkflow: 'Find and research businesses by Industry and Area (Google Maps + Website check + Companies House), review company officers separately from recorded account contacts, then turn Opportunity Radar signals, UK tenders and 14-day stale alerts into Action Queue follow-ups and won-deal proposals.',
    hubGain: 'Evidence-backed regional target lists that distinguish a local trading address from its registered office before anyone calls.',
    whereItFits: 'In a regional growth partnership, Sales & Intelligence powers Step 1 (mapping the regional opportunity by industry and area) and feeds qualified accounts directly into your team’s Action Queue.',
    beforeWorkflowResult: {
      before: 'Salespeople prospect blind across unverified directories, confuse parent legal offices with local trading sites, and let quotes go cold for weeks.',
      workflow: 'Enter Industry and Area in Find and research businesses to view Google Maps trading locations, website registration checks and Companies House officers/PSCs alongside separately labelled account contacts, before saving a reviewed prospect.',
      result: 'Regional directors build clean target maps backed by verifiable UK source links, active quote reminders and won-deal handover proposals.'
    },
    outcomeLine: 'Find businesses by industry and area. Use dated prospect evidence to prepare and review outreach. When a reply comes in, record the decision and give the follow-up an owner and a date.',
    short: 'Focus calling hours on verified UK prospects.',
    plainBenefit: 'Takes the guesswork out of prospecting so business development teams focus their calling hours on verified UK businesses — confirming local trading sites, Companies House records, Planning/Tender signals and dated follow-ups in one place.',
    cardCopy: 'Takes the guesswork out of prospecting so business development teams focus their calling hours on verified UK businesses instead of outdated directories.',
    actionSummary: 'Run Find and research businesses by Industry and Area, prepare outreach from dated prospect evidence, or record a reply decision with owner and date.',
    description: 'Find businesses by industry and area. Use dated prospect evidence to prepare and review outreach. When a reply comes in, record the decision and give the follow-up an owner and a date — with optional Gmail lookup kept as an on-demand, read-only pilot under Requires provider setup.',
    benefit: 'Distinguish verified local trading addresses from registered parent offices, prepare evidence-led outreach and turn replies into owned, dated follow-ups.',
    statusBadge: 'Tested locally · walkthrough available · Requires provider setup',
    whatYouCanTry: 'Tested locally · walkthrough available: Find and research businesses by Industry & Area (Google Maps trading locations, website evidence and Companies House officers/PSCs), dated-evidence prospect outreach review, reply decisions (giving follow-ups an owner and date or marking opt-outs Do not contact), Account relationships mapping, Opportunity Radar follow-ups, UK Planning Data & Find a Tender lookup, 14-day stale flags and Delivery proposal builder. Requires provider setup: Gmail lookup (an on-demand, read-only pilot for a configured owner and mailbox where the owner selects and reviews the message before creating a CRM task), live Google Maps/Companies House API activation and first live Opportunity Radar feed.',
    ctaLabel: 'Request a Sales & Intelligence walkthrough',
    leadDiscovery: {
      badge: 'Tested locally · walkthrough available · Live provider keys Require provider setup',
      heading: 'Find and research businesses',
      intro: 'Search by Industry and Area first, inspect local trading locations alongside UK statutory company records, and require an explicit review step before adding anyone to your prospect list.',
      searchExample: {
        industry: 'Engineering & Industrial Services',
        area: 'Littlehampton & West Sussex',
        mode: 'Market discovery and UK registry (Google Maps + Website check + Companies House)'
      },
      tradingVsRegisteredNote: 'Why trading address and registered office are kept separate: a regional operation often trades on an industrial estate under a local name while its legal entity’s registered office sits at an accountant’s address or distant head office. Find and research businesses displays both clearly so reviewers confirm who actually operates the local site.',
      sampleResult: {
        company: 'Northfield Technical Services — Littlehampton Site (Synthetic Sample)',
        tradingLocation: 'Unit 4, Lineside Industrial Estate, Littlehampton, BN17 7EH (Google Maps · 01903 000 000 · northfield.example)',
        websiteStates: [
          ['Matched', 'Official website footer lists Company No. 08412901; confirmed active against Companies House profile (Northfield Technical Services Ltd, Registered office: 12 Bishopsgate Lane, London, EC2N 4AA).'],
          ['Unconfirmed / Ambiguous', 'Example subsidiary site lists two group numbers or is linked via a group legal page — flagged “Confirm site operator” until checked by a user.'],
          ['Unavailable / Missing', 'Google Maps returned no website, or website blocked checks — flagged honestly without guessing a legal match.']
        ],
        officersAndPsc: [
          'Martin Bell — Director (Companies House active officer)',
          'Claire Bell — Person with Significant Control (Companies House PSC · 75%+ shares)'
        ],
        accountContacts: [
          'Jordan Smith — Hiring Manager / Regional Operations Lead (Recorded account relationship · jordan@northfield.example)',
          'Taylor Reed — Finance & Procurement Approver (Recorded account contact · CRM account)'
        ],
        reviewStep: 'Prospects remain out of your CRM/pipeline until a team member confirms the evidence (optionally checking the website registration wording against Companies House) and clicks Save to Prospects.'
      }
    },
    problemsSolved: [
      'Reps pull lists without verifying whether a local trading site belongs to an active independent company or a national group.',
      'Statutory company directors are confused with day-to-day hiring managers and operational budget owners.',
      'Open opportunities go quiet for 14+ days without Action Queue escalation or structured won-deal Delivery proposals.'
    ],
    whatWeOffer: [
      'Find and research businesses (Tested locally · walkthrough available): Industry + Area search combining Google Maps trading locations, website verification (matched/unconfirmed/unavailable states) and Companies House officers & PSCs, verified locally across standalone Sales Growth and Power CRM.',
      'Separately labelled Account Relationships (synthetic account map example): record hiring managers, budget owners and role evidence distinct from statutory officers.',
      'Opportunity Radar hiring signals, UK Planning Data & Find a Tender lookup, 14-day stale-opportunity alerts, quote follow-up and won-deal Delivery proposals.'
    ],
    exampleToShow: 'Searching "Engineering & Industrial Services" in "Littlehampton" surfaces a local Google Maps trading address, matches its website registration number to its London registered office, lists Companies House officers alongside separately recorded hiring managers, and waits for user confirmation before saving as a prospect.',
    roles: 'Managing directors, regional sales leaders, commercial directors and business development teams.',
    practicalExample: 'A regional sales director enters Industry and Area in Find and research businesses, reviews why a local site matches an active UK company with a separate registered office, records the regional hiring manager separately from statutory directors, saves the reviewed prospect, and assigns a dated Action Queue follow-up.',
    relatedIds: ['crm', 'delivery'],
    outcomes: [
      ['Find and research businesses (Tested locally)', 'Search by Industry and Area across Google Maps trading locations, official websites and Companies House records — separating local trading addresses from registered offices before saving prospects.'],
      ['Opportunity Radar, Tenders & Planning Data', 'Spot local England Planning Data approvals and Find a Tender procurement notices (up to 300 notices), and accept dated Opportunity Radar hiring signals into existing prospect tasks.'],
      ['Account mapping, stale alerts & Delivery proposals', 'Keep statutory officers separate from hiring/budget contacts, flag 14-day stale opportunities and overdue quotes, and build confirmed Delivery proposals for won deals.']
    ],
    featureGroups: [
      ['Find and research businesses (Tested locally · walkthrough available)', 'Primary Industry and Area search returning Google Maps trading locations, website check states (matched, unconfirmed, unavailable), Companies House company numbers/SIC codes/officers/PSCs and an explicit review-and-save gate. Tested locally in standalone Sales Intelligence (32 passing unit tests) and Power CRM.'],
      ['Dated outreach & reply decisions (Tested locally · walkthrough available)', 'Use dated prospect evidence to prepare and review outreach before queueing in Personal AI Team. When a reply comes in, record the decision and give the follow-up a named owner and due date — repeating the action reuses the existing linked task cleanly.'],
      ['Gmail reply lookup pilot (Requires provider setup)', 'An on-demand, read-only pilot for a configured owner and mailbox. Returns recent candidate messages for the saved prospect address; the owner selects and reviews the message before creating any CRM task. Remains Requires provider setup until verified in production.'],
      ['Companies House officers vs Account contacts', 'Displays active officers and PSCs from Companies House in their own evidence block while recording operational contacts (hiring managers, budget owners) and supporting notes separately under Account Relationships.'],
      ['Opportunity Radar, UK Planning & Tenders', 'Reviews dated Opportunity Radar hiring signals alongside England Planning Data (top 10 of up to 100 matching records) and Find a Tender (up to 300 notices by region) with direct official source links.'],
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
      exampleBody: 'After verifying the legal entity ("Northfield Technical Services Ltd · 08412901"), the team adds two operational contacts under Account Relationships — Jordan Smith (Hiring Manager · verified from intro call) and Taylor Reed (Finance Approver · CRM account) — kept visibly distinct from statutory directors.',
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
      'Requires provider setup: Gmail lookup (an on-demand, read-only pilot for a configured owner and mailbox where the owner selects and reviews the message before creating a CRM task), production activation of live Google Maps Places and Companies House keys in client tenants, and first live Opportunity Radar hiring feed.',
      'Planned: scheduled background web monitoring, automated contact enrichment and registry webhooks.'
    ],
    extra: 'Find and research businesses, Account Relationships, UK Planning/Tender search, Prospect Intelligence, Opportunity Radar follow-ups and Delivery proposals are Tested locally · walkthrough available (backed by 32 passing tests); production API keys, live Opportunity Radar feeds and live mailbox sending Require provider setup.',
    use: 'Search Industry and Area in Find and research businesses, verify local trading vs registered office evidence, and assign an Action Queue follow-up.'
  },
  {
    id: 'delivery',
    title: 'Business Delivery',
    displayTitle: 'Business Delivery',
    bucket: 'deliver-scale',
    bestFor: 'Operations directors, delivery leads and finance owners',
    hubLine: 'Turn won deals into client projects with clear owners, deadlines and milestones. Give clients a place to review and approve the work, give finance the evidence it needs to bill, and give managers a clear view of team capacity, staffing and onboarding.',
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
    short: 'Won deals to bill-ready approvals, without chasing.',
    plainBenefit: 'Turn won deals into client projects with clear owners, deadlines and milestones. Give clients a place to review and approve the work, give finance the evidence it needs to bill, and give managers a clear view of team capacity, staffing and onboarding.',
    cardCopy: 'Turn won deals into client projects with clear owners, deadlines and milestones. Give clients a place to review and approve the work, give finance the evidence it needs to bill, and give managers a clear view of team capacity, staffing and onboarding.',
    actionSummary: 'Review client milestone approvals, create an internal billing draft for CSV or Power CRM JSON handoff, or record overdue invoice portal evidence.',
    description: 'Combines the locally tested delivery project plan, client progress portal and milestone-to-billing draft workflow (internal billing draft + finance CSV + reviewed JSON upload to Power CRM) with the separate Live in Power CRM overdue-invoice check.',
    benefit: 'Link client-approved milestones to locked internal billing drafts without duplicating handovers or claiming unverified bank/accounting automation.',
    statusBadge: 'Live in Power CRM · Tested locally · walkthrough available',
    powerCrmLinkLabel: 'Sign in to Power CRM Service Desk',
    billingHandoff: {
      badge: 'Tested locally · walkthrough available · Verified in Business Delivery & Power CRM tests',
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
    exampleToShow: 'From one duplicate-safe onboarding record, operations share clean milestone updates with clients in a tenant-isolated Client Progress Portal (excluding private notes), capture their approval and lock a £2,500.00 internal billing draft for finance CSV or Power CRM JSON handoff.',
    roles: 'Operations directors, delivery managers, finance controllers and client onboarding leads.',
    practicalExample: 'From one duplicate-safe onboarding record created from a reviewed won-deal proposal, Tom Vance publishes a shareable milestone pack for Client Alpha in the Client Progress Portal (keeping private notes excluded), captures their Approved decision, and locks an internal billing draft for finance CSV export or reviewed Power CRM JSON handoff — while separately tracking any issued overdue invoices live in Power CRM.',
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
    hubLine: 'Replaces manual handover chasing with one clear approval queue — showing operators exact agreed scope, attempt history and safe retry rules.',
    hubProblem: 'Won deals wait between systems with unapproved edits, silent failures, or uncertainty over whether retry will duplicate an onboarding record.',
    hubWorkflow: 'Review recorded-win proposals in Automation Studio’s approval queue, inspect attempt history and failure details, verify uncertain receipts and retry only when eligible — alongside the on-demand Live in Power CRM Automation briefing.',
    hubGain: 'Zero silent drops or duplicate handovers, and immediate visibility into what failed and what needs human sign-off.',
    whereItFits: 'In a regional growth partnership, Automation sits between winning work and starting delivery — preventing messy handovers when a commercial team wins a contract.',
    beforeWorkflowResult: {
      before: 'Won-deal handoffs happen over ad-hoc emails or scripts with no visibility into exact approved scope, failed runs or safe retries.',
      workflow: 'Sales & Intelligence exports a recorded-win proposal into Automation Studio, staff approve the exact contents in the approval queue, inspect individual attempt history and retry timing if a failure occurs, and pass confirmed handovers into Business Delivery — separate from the on-demand Live in Power CRM Automation briefing.',
      result: 'Every handover has an exact-content approval record, explicit retry eligibility and one clean Business Delivery onboarding record.'
    },
    outcomeLine: 'See what’s waiting, what failed and what needs approval across Automation Studio handovers and the live Power CRM Automation briefing.',
    short: 'One clear queue for safe, audited handovers.',
    plainBenefit: 'Replaces manual handover chasing with one clear approval queue — showing operators exact agreed scope, attempt history and safe retry rules across Sales, Automation Studio and Business Delivery.',
    cardCopy: 'Replaces manual handover chasing with one clear approval queue — showing operators exact agreed scope, attempt history and safe retry rules.',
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
    exampleToShow: 'When a won-deal proposal leaves Sales & Intelligence, operators verify its exact scope in Automation Studio, check attempt history after any provider timeout, and confirm one clean onboarding receipt in Business Delivery instead of checking multiple inboxes.',
    roles: 'Operations leads, commercial coordinators and finance/delivery managers overseeing sales handovers.',
    practicalExample: 'Step 1: Sales & Intelligence exports a recorded-win delivery proposal. Step 2: Operators verify its exact scope in Automation Studio, inspect Attempt #1 history after any timeout and confirm retry eligibility rather than checking multiple inboxes. Step 3: Business Delivery receives one duplicate-safe onboarding record (`created`, `already_exists`, `rejected`, or `unconfirmed` receipt check).',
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
    hubLine: 'Gives reps, managers and recruiters back pre-call and shortlist review hours — turning scattered notes into cited briefs and exact numbers instead of guesswork.',
    hubProblem: 'Reps enter calls unprepared, stalled deals hide conflicting notes, forecasts drift when AI guesses numbers, and shortlist claims lack verifiable source quotes.',
    hubWorkflow: 'Live in Power CRM: Discovery Coach, Deal Review (click-to-inspect citations & separate follow-up approval), Pipeline Analyst (application-calculated totals), optional server-validated Gemini enhancement with automatic baseline fallback, Commercial Coaching Practice (3 UK scenarios in Live Gemini Role-Play or Scripted Practice with turn-cited rubric debriefs & private-until-shared manager review), Monday Morning Leadership Pack PDF, plus Shortlist evidence checks.',
    hubGain: 'Every factual observation links to a supplied evidence ID or practice turn, numerical forecasts stay exact, and human approval sits ahead of every CRM task or external action.',
    whereItFits: 'In a regional growth partnership, AI Team helps partners verify candidate shortlist claims against supplied text and review case-linked follow-up drafts before anything goes out.',
    beforeWorkflowResult: {
      before: 'Managers spend hours cross-checking shortlist claims, notes and drafted emails without knowing where each statement came from.',
      workflow: 'Reviewers run Shortlist evidence review against supplied source text (flagging found vs missing exact quotes for human decision), inspect approved-source cited briefs, and check Personal AI Team case-linked drafts.',
      result: 'Finding an exact quote is fast and verifiable, missing evidence stands out immediately, and people always decide what a quote supports.'
    },
    outcomeLine: 'Review evidence, briefs and draft actions before using them — anchored to exact quotes and human approval.',
    short: 'Pre-call prep and shortlist verification in minutes.',
    plainBenefit: 'Gives reps, managers and recruiters back pre-call and shortlist review hours — turning scattered notes into Discovery Coach briefs, Deal Review risk checks, exact Pipeline Analyst numbers and verified shortlist quotes.',
    cardCopy: 'Gives reps, managers and recruiters back pre-call and shortlist review hours — turning scattered notes into cited briefs and exact numbers.',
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
    exampleToShow: 'A sales lead runs Discovery Coach for pre-call questions grounded in supplied evidence IDs, checks Deal Review for stalled risks and exact Pipeline Analyst totals, while a hiring partner checks Shortlist Evidence quotes before sharing candidate packs.',
    roles: 'Hiring directors, search partners, commercial managers and operations heads reviewing briefs and shortlists.',
    practicalExample: 'Before a high-stakes buyer call, a rep runs Discovery Coach grounded in supplied evidence IDs and Deal Review to spot stalled risks alongside exact application-calculated Pipeline Analyst totals; meanwhile a hiring partner runs Shortlist Evidence (`Qualification`, `Experience`, `Project scale`) against interview notes to catch missing quotes before sharing a shortlist link.',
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
    hubLine: 'See which campaigns lead to qualified conversations. Follow an enquiry from the website into the sales pipeline.',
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
    short: 'Reuse approved copy and prove pipeline return.',
    plainBenefit: 'See which campaigns lead to qualified conversations. Follow an enquiry from the website into the sales pipeline.',
    cardCopy: 'Connects one researched campaign idea across channels and ties it directly to real pipeline wins — ending duplicate rewriting and vanity-metric guesswork.',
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
    exampleToShow: 'A commercial marketer logs one cited trend observation under ID CMP-REG-01, approves the campaign test once, reuses approved wording across a LinkedIn post, email and article brief, and compares imported meetings, wins and cost per win with missing spend marked unknown.',
    roles: 'Managing directors, marketing managers and regional commercial directors tracking real pipeline return.',
    practicalExample: 'Inside the browser-local Marketing loop, a marketer logs a cited observation under ID CMP-REG-01, approves the campaign test once and reuses approved wording across a LinkedIn post, email and article brief — then imports Sales outcomes JSON and finance figures to inspect qualified leads, attended meetings, wins and cost per win while keeping missing spend marked unknown.',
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

const homeHowWeWork = () => `<section class="service-overview-band" id="how-we-work" aria-labelledby="how-we-work-heading"><div class="wrap"><div class="section-head"><div>${eyebrow('HOW WE WORK WITH YOU')}<h2 id="how-we-work-heading">Three practical steps.<br><em>One shared goal.</em></h2></div><p>We connect specialist recruitment, commercial coaching and practical systems around the same business goal.</p></div><ol class="intel-pipeline-grid handover-steps-3col"><li><span class="intel-step-num">01 · STEP ONE</span><h3>Agree the growth priority</h3><p>Clarify the target sector, regional market and commercial outcome before choosing talent, coaching or systems.</p></li><li><span class="intel-step-num">02 · STEP TWO</span><h3>Choose the support that fits</h3><p>Start with one critical hire, a coaching sprint or a scoped workflow — or connect them under a <a href="/partnerships" style="text-decoration:underline;font-weight:600">Growth Partnership</a>.</p></li><li><span class="intel-step-num">03 · STEP THREE</span><h3>Review progress together</h3><p>Measure pipeline quality, follow-up consistency and commercial progress with named partner accountability.</p></li></ol><div class="strategic-hero-box" role="note" style="margin-top:24px"><div class="strategic-hero-icon" aria-hidden="true">${ico('shield')}</div><div><span class="strategic-hero-label">WRITTEN EXCLUSIVITY SCOPE</span><p>${EXCLUSIVITY_STATEMENT} <a href="/check" style="color:var(--gold);text-decoration:underline;font-weight:600">Request a manual territory review ↗</a></p></div></div></div></section>`;

const homeServiceGroups = [
  {
    id: 'recruitment',
    label: 'Recruitment & Headhunting',
    eyebrow: 'TAB 1 · RECRUITMENT & HEADHUNTING',
    intro: 'Cuts out weeks of sifting off-target CVs and repeating briefs — putting hiring directors straight in front of proven shortlist candidates with 30/60/90-day onboarding built in.',
    cards: [
      ['Retained and exclusive search', 'Replaces 60-CV inbox sifting with 3 pre-qualified candidates scored against your commercial brief and presented in redacted Shortlist PDFs.', '/talent#retained-search'],
      ['Specialist commercial and operational recruitment', 'Direct search for business development, account leadership and operational roles — saving hiring managers hours of unverified screening.', '/talent#specialist-recruitment'],
      ['Embedded multi-hire partnerships & 30/60/90 onboarding', 'Steps every new starter straight into an editable 30-, 60- and 90-day onboarding plan and aligned commercial coaching handover.', '/talent#multi-hire-partnerships']
    ]
  },
  {
    id: 'coaching',
    label: 'Coaching & Performance',
    eyebrow: 'TAB 2 · COACHING & PERFORMANCE',
    intro: 'Replaces reactive firefighting in 1-to-1s with structured rehearsal and sharper buyer conversations — helping teams protect margin and win more of the right work.',
    cards: [
      ['Sales Performance Sprint', 'Gives reps structured objection rehearsal in Live Gemini Role-Play or Scripted Practice so they protect margin instead of discounting early.', '/coaching#sales-performance-sprint'],
      ['Operational Performance Accelerator', 'Replaces reactive weekly check-ins with pre-meeting account briefs and one weekly Monday Morning Leadership Pack.', '/coaching#operational-performance-accelerator'],
      ['Leadership Accelerator', 'Supports newly appointed directors in running focused 1-to-1s, private-until-shared coaching reviews and written commitments.', '/coaching#leadership-accelerator'],
      ['AI Adoption Sprint', 'Cuts wasted handover admin across teams by embedding clear enquiry ownership, server-validated briefs and approved workflows.', '/coaching#ai-adoption-sprint'],
      ['Intelligence-Led Growth Programme', 'Focuses business development calling hours on verified UK companies, Companies House evidence and Opportunity Radar signals.', '/coaching#intelligence-led-growth'],
      ['Hiring Manager Academy', 'Shortens time-to-hire by equipping interviewing leaders with commercial scorecards, shortlist evidence checks and 90-day plans.', '/coaching#hiring-manager-academy']
    ]
  },
  {
    id: 'systems',
    label: 'AI & Business Systems',
    eyebrow: 'TAB 3 · AI & BUSINESS SYSTEMS',
    intro: 'Give your team more time to sell, serve and deliver. Identify where time is lost, agree one workflow to improve, measure its effect and expand where the evidence supports it.',
    cards: [
      ['Power CRM', 'Power CRM gives salespeople time back for client conversations. A recruiter opens the account brief before a call, then reviews the recap and assigns a follow-up while the conversation is fresh.', '/crm'],
      ['Business & Personal CRM', 'Business & Personal CRM helps people keep in touch. An account manager sees which renewals need a call, while a reminder to contact a former colleague stays private.', '/crm'],
      ['Sales & Intelligence', 'Sales & Intelligence helps teams spend time on relevant prospects. A salesperson checks where a business trades and what the evidence supports before making an introduction.', '/sales-intelligence'],
      ['Communications', 'Communications gives each enquiry a clear owner. A staff member reviews the suggested answer and sets a callback when the detail needs confirming.', '/communications'],
      ['Business Delivery', 'Business Delivery helps work start promptly after a win. The delivery lead sees the agreed scope and first milestone, and finance can see what still blocks billing.', '/business-delivery'],
      ['Automation Studio', 'Automation Studio removes repeat handover admin. An operator recovers an interrupted receipt without creating duplicate work.', '/automation'],
      ['AI Team', 'AI Team gives managers time back to coach. A sales manager uses a deal review to bring one focused question to a coaching session.', '/ai-team'],
      ['Marketing & Social Media', 'Marketing & Social Media shows which campaigns generate useful conversations. The team sees which recorded enquiries reached the pipeline before deciding what to fund.', '/marketing-social-media']
    ]
  }
];

const homeExploreServices = () => `<section class="wrap section" id="explore-services" aria-labelledby="explore-services-heading" data-home-services-tabs><div class="section-head"><div>${eyebrow('EXPLORE OUR SERVICES')}<h2 id="explore-services-heading">Explore our services</h2></div><p>Choose a category below to see what is included and jump straight to the relevant detail page.</p></div><div class="outcome-tab-bar" role="tablist" aria-label="Service categories">${homeServiceGroups.map((grp, i) => `<button type="button" role="tab" id="home-tab-${grp.id}" aria-selected="${i === 0}" aria-controls="home-panel-${grp.id}" tabindex="${i === 0 ? '0' : '-1'}" class="outcome-tab-btn${i === 0 ? ' active' : ''}" data-home-service-tab="${grp.id}">${grp.label}</button>`).join('')}</div>${homeServiceGroups.map((grp, i) => `<section role="tabpanel" id="home-panel-${grp.id}" aria-labelledby="home-tab-${grp.id}" tabindex="0"${i === 0 ? '' : ' hidden'} data-home-service-panel="${grp.id}"><p class="large-copy" style="margin:0 0 20px">${grp.intro}</p><div class="cards ${grp.cards.length >= 6 ? 'cards-3col' : ''}">${grp.cards.map(([name, desc, href], idx) => `<article style="display:flex;flex-direction:column"><span class="card-num">0${idx + 1} · ${grp.label.toUpperCase()}</span><h3>${name}</h3><p style="flex:1">${desc}</p><p style="margin-top:14px"><a class="text-link" href="${href}" aria-label="Learn more about ${name}">Learn more ${arrow}</a></p></article>`).join('')}</div></section>`).join('')}<div class="all-sector-strip" style="margin-top:24px"><span class="all-sector-label">EXPLORE FURTHER</span><div class="all-sector-pills"><a class="sector-pill" href="/partnerships">See how we partner ↗</a><a class="sector-pill" href="/dashboard">Sample-data demo ↗</a><a class="sector-pill" href="${POWER_CRM_URL}" target="_blank" rel="noopener">Sign in to Power CRM ↗</a><a class="sector-pill" href="/contact?path=candidate#candidate-path">Confidential candidate enquiry ↗</a></div></div></section>`;

export const unstoppableSection = (variant = 'about') => `<section class="unstoppable-section" id="one-company-per-sector" aria-labelledby="unstoppable-heading"><div class="wrap"><div class="unstoppable-shell"><div class="unstoppable-header"><div>${eyebrow('WRITTEN EXCLUSIVITY · AGREED IN SCOPE')}<h2 id="unstoppable-heading">Clear boundaries.<br><em>Focused regional growth.</em></h2></div><div><p class="unstoppable-lead">${EXCLUSIVITY_STATEMENT}</p><p class="unstoppable-sub">Before any exclusivity takes effect, we conduct a manual director review of active commitments and confirm the sector, geographic territory, named competitors, service scope and duration in writing.</p></div></div><div class="unstoppable-outcome-bar"><div class="unstoppable-outcome-copy">${iconBadge('shield', 'gold')}<div><span>WRITTEN EXCLUSIVITY POLICY</span><strong>${EXCLUSIVITY_STATEMENT} Manual sector &amp; territory reviews respond within one working day.</strong></div></div><div class="actions">${button('Request Territory Review', '/check')}${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership', true)}</div></div></div></div></section>`;

const homeFinalAction = () => `<section class="wrap cta cta-signature" id="home-cta" aria-labelledby="home-cta-heading"><span class="cta-power" aria-hidden="true">${ico('power')}</span><div>${eyebrow('NEXT STEP')}<h2 id="home-cta-heading">Ready to win more of the<br>right work?</h2><p>Start with one priority hire, a focused coaching sprint or a joined-up regional growth plan — we will connect your enquiry directly with the right partner.</p></div><div class="actions">${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('See how we partner', '/partnerships', true)}</div></section>`;

export const partnershipHome = `<section class="hero offer-hero hero-handshake"><img src="assets/handshake-hero.jpg" alt="Power-Up Talent commercial leadership partnership handshake" class="hero-photo-bg" width="900" height="885" fetchpriority="high"><div class="video-overlay handshake-overlay"></div><div class="wrap hero-grid hero-grid-single"><div>${eyebrow('UK GROWTH PARTNERSHIPS · RECRUITMENT, COACHING &amp; SYSTEMS')}<h1 style="color:#ffffff!important">Build the team to win more of the right work.</h1><p class="hero-copy">Power-Up Talent helps UK businesses recruit the right people, improve how their teams sell, and put practical systems in place to follow through. Start with one priority or agree a joined-up growth plan.</p><div class="actions">${button('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${button('See how we partner', '/partnerships', true)}</div><p class="hero-candidate-link"><a href="/contact?path=candidate#candidate-path">Considering a confidential career move? Confidential candidate enquiry ↗</a></p></div></div></section>${homeHowWeWork()}${homeExploreServices()}${homeFinalAction()}`;

export const aiServicesPage = `<section class="page-hero"><video autoplay loop muted playsinline preload="metadata" class="hero-video-bg" aria-hidden="true"><source src="assets/videos/ai-hero.mp4" type="video/mp4"></video><div class="video-overlay"></div><div class="wrap">${eyebrow('POWER-UP TALENT | AI &amp; BUSINESS SYSTEMS')}<h1>Seven practical systems for finding work,<br><em>winning deals and delivering it.</em></h1><p>Compare <strong>Live in Power CRM</strong> capabilities (Commercial Specialists with optional server-validated Gemini, Live Coaching Role-Play, Headhunting &amp; 30/60/90 Onboarding, Branded PDFs, and Monday Morning Leadership Pack) alongside <strong>Sales &amp; Intelligence</strong>, <strong>Communications</strong>, <strong>Business Delivery</strong>, <strong>Automation</strong>, <strong>AI Team</strong> and <strong>Marketing &amp; Social Media</strong>.</p><div class="actions">${button('Request a walkthrough', enquiry('AI services walkthrough'))}${button('Try the sample walkthrough', '/dashboard', true)}${button('Open workspace', POWER_CRM_URL, true)}</div><div class="all-sector-strip" style="margin-top:20px;background:rgba(17,22,24,0.72);border-color:rgba(229,178,42,0.35)"><span class="all-sector-label" style="color:#E5B22A">LIVE WORKSPACES</span><div class="all-sector-pills"><a class="sector-pill" href="https://power-up-crm-portal.web.app" target="_blank" rel="noopener">Power CRM ↗</a><a class="sector-pill" href="https://power-up-sales.web.app" target="_blank" rel="noopener">Sales &amp; Intelligence ↗</a><a class="sector-pill" href="https://power-up-communications.web.app" target="_blank" rel="noopener">Communications ↗</a><a class="sector-pill" href="https://power-up-delivery.web.app" target="_blank" rel="noopener">Business Delivery ↗</a><a class="sector-pill" href="https://power-up-automation.web.app" target="_blank" rel="noopener">Automation Studio ↗</a><a class="sector-pill" href="https://power-up-ai-employee.web.app" target="_blank" rel="noopener">AI Command Centre ↗</a><a class="sector-pill" href="https://power-up-marketing.web.app" target="_blank" rel="noopener">Marketing ↗</a></div></div></div></section><section class="wrap section overview-split overview-split-light"><div>${eyebrow('PRACTICAL SYSTEMS · HUMAN IN CONTROL')}<h2>Built to remove drops between winning work and delivering it.</h2><p class="overview-light-copy">Every platform workflow carries an honest availability label (<strong>Live in Power CRM</strong>, <strong>Tested locally · walkthrough available</strong>, <strong>Requires provider setup</strong>, <strong>Sample-data demo</strong> or <strong>Planned</strong>) so teams know exactly what works today and where manual review gates sit.</p></div><figure class="overview-media-light" style="margin:0"><img src="assets/commercial-systems-meeting.webp" alt="Two commercial leaders shaking hands across a boardroom table with growth plans and laptop" width="1024" height="536" loading="eager"><figcaption>Practical systems scoped around commercial decisions — keeping evidence, approvals and customer relationships with people.</figcaption></figure></section>${hubFiveStepJourney()}<section class="ai-overview" aria-labelledby="ai-overview-heading"><div class="wrap"><div class="ai-centred"><h2 id="ai-overview-heading">Explore the seven services</h2></div></div></section>${evidenceToActionWalkthrough()}`;

const connectedLink = id => `<section class="wrap note-band offer-link-band"><div>${eyebrow('CONNECTED REGIONAL GROWTH SUPPORT')}<h2>Explore all seven systems in one view.</h2><p>Compare CRM, Communications, Sales &amp; Intelligence, Business Delivery, Automation, AI Team and Marketing &amp; Social Media with verified availability labels.</p></div><div class="actions">${button('Explore AI & Business Systems', '/platforms', true)}</div></section>`;

export function refreshPage(id, html) {
  if (id === 'contact') return html
    .replace('An exclusive headhunting mandate.<br>A stronger commercial team. Seven connected platforms.', 'A regional growth plan.<br>A critical hire. Practical commercial systems.')
    .replace('autocomplete="organisation"', 'autocomplete="organization"');
  if (id === 'partnerships') {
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
