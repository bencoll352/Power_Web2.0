import { ico } from './icons.mjs';
import { productScreenshot, selectedProductScreens } from './suite-screenshots.mjs';
import { aiGroups, connectedJourneyBand, POWER_CRM_URL } from './site-offer.mjs';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
export const serviceSlugs = {
  crm: 'crm',
  communications: 'communications',
  sales: 'sales-intelligence',
  delivery: 'business-delivery',
  automation: 'automation',
  'ai-team': 'ai-team',
  marketing: 'marketing-social-media'
};
const ask = g => `/contact?interest=${encodeURIComponent('AI services: ' + g.title)}`;
const walkthrough = '/contact?interest=AI%20services%20walkthrough';
const icon = (g, size = 28) => `<img src="assets/services-v2/${g.id}.svg" width="${size}" height="${size}" alt="" loading="lazy">`;
const label = t => `<p class="eyebrow"><span></span>${t}</p>`;
const arrow = '<span aria-hidden="true">↗</span>';
const btn = (text, href, secondary = false) => `<a class="button ${secondary ? 'secondary' : ''}" href="${href}">${text}${arrow}</a>`;
const upper = t => esc(t.toUpperCase());

const previewData = {
  crm: {
    heading: 'Prepare for meetings, capture decisions and keep recruitment moving.',
    subtitle: 'Sample-data demo covering pre-meeting account context, TXT/VTT/SRT recap review, scoped Client shortlist decisions, live Power CRM Service Desk alerts and strictly separate Personal CRM.',
    metrics: [['2', 'Briefs due before calls'], ['3', 'Shortlist decisions'], ['4', 'Service Desk cases']],
    columns: ['Account / shortlist', 'Meeting brief, recap & pipeline action', 'Named owner', 'Status'],
    rows: [
      ['Northfield Wholesale · Meeting brief', 'Before the call: known contacts, open tasks & prior recap loaded (Tested locally)', 'Hannah Brooks', 'active'],
      ['Reviewed recap · TXT transcript import', 'Drafted recap + 2 commitments -> saved tasks & downloadable follow-up', 'Sarah Jenkins', 'review'],
      ['Client shortlist decision · Regional Lead', 'Scoped expiring PIN link: Interested comment recorded for recruiter review', 'Ben Colliss', 'active'],
      ['Personal CRM (Private workspace)', 'Private reconnect cadence · Isolated sign-in & data boundary', 'Ben Colliss', 'complete']
    ],
    activity: [
      'Assembled pre-meeting brief with known contacts, open tasks and prior outcomes',
      'Saved reviewed meeting recap and downloaded client-facing follow-up',
      'Client marked Interested on scoped shortlist link for recruiter review'
    ],
    callout: 'Pre-meeting briefs, reviewed recaps, shortlist decisions & Service Desk.',
    detail: 'Prepare before calls, save reviewed recaps and tasks afterwards, review client shortlist decisions and keep Power CRM, Business CRM and Personal CRM distinct.'
  },
  communications: {
    heading: 'Give every enquiry an owner and a next step.',
    subtitle: 'Sample-data demo of Communications: shared inbox prioritising Needs human reply threads, reply drafts grounded in approved knowledge citations and weak-evidence escalation.',
    metrics: [['2', 'Needs human reply'], ['2', 'Source-cited drafts'], ['1', 'Escalated (weak evidence)']],
    columns: ['Conversation / case', 'Shared inbox triage & citation check', 'Owner', 'Status'],
    rows: [
      ['COM-9F42 · Delivery schedule query', 'Needs human reply · Cited SLA draft awaiting staff review', 'Sarah Jenkins', 'review'],
      ['COM-8A10 · Reopened quote thread', 'Needs human reply · Weak evidence escalated for human takeover', 'Branch desk', 'active'],
      ['Website chat · Unassigned enquiry', 'Needs human reply · Assign owner & schedule 14:00 callback', 'Unassigned', 'active'],
      ['Approved knowledge reply · Sample', 'Downloadable client follow-up reviewed before sending', 'Client desk', 'complete']
    ],
    activity: [
      'Needs human reply grouped waiting, reopened and unowned conversations first',
      'Draft cited approved policy notes and escalated missing branch slot facts',
      'Human supervisor took over thread and booked 14:00 callback'
    ],
    callout: 'Shared inbox, Needs human reply queue & source-cited drafts.',
    detail: 'Route every enquiry to a named owner with Needs human reply triage, source-cited drafts and explicit human takeover.'
  },
  sales: {
    heading: 'Find businesses by industry and area, then review the evidence.',
    subtitle: 'Sample-data demo of Sales & Intelligence: Industry & Area discovery (Google Maps + Website check + Companies House officers/PSCs), separately labelled account contacts, Opportunity Radar and Action Queue follow-ups.',
    metrics: [['3', 'Matched trading branches'], ['2', 'Pending human review'], ['2', 'Delivered win proposals']],
    columns: ['Target business / source', 'Registry match, account contacts & queue action', 'Owner', 'Status'],
    rows: [
      ['Northfield Wholesale (Littlehampton)', 'Google Maps branch matched to Company No. 08412901 (London reg. office)', 'Hannah Brooks', 'review'],
      ['Harbour Plant Services (Unconfirmed)', 'Multiple numbers on web page · Confirm branch operator before saving', 'Commercial team', 'active'],
      ['Opportunity Radar · Hiring signal', 'Dated source & ranking reason · Accept to add prospect follow-up', 'Hannah Brooks', 'active'],
      ['NorthGrid Commercial (Recorded win)', 'Delivery proposal exported cleanly for Automation Studio sign-off', 'Claire Bennett', 'complete']
    ],
    activity: [
      'Searched Electrical Wholesale in Littlehampton across Maps, websites & Companies House',
      'Distinguished branch trading address from registered office & separated officers vs account contacts',
      'Saved reviewed prospect after confirmation and assigned dated follow-up'
    ],
    callout: 'Find businesses by Industry & Area and verify local branch evidence.',
    detail: 'Search by industry and area, inspect Google Maps trading addresses alongside Companies House records, keep officers separate from account contacts and act on reviewed prospects.'
  },
  delivery: {
    heading: 'Turn agreed work and client approvals into a billing handoff.',
    subtitle: 'Sample-data demo of Business Delivery: milestone evidence, client portal approvals, internal billing drafts with finance CSV & reviewed JSON handoff to Power CRM, plus live overdue-invoice checks.',
    metrics: [['4', 'Approved milestones'], ['1', 'Billing draft ready'], ['1', 'Overdue invoice check']],
    columns: ['Delivery / billing record', 'Milestone decision, internal billing draft & CRM handoff', 'Delivery owner', 'Status'],
    rows: [
      ['ONB-2026-041 · Shortlist Milestone', 'Client Approved in portal · Lock internal billing draft (£2,500.00)', 'Tom Vance', 'review'],
      ['FIN-CSV / JSON · Reviewed handoff', 'Downloaded finance CSV & reviewed JSON upload for Power CRM case', 'Finance / Ops', 'active'],
      ['INV-DEMO-42 · Overdue invoice case', 'Live in Power CRM · Manually record portal observation & review draft', 'Alex Morgan', 'active'],
      ['ONB-2026-031 · Stable onboarding', 'Confirmed single record from Automation Studio (0 duplicate runs)', 'Tom Vance', 'complete']
    ],
    activity: [
      'Client approved Shortlist Milestone Pack inside tenant-isolated progress portal',
      'Locked internal billing draft (£2,500.00) with finance CSV & Power CRM JSON download',
      'Power CRM owner separately logged manual billing-portal check on overdue invoice'
    ],
    callout: 'Milestone approvals, internal billing drafts & CRM overdue checks.',
    detail: 'Connect approved client milestones to an internal billing draft, download a finance CSV or reviewed Power CRM JSON handoff, and track overdue invoice portal checks separately.'
  },
  automation: {
    heading: 'See what’s waiting for approval, what failed and what can be retried.',
    subtitle: 'Sample-data demo of Automation Studio approval queue, Sales-to-Delivery recorded-win handoffs, individual attempt history, failure visibility and retry eligibility alongside the Power CRM briefing.',
    metrics: [['2', 'Waiting approval'], ['1', 'Failed / Retry eligible'], ['3', 'Confirmed in Delivery']],
    columns: ['Proposal / handover run', 'Approval queue, attempt history & retry status', 'Approver', 'Status'],
    rows: [
      ['handover-northfield-win · Attempt #2', 'Failed timeout on Attempt #1 -> Receipt check cleared -> Eligible to retry', 'Claire Davies', 'review'],
      ['handover-meridian-q4 · Scope edited', 'Changed scope invalidated prior digest · Waiting human sign-off', 'Ben Colliss', 'active'],
      ['Power CRM Automation Briefing', 'Live in Power CRM · Overdue cases & missing evidence surfaced on demand', 'Ben Colliss', 'active'],
      ['handover-pharos-2026 · Confirmed', 'Sales & Intelligence -> Automation Studio -> Business Delivery created', 'Operations lead', 'complete']
    ],
    activity: [
      'Recorded-win proposal imported from Sales & Intelligence into Automation Studio queue',
      'Recorded individual attempt history with failure reason and safe retry timing',
      'Ran on-demand Automation briefing in Power CRM Outreach Centre -> Service Desk'
    ],
    callout: 'Studio approval queue, attempt history, retry eligibility & CRM briefing.',
    detail: 'Inspect what is waiting for human sign-off, see why an attempt failed, check retry eligibility before repeating and run the separate Power CRM briefing.'
  },
  'ai-team': {
    heading: 'Review evidence, briefs and draft actions before using them.',
    subtitle: 'Sample-data demo of AI Team: Shortlist evidence review comparing Qualification, Experience and Project scale claims to exact source quotes, cited briefs and Personal AI Team draft review.',
    metrics: [['2', 'Quotes verified'], ['1', 'Missing quote flagged'], ['3', 'Drafts awaiting review']],
    columns: ['Evidence / brief item', 'Quote check, citations & human sign-off', 'Reviewer', 'Status'],
    rows: [
      ['Shortlist claim · Project scale (£12m)', 'Quote missing from supplied source -> Human reviewer check required', 'Commercial lead', 'review'],
      ['Shortlist claim · Qualification & Exp.', 'Exact quote (>=12 chars) found -> Confirm claim support before sharing', 'Search partner', 'active'],
      ['INV-DEMO-42 · Personal AI Team draft', 'Live in Power CRM · Case-linked follow-up awaiting separate owner approval', 'Alex Morgan', 'active'],
      ['Cited Research Brief #12 · Accepted', 'Extractive brief built from approved excerpts · Revisions recorded', 'Managing director', 'complete']
    ],
    activity: [
      'Compared shortlist claims against exact quotes in supplied interview notes',
      'Flagged unsupported project-scale claim before client shortlist went out',
      'Reviewed case-linked Personal AI Team draft separately inside Power CRM'
    ],
    callout: 'Shortlist quote verification, cited briefs & case-linked drafts.',
    detail: 'Verify exact quotes for shortlist claims before sharing, compile cited briefs from approved notes and keep final draft approval with human reviewers.'
  },
  marketing: {
    heading: 'Plan a campaign test and connect it to reviewed outcomes.',
    subtitle: 'Sample-data demo of Marketing & Social Media: cited observation -> approved campaign test -> multi-channel copy reuse -> imported outcomes on the same campaign ID (unknown figures stay explicit).',
    metrics: [['2', 'Active campaign tests'], ['£37.3k', 'Recorded contribution'], ['1', 'Cost unknown']],
    columns: ['Campaign ID & test', 'Observation, copy reuse & imported outcomes', 'Data status', 'Status'],
    rows: [
      ['CMP-REG-01 · Branch Expansion Test', 'Approved test -> Social post reused into email & article outline (print spend unknown)', 'Unknown cost kept', 'review'],
      ['CMP-EXEC-RT · Director Roundtable', 'Compared cost/meeting & cost/win against Sales JSON outcomes on same ID', 'Verified 2-wk delta', 'active'],
      ['CMP-REF-02 · Direct Referral Test', 'Reused approved core copy across 3 channels on shared ID', 'Verified 2-wk delta', 'active'],
      ['Unattributed Leads · Reconciled', 'Duplicate prospect IDs rejected; unattributed wins remain visible', '0 duplicate IDs', 'complete']
    ],
    activity: [
      'Logged cited competitor observation and approved campaign test on ID CMP-REG-01',
      'Reused approved copy cleanly across social post, email and article outline',
      'Imported Sales outcomes JSON on the same campaign ID with missing spend shown as unknown'
    ],
    callout: 'Observation -> campaign test -> reused copy -> imported outcomes.',
    detail: 'Plan a campaign test from cited observations, reuse reviewed copy across channels on one campaign ID and connect imported pipeline outcomes honestly.'
  }
};
const statusText = { review: 'Needs review', active: 'In progress', complete: 'Complete' };

function signatureVisual(g) { return productScreenshot(g.id); }

export function guidedScenarioDemo() {
  return `<section class="wrap guided-demo-section" id="guided-demo" data-guided-demo aria-labelledby="guided-demo-heading">
    <div class="section-head">
      <div>
        ${label('SAMPLE-DATA DEMO · FIVE INTERACTIVE SCENARIOS')}
        <h2 id="guided-demo-heading">Try five workflows<br><em>with sample data.</em></h2>
      </div>
      <div>
        <p>Start with the connected regional growth walkthrough, or test individual workflows across enquiries, quotes, handovers and overdue invoices. Uses local sample data in your browser — never calls live providers or changes real records.</p>
      </div>
    </div>
    <div class="guided-workbench">
      <div class="demo-disclosure">
        <span class="demo-dot" aria-hidden="true"></span>
        <strong>SAMPLE-DATA DEMO (LOCAL BROWSER STATE ONLY)</strong>
        <span>Simulated actions &amp; file handoffs labelled explicitly · Keyboard accessible · Instant reset</span>
      </div>
      <div class="scenario-tablist scenario-tablist-5" role="tablist" aria-label="Five guided product scenarios">
        <button type="button" role="tab" id="scen-tab-regional" aria-selected="true" aria-controls="scen-panel-regional" tabindex="0" data-scenario-tab="regional">
          <span class="scen-num">01 · REGIONAL GROWTH</span>
          <strong>Prospect to billing draft</strong>
          <small>Prospect -> Meeting recap -> Billing handoff</small>
        </button>
        <button type="button" role="tab" id="scen-tab-enquiry" aria-selected="false" aria-controls="scen-panel-enquiry" tabindex="-1" data-scenario-tab="enquiry">
          <span class="scen-num">02 · COMMUNICATIONS</span>
          <strong>Handle an enquiry</strong>
          <small>Assign owner &amp; callback time</small>
        </button>
        <button type="button" role="tab" id="scen-tab-quote" aria-selected="false" aria-controls="scen-panel-quote" tabindex="-1" data-scenario-tab="quote">
          <span class="scen-num">03 · SALES &amp; INTELLIGENCE</span>
          <strong>Follow up a quote</strong>
          <small>Record outcome on Quote #Q-104</small>
        </button>
        <button type="button" role="tab" id="scen-tab-handover" aria-selected="false" aria-controls="scen-panel-handover" tabindex="-1" data-scenario-tab="handover">
          <span class="scen-num">04 · AUTOMATION → DELIVERY</span>
          <strong>Hand over a won deal</strong>
          <small>Approve scope &amp; onboarding record</small>
        </button>
        <button type="button" role="tab" id="scen-tab-invoice" aria-selected="false" aria-controls="scen-panel-invoice" tabindex="-1" data-scenario-tab="invoice">
          <span class="scen-num">05 · POWER CRM</span>
          <strong>Review an overdue invoice</strong>
          <small>Record portal evidence &amp; draft</small>
        </button>
      </div>

      <!-- Scenario 1: Connected Regional Growth Walkthrough (Prospect -> Meeting Recap -> Billing Draft) -->
      <section role="tabpanel" id="scen-panel-regional" aria-labelledby="scen-tab-regional" class="scenario-panel" data-scenario-panel="regional" data-regional-demo>
        <div class="scenario-top-bar">
          <div>
            <span class="scenario-step-badge" data-regional-badge>Step 1 of 3 · Source-led prospect check (Sample data)</span>
            <h3>Connected regional growth walkthrough (Sample data)</h3>
          </div>
          <div class="scenario-metric-pill">
            <span>Simulated stage:</span>
            <strong data-regional-counter>1 / 3 · Prospect verification</strong>
          </div>
        </div>
        <div class="scenario-stage">
          <div class="scenario-record-card" data-regional-card>
            <section data-regional-step tabindex="-1">
              <span class="sig-flag info">Step 1 · Sales &amp; Intelligence (Simulated action)</span>
              <h4>Inspect a source-led regional prospect: Northfield Wholesale · Littlehampton Branch</h4>
              <p><strong>Trading location (Google Maps):</strong> Unit 4 Lineside Industrial Estate, Littlehampton BN17 7EH.<br>
              <strong>Legal match (Companies House):</strong> Website lists Company No. <code>08412901</code> · Northfield Technical Wholesale Ltd (Registered office: 12 Bishopsgate Lane, London EC2N 4AA).<br>
              <strong>Separated contacts:</strong> Statutory Officer Martin Bell (Director) shown separately from Account Contact Jordan Smith (Branch Hiring Manager).</p>
              <button type="button" class="button" data-regional-next>Confirm evidence &amp; save sample prospect →</button>
            </section>
            <section data-regional-step tabindex="-1" hidden>
              <span class="sig-flag info">Step 2 · CRM Meeting Preparation &amp; Recap (Simulated file import &amp; reviewed save)</span>
              <h4>Review meeting recap &amp; confirm follow-ups for Northfield Wholesale</h4>
              <p><strong>Before meeting:</strong> Brief loaded Jordan Smith + open branch recruitment task.<br>
              <strong>After meeting (.txt transcript check):</strong> Proposed recap &amp; dated action logged for review.</p>
              <p><label style="max-width:380px">Choose simulated follow-up owner <select data-regional-owner><option>Sarah Jenkins (Client Partner · Due Friday)</option><option>Tom Vance (Delivery Lead · Due Monday)</option></select></label></p>
              <button type="button" class="button" data-regional-next>Save sample recap &amp; prepare handoff →</button>
            </section>
            <section data-regional-step tabindex="-1" hidden>
              <span class="sig-flag ok">Step 3 · Business Delivery Milestone &amp; Billing Handoff (Simulated CSV / reviewed JSON)</span>
              <h4>Follow approved client milestone through to internal billing draft</h4>
              <p><strong>Saved CRM owner commitment:</strong> <strong data-regional-owner-display>Sarah Jenkins (Client Partner · Due Friday)</strong><br>
              <strong>Client Progress Portal:</strong> Client confirmed <em>Approved</em> on Shortlist Milestone Pack.<br>
              <strong>File handoff status:</strong> Reviewed JSON download/upload ready to link into Power CRM Service Desk.</p>
              <button type="button" class="button" data-regional-next>Create internal billing draft &amp; CSV/JSON handoff →</button>
            </section>
            <section data-regional-step tabindex="-1" hidden>
              <span class="sig-flag ok">Completed · Sample Billing Draft &amp; CSV/JSON Handoff Ready</span>
              <h4>Internal billing draft #BD-SAMPLE-2500 (£2,500.00) created (Sample data)</h4>
              <p>In this simulated walkthrough, finance receives a downloadable <strong>Finance CSV</strong> and Delivery exports a <strong>reviewed JSON handoff</strong> to link manually onto the matching Power CRM Service Desk case. No live CRM, Companies House API or finance ledger was called.</p>
            </section>
          </div>
        </div>
        <p class="sr-only" role="status" aria-live="polite" data-regional-status></p>
        <div class="scenario-controls">
          <button type="button" class="button secondary" data-regional-reset hidden>Reset regional walkthrough ↺</button>
          <div class="scenario-links">
            <a class="text-link" href="/partnerships">See full Partnerships model ↗</a>
            <a class="button secondary" href="/contact?interest=Regional%20growth%20partnership">Discuss a regional growth partnership ${arrow}</a>
          </div>
        </div>
      </section>

      <!-- Scenario 2: Handle an enquiry -->
      <section role="tabpanel" id="scen-panel-enquiry" aria-labelledby="scen-tab-enquiry" class="scenario-panel" data-scenario-panel="enquiry" hidden data-complete-message="Sample enquiry ENQ-402 assigned to Sarah Jenkins with a 14:00 callback. Needs human reply unassigned count reduced from 2 to 1." data-reset-message="Handle an enquiry scenario reset to unassigned sample state.">
        <div class="scenario-top-bar">
          <div>
            <span class="scenario-step-badge" data-scenario-state-badge>Step 1 of 1 · Ready for your action</span>
            <h3>Handle an unassigned customer enquiry in Communications</h3>
          </div>
          <div class="scenario-metric-pill">
            <span>Needs human reply queue:</span>
            <strong data-scenario-counter data-initial-count="2 unassigned" data-updated-count="1 unassigned (updated)">2 unassigned</strong>
          </div>
        </div>
        <div class="scenario-stage" data-scenario-before>
          <div class="scenario-record-card">
            <span class="sig-flag warn">Needs human reply · Unassigned · Waiting 14 mins</span>
            <h4>Ref ENQ-402 · Apex Commercial Group (Inbound Call &amp; Client Chat)</h4>
            <p>“Need urgent confirmation on project delivery schedule and client account onboarding for Monday morning.” Approved SLA source citation attached; branch slot flagged for human check.</p>
            <div class="scenario-meta-row">
              <span><strong>Current owner:</strong> Unassigned</span>
              <span><strong>Next step:</strong> None recorded</span>
              <span><strong>Sandbox filter:</strong> Excluded from live count</span>
            </div>
          </div>
        </div>
        <div class="scenario-stage scenario-stage-after" data-scenario-after hidden>
          <div class="scenario-record-card resolved">
            <span class="sig-flag ok">Owner Assigned · Callback Scheduled Today 14:00</span>
            <h4>Ref ENQ-402 · Apex Commercial Group — Owned by Sarah Jenkins</h4>
            <p>Conversation claimed in the shared inbox. Timed callback scheduled for <strong>Today at 14:00</strong> with approved source citations reviewed and attached.</p>
            <div class="scenario-meta-row">
              <span><strong>New owner:</strong> Sarah Jenkins (Client Desk)</span>
              <span><strong>Next action:</strong> Callback due Today 14:00</span>
              <span><strong>Queue status:</strong> Moved from Unassigned to Active</span>
            </div>
          </div>
        </div>
        <p class="sr-only" role="status" aria-live="polite" data-scenario-live>Scenario 2 ready: sample enquiry ENQ-402 is currently unassigned.</p>
        <div class="scenario-controls">
          <button type="button" class="button scenario-action-btn" data-scenario-action>Assign to Sarah Jenkins &amp; schedule 14:00 callback →</button>
          <button type="button" class="button secondary scenario-reset-btn" data-scenario-reset hidden>Reset scenario ↺</button>
          <div class="scenario-links">
            <a class="text-link" href="/communications">Explore Communications page ↗</a>
            <a class="button secondary" href="/contact?interest=AI%20services%3A%20Communications">Request a Communications walkthrough ${arrow}</a>
          </div>
        </div>
      </section>

      <!-- Scenario 3: Follow up a quote -->
      <section role="tabpanel" id="scen-panel-quote" aria-labelledby="scen-tab-quote" class="scenario-panel" data-scenario-panel="quote" hidden data-complete-message="Sample Quote #Q-104 recorded as Accepted (Won). Overdue quote reminder cleared from the Sales Action Queue and Delivery proposal JSON prepared." data-reset-message="Follow up a quote scenario reset to overdue sample state.">
        <div class="scenario-top-bar">
          <div>
            <span class="scenario-step-badge" data-scenario-state-badge>Step 1 of 1 · Ready for your action</span>
            <h3>Follow up an overdue quote in the Sales Action Queue</h3>
          </div>
          <div class="scenario-metric-pill">
            <span>Overdue quotes in Action Queue:</span>
            <strong data-scenario-counter data-initial-count="3 overdue quotes" data-updated-count="2 overdue quotes (1 cleared)">3 overdue quotes</strong>
          </div>
        </div>
        <div class="scenario-stage" data-scenario-before>
          <div class="scenario-record-card">
            <span class="sig-flag warn">Overdue by 5 days · 1 Tracked Quote Limit</span>
            <h4>Quote #Q-104 · Midlands Commercial Group (£28,400)</h4>
            <p>Assessed in Sales &amp; Intelligence with verified UK company records. Quote reminder is surfaced at the top of the Sales Action Queue.</p>
            <div class="scenario-meta-row">
              <span><strong>Quote owner:</strong> J. Morton</span>
              <span><strong>Quote status:</strong> Open / Overdue follow-up</span>
              <span><strong>Campaign ID:</strong> CMP-REG-01</span>
            </div>
          </div>
        </div>
        <div class="scenario-stage scenario-stage-after" data-scenario-after hidden>
          <div class="scenario-record-card resolved">
            <span class="sig-flag ok">Decision Recorded: Accepted (Won) · Queue Updated</span>
            <h4>Quote #Q-104 · Midlands Commercial Group — Cleared from Overdue Queue</h4>
            <p>Customer acceptance recorded. Overdue quote reminder cleared, win outcome logged against Campaign ID <code>CMP-REG-01</code>, and structured Delivery proposal JSON (<code>Ref HO-2026-041</code>) prepared for Automation Studio review.</p>
            <div class="scenario-meta-row">
              <span><strong>Recorded decision:</strong> Accepted (Won)</span>
              <span><strong>Overdue reminder:</strong> Cleared</span>
              <span><strong>Manual file handoff:</strong> Export proposal Ref HO-2026-041</span>
            </div>
          </div>
        </div>
        <p class="sr-only" role="status" aria-live="polite" data-scenario-live></p>
        <div class="scenario-controls">
          <button type="button" class="button scenario-action-btn" data-scenario-action>Record quote outcome: Accepted (Won) →</button>
          <button type="button" class="button secondary scenario-reset-btn" data-scenario-reset hidden>Reset scenario ↺</button>
          <div class="scenario-links">
            <a class="text-link" href="/sales-intelligence">Explore Sales &amp; Intelligence page ↗</a>
            <a class="button secondary" href="/contact?interest=AI%20services%3A%20Sales%20%26%20Intelligence">Request a Sales &amp; Intelligence walkthrough ${arrow}</a>
          </div>
        </div>
      </section>

      <!-- Scenario 4: Hand over a won deal -->
      <section role="tabpanel" id="scen-panel-handover" aria-labelledby="scen-tab-handover" class="scenario-panel" data-scenario-panel="handover" hidden data-complete-message="Reviewed handover Ref HO-2026-041 confirmed via Automation Studio. Owned onboarding record ONB-041 created for Tom Vance starting 18 November, with repeat-import protection active." data-reset-message="Hand over a won deal scenario reset to pending review state.">
        <div class="scenario-top-bar">
          <div>
            <span class="scenario-step-badge" data-scenario-state-badge>Step 1 of 1 · Ready for your action</span>
            <h3>Approve a won-deal handoff from Automation Studio to Business Delivery</h3>
          </div>
          <div class="scenario-metric-pill">
            <span>Active onboarding list:</span>
            <strong data-scenario-counter data-initial-count="6 records (1 awaiting confirmation)" data-updated-count="7 records (0 duplicate imports)">6 records (1 awaiting confirmation)</strong>
          </div>
        </div>
        <div class="scenario-stage" data-scenario-before>
          <div class="scenario-record-card">
            <span class="sig-flag warn">Waiting Approval in Automation Studio</span>
            <h4>Handover Ref HO-2026-041 · Midlands Commercial Group</h4>
            <p>Reviewed Delivery proposal JSON imported into Automation Studio. Ready to approve exact contents (delivery owner and start date) and hand over cleanly to Business Delivery.</p>
            <div class="scenario-meta-row">
              <span><strong>Proposed owner:</strong> Tom Vance (Operations Lead)</span>
              <span><strong>Agreed scope:</strong> 3-site commercial rollout &amp; onboarding</span>
              <span><strong>Target start date:</strong> 18 Nov 2026</span>
            </div>
          </div>
        </div>
        <div class="scenario-stage scenario-stage-after" data-scenario-after hidden>
          <div class="scenario-record-card resolved">
            <span class="sig-flag ok">Onboarding Record ONB-041 Created · Repeat-Import Protected</span>
            <h4>ONB-041 · Midlands Commercial Group — Owned by Tom Vance (Starts 18 Nov 2026)</h4>
            <p>Exact proposal contents approved in Automation Studio and confirmed in Business Delivery. Re-running <code>Ref HO-2026-041</code> detects the reference and preserves this existing record without creating a duplicate.</p>
            <div class="scenario-meta-row">
              <span><strong>Delivery owner:</strong> Tom Vance</span>
              <span><strong>Start date:</strong> 18 Nov 2026</span>
              <span><strong>Receipt check:</strong> Ref HO-2026-041 locked (0 duplicates)</span>
            </div>
          </div>
        </div>
        <p class="sr-only" role="status" aria-live="polite" data-scenario-live></p>
        <div class="scenario-controls">
          <button type="button" class="button scenario-action-btn" data-scenario-action>Approve exact scope &amp; create onboarding record →</button>
          <button type="button" class="button secondary scenario-reset-btn" data-scenario-reset hidden>Reset scenario ↺</button>
          <div class="scenario-links">
            <a class="text-link" href="/business-delivery">Explore Business Delivery page ↗</a>
            <a class="button secondary" href="/contact?interest=AI%20services%3A%20Business%20Delivery">Request a Business Delivery walkthrough ${arrow}</a>
          </div>
        </div>
      </section>

      <!-- Scenario 5: Overdue Invoice Case (Power CRM) -->
      <section role="tabpanel" id="scen-panel-invoice" aria-labelledby="scen-tab-invoice" class="scenario-panel" data-scenario-panel="invoice" data-invoice-demo hidden>
        <div class="scenario-top-bar"><div><span class="scenario-step-badge">Sample-data demo · Power CRM Overdue Invoice Check</span><h3>Review an overdue invoice</h3></div></div>
        <div class="scenario-stage">
          <div class="scenario-record-card">
            <section data-invoice-step tabindex="-1">
              <h4>Owner briefing</h4><p>Overdue invoice INV-DEMO-42 · Northfield Trade Supplies · Owner Alex Morgan (Separate from new milestone billing drafts).</p>
              <button type="button" class="button" data-invoice-next>Open sample case</button>
            </section>
            <section data-invoice-step tabindex="-1" hidden>
              <h4>Case evidence</h4><p>Choose the status you observed in the fictional billing portal. The demo records your observation alongside source link and timestamp.</p>
              <p><label>Observed status <select data-invoice-observation><option>Part paid</option><option>Paid</option><option>Disputed</option></select></label></p>
              <button type="button" class="button" data-invoice-next>Record sample evidence</button>
            </section>
            <section data-invoice-step tabindex="-1" hidden>
              <h4>Invoice evidence recorded</h4><p>INV-DEMO-42 · <strong data-invoice-observed>Part paid</strong> · Source: Sample billing portal · Checked today (demo)</p>
              <p>Suggested next action: <span data-invoice-suggestion>Ask for an update on the remaining balance.</span></p>
              <button type="button" class="button" data-invoice-next>Send draft for review</button>
            </section>
            <section data-invoice-step tabindex="-1" hidden>
              <h4>Personal AI Team review</h4><p>Sample draft: <span data-invoice-draft>Could you confirm when we can expect payment of the remaining balance on INV-DEMO-42?</span></p>
              <button type="button" class="button" data-invoice-next>Approve sample follow-up</button>
            </section>
            <section data-invoice-step tabindex="-1" hidden>
              <h4>Sample follow-up approved</h4><p>The owner’s decision is recorded in local demo state. No message or live invoice action was sent.</p>
            </section>
          </div>
        </div>
        <p class="sr-only" role="status" data-invoice-status></p>
        <div class="scenario-controls">
          <button type="button" class="button secondary" data-invoice-reset hidden>Reset invoice scenario</button>
          <div class="scenario-links"><a class="text-link" href="/business-delivery#live-power-crm-briefing">Explore Business Delivery invoice flow ↗</a>
            <a class="button secondary" href="/contact?interest=AI%20services%3A%20Business%20Delivery">Request a Business Delivery walkthrough ${arrow}</a></div>
        </div>
      </section>
    </div>
  </section>`;
}

function statusMix(rows) {
  const counts = { review: 0, active: 0, complete: 0 };
  rows.forEach(r => counts[r[3]]++);
  const total = rows.length;
  return `<div class="status-mix" aria-label="Sample status mix: ${Object.entries(counts).map(([k, v]) => `${v} ${statusText[k].toLowerCase()}`).join(', ')}"><div class="status-mix-bar" aria-hidden="true">${Object.entries(counts).filter(([, v]) => v).map(([k, v]) => `<span class="mix-${k}" style="width:${(v / total) * 100}%"></span>`).join('')}</div><ul aria-hidden="true">${Object.entries(counts).map(([k, v]) => `<li><span class="mix-dot mix-${k}"></span>${statusText[k]} <strong>${v}</strong></li>`).join('')}</ul></div>`;
}

function panel(g, selected) {
  const d = previewData[g.id];
  const rows = d.rows.map(r => `<tr data-preview-row data-state="${r[3]}"><td data-label="${esc(d.columns[0])}">${esc(r[0])}</td><td data-label="${esc(d.columns[1])}">${esc(r[1])}</td><td data-label="${esc(d.columns[2])}">${esc(r[2])}</td><td data-label="${esc(d.columns[3])}"><span class="status-badge status-${r[3]}">${statusText[r[3]]}</span></td></tr>`).join('');
  return `<section role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}" tabindex="0" ${g.id === selected ? '' : 'hidden'} data-service-panel="${g.id}"><header class="workspace-heading"><div><p>${upper(g.title)} · INTERACTIVE PRODUCT DEMO (SAMPLE DATA)</p><h3>${esc(d.heading)}</h3><span>${esc(d.subtitle)}</span></div><span class="preview-pill">Sample-data demo</span></header><div class="workspace-metrics">${d.metrics.map(([v, t]) => `<article><span>${t}</span><strong>${v}</strong><small>Sample figure</small></article>`).join('')}</div><div class="workspace-content-grid"><div class="workspace-work"><div class="workspace-card-title"><div><h4>Work that needs attention</h4><span>Sample work queue</span></div>${statusMix(d.rows)}</div><div class="workspace-filters"><label><span>Search sample items</span><input type="search" placeholder="Search" autocomplete="off" data-workspace-search></label><label><span>Status</span><select data-workspace-filter><option value="all">All statuses</option><option value="review">Needs review</option><option value="active">In progress</option><option value="complete">Complete</option></select></label><button type="button" class="workspace-reset" data-workspace-reset hidden>Clear</button></div><div class="workspace-table-scroll"><table><caption class="sr-only">${esc(g.title)} sample work queue</caption><thead><tr>${d.columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><div class="workspace-empty" hidden data-preview-empty><strong>No sample items match.</strong><span>Try a different search term or status.</span><button type="button" data-workspace-reset>Clear search and filter</button></div><p class="workspace-result-count" role="status" aria-live="polite" data-preview-count>Showing ${d.rows.length} of ${d.rows.length} sample items</p></div><aside class="workspace-activity" aria-label="Sample activity"><div class="workspace-card-title"><div><h4>Recent activity</h4><span>Illustrative timeline</span></div></div><ol>${d.activity.map((a, i) => `<li><span class="timeline-dot" aria-hidden="true"></span><strong>${a}</strong><small>Sample step ${i + 1}</small></li>`).join('')}</ol><div class="workspace-insight"><span>EXAMPLE IN PRACTICE</span><h4>${d.callout}</h4><p>${esc(g.practicalExample)}</p></div></aside></div><div class="workspace-bottom"><span>Sample-data demo only · runs locally in your browser without live records.</span><a class="workspace-enquire" href="${ask(g)}">Request a ${esc(g.title)} walkthrough ${arrow}</a></div></section>`;
}

export function dashboardPreview(selected = 'crm', compact = false) {
  const current = aiGroups.find(g => g.id === selected) || aiGroups[0];
  return `<section class="workspace-demo ${compact ? 'workspace-compact' : ''}" data-workspace data-initial-service="${current.id}" aria-label="Power-Up interactive product demo"><div class="demo-disclosure"><span class="demo-dot" aria-hidden="true"></span><strong>SAMPLE DATA NOTICE:</strong><span>This interactive product demo uses synthetic sample data to illustrate how each workflow is organised. Simulated actions and file handoffs run in your browser and do not alter live records.</span></div><div class="workspace-layout"><aside class="workspace-sidebar"><a class="workspace-wordmark" href="/dashboard">POWER-UP<span>SAMPLE-DATA DEMO</span></a><p class="workspace-nav-label" id="workspace-nav-label">1. Select a platform</p><div class="workspace-tabs" role="tablist" aria-labelledby="workspace-nav-label" aria-orientation="vertical">${aiGroups.map(g => `<button type="button" role="tab" id="tab-${g.id}" aria-selected="${g.id === current.id}" aria-controls="panel-${g.id}" tabindex="${g.id === current.id ? '0' : '-1'}" data-service-tab="${g.id}">${icon(g, 22)}<span>${esc(g.title)}</span></button>`).join('')}</div><div class="workspace-sidebar-note"><span>How to use this demo</span><p>Switch between platforms, filter rows, or step through the five sample workflows above before booking a live walkthrough.</p></div></aside><div class="workspace-main"><div class="workspace-toolbar"><span class="workspace-crumb">Sample-data demo / <strong data-workspace-title>${esc(current.title)}</strong></span><span class="workspace-toolbar-right"><span class="preview-mode">Sample data</span><span class="demo-avatar" role="img" aria-label="Example team">PT</span></span></div>${aiGroups.map(g => panel(g, current.id)).join('')}</div></div></section>`;
}

const demoHrefFor = g => {
  if (g.id === 'delivery') return `/dashboard?service=delivery&scenario=invoice#guided-demo`;
  if (g.id === 'communications') return `/dashboard?service=communications&scenario=enquiry#guided-demo`;
  if (g.id === 'sales') return `/dashboard?service=sales&scenario=quote#guided-demo`;
  if (g.id === 'automation') return `/dashboard?service=automation&scenario=handover#guided-demo`;
  return `/dashboard?service=${g.id}&scenario=regional#guided-demo`;
};

const serviceCard = g => `<article class="service-directory-card" id="${g.id}" data-outcome-panel="${g.bucket || 'find-win'}"><a class="service-card-main" href="/${serviceSlugs[g.id]}"><span class="service-brand-icon">${icon(g, 34)}</span><span class="platform-status-pill">${esc(g.statusBadge)}</span><h3>${esc(g.displayTitle || g.title)}</h3><p class="service-promise">${esc(g.hubLine)}</p><dl class="hub-card-dl"><div><dt>Best for</dt><dd>${esc(g.bestFor)}</dd></div><div><dt>What you get</dt><dd>${esc(g.hubWorkflow)}</dd></div><div><dt>Representative action</dt><dd>${esc(g.actionSummary)}</dd></div><div><dt>Availability</dt><dd>${esc(g.statusBadge)}</dd></div></dl><span class="service-explore">Explore ${esc(g.title)} ${arrow}</span></a><div class="service-preview-link" style="gap:12px;flex-wrap:wrap"><a href="${demoHrefFor(g)}" style="text-decoration:underline">Open sample demo ↗</a><a href="${ask(g)}" style="text-decoration:underline;color:#7a6015;font-weight:700">Enquire ↗</a></div></article>`;

const directoryCta = () => `<article class="service-directory-cta"><div>${label('TAILORED WALKTHROUGH')}<h3>Want to see the workflows live or locally?</h3><p>Request a walkthrough of any of the seven services — including what is <strong>Live in Power CRM</strong>, what is <strong>Tested locally · walkthrough available</strong> and which external connectors remain <strong>Requires provider setup</strong>.</p></div><div class="actions">${btn('Request a walkthrough', walkthrough)}${btn('Try Sample-data demo', '/dashboard', true)}</div></article>`;

const directory = () => `<section class="service-directory" aria-labelledby="service-directory-heading" data-outcome-tabs><div class="wrap"><div class="section-head"><div>${label('SEVEN SEPARATE APPLICATIONS')}<h2 id="service-directory-heading">Compare all seven services<br><em>at a glance.</em></h2></div><div><p>Each service card lists <strong>Best for</strong>, <strong>What you get</strong>, one representative action and verified availability labels (<strong>Live in Power CRM</strong>, <strong>Tested locally · walkthrough available</strong>, <strong>Requires provider setup</strong>, <strong>Sample-data demo</strong>, <strong>Planned</strong>).</p></div></div><div class="outcome-tab-bar" role="tablist" aria-label="Filter platforms by commercial outcome"><button type="button" role="tab" aria-selected="true" class="outcome-tab-btn active" data-outcome-tab="all">All 7 Services</button><button type="button" role="tab" aria-selected="false" class="outcome-tab-btn" data-outcome-tab="find-win">1. Find &amp; Win</button><button type="button" role="tab" aria-selected="false" class="outcome-tab-btn" data-outcome-tab="manage-retain">2. Manage &amp; Retain</button><button type="button" role="tab" aria-selected="false" class="outcome-tab-btn" data-outcome-tab="deliver-scale">3. Deliver &amp; Scale</button></div><div class="service-directory-grid">${aiGroups.map(serviceCard).join('')}${directoryCta()}</div></div></section>${guidedScenarioDemo()}`;

export const dashboardPage = `<section class="preview-page-intro"><div class="wrap preview-intro-grid"><div>${label('POWER-UP TALENT | SAMPLE-DATA DEMO')}<h1>Sample-data demo<br><em>across all seven services.</em></h1><p>Step through our connected regional growth walkthrough (prospect discovery → meeting recap → milestone billing draft), try the four single-focus scenarios, or explore all seven workspace queues below.</p></div><ul class="preview-hints" aria-label="What you can click in this demo"><li><strong>1. Five guided workflows</strong><span>Walk through regional prospect-to-billing, Communications enquiry handling, Sales quote follow-up, Delivery handover or Power CRM overdue invoice checking.</span></li><li><strong>2. Seven service queues</strong><span>Switch between all 7 platforms, search sample items or filter by status.</span></li><li><strong>3. Request a walkthrough</strong><span>Open Contact with that workflow pre-selected to discuss live or locally tested access.</span></li></ul></div><div class="wrap"><p class="preview-scope"><strong>Sample data disclosure:</strong> All businesses, figures, transcripts, quotes and billing drafts on this page are synthetic sample data. Simulated actions and file handoffs run purely in your browser and never call Companies House, Google Maps, email/telephony providers or live CRM records.</p></div></section>${guidedScenarioDemo()}<div class="dashboard-page-container">${dashboardPreview()}</div><section class="wrap cta cta-signature"><span class="cta-power" aria-hidden="true">${ico('power')}</span><div>${label('WANT A REAL WALKTHROUGH?')}<h2>See these workflows<br>in a regional growth plan.</h2><p>Discuss a regional growth partnership, request a single-platform walkthrough or return to the AI Business Services hub.</p></div><div class="actions">${btn('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership')}${btn('Back to AI Business Services hub', '/platforms', true)}</div></section>`;

function renderLiveBriefingCallout(g) {
  if (!g.liveBriefing) return '';
  const lb = g.liveBriefing;
  const boundaryLine = lb.boundaryNote || 'Local walkthrough workflows and standalone pilots described below are separate from this live Power CRM capability and clearly labelled.';
  return `<section class="wrap section" id="live-power-crm-briefing" aria-labelledby="live-briefing-heading"><div class="live-briefing-card"><div class="live-briefing-head"><span class="platform-status-pill live-pill">${esc(lb.badge)}</span><h2 id="live-briefing-heading">${esc(lb.heading)}</h2><p class="live-briefing-lead">${esc(lb.copy)}</p><div class="actions" style="margin-top:20px">${btn('Sign in to Power CRM', POWER_CRM_URL, true)}</div></div><div class="live-briefing-meta"><p><strong>Where owners run it:</strong> ${esc(lb.accessPath)}</p><p><strong>Verification scope:</strong> ${esc(lb.verificationNote)}</p><p><strong>Product boundary:</strong> ${esc(boundaryLine)}</p></div></div></section>`;
}

function renderMeetingPrepSection(g) {
  if (!g.meetingPrep) return '';
  const mp = g.meetingPrep;
  return `<section class="wrap section" id="meeting-prep" aria-labelledby="meeting-prep-heading"><div class="section-head"><div><span class="platform-status-pill">${esc(mp.badge)}</span><h2 id="meeting-prep-heading">${esc(mp.heading)}</h2></div><p>${esc(mp.copy)}</p></div><div class="bwr-grid">${mp.stages.map(([tagTxt, title, desc], idx) => `<article class="bwr-card${idx === 1 ? ' bwr-mid' : idx === 2 ? ' bwr-result' : ''}"><span>${esc(tagTxt)}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join('')}</div></section>`;
}

function renderShortlistDecisionsSection(g) {
  if (!g.shortlistDecisions) return '';
  const sd = g.shortlistDecisions;
  return `<section class="wrap section" id="client-shortlist-decisions" aria-labelledby="shortlist-decisions-heading"><div class="crm-workspace-card"><span class="platform-status-pill">${esc(sd.badge)}</span><h2 id="shortlist-decisions-heading" style="font-size:26px;margin:6px 0 10px">${esc(sd.heading)}</h2><p>${esc(sd.copy)}</p><ul class="workspace-feature-list">${sd.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></section>`;
}

function renderLeadDiscoverySection(g) {
  if (!g.leadDiscovery) return '';
  const ld = g.leadDiscovery;
  const sr = ld.sampleResult;
  return `<section class="wrap section" id="lead-discovery" aria-labelledby="lead-discovery-heading"><div class="section-head"><div><span class="platform-status-pill">${esc(ld.badge)}</span><h2 id="lead-discovery-heading">${esc(ld.heading)}</h2></div><p>${esc(ld.intro)}</p></div><div class="crm-workspace-card" style="border-top:3px solid var(--gold)"><div class="scenario-meta-row" style="border-top:0;padding-top:0;margin-bottom:18px;border-bottom:1px solid var(--line);padding-bottom:14px"><span><strong>Input 1 · Industry:</strong> ${esc(ld.searchExample.industry)}</span><span><strong>Input 2 · Area:</strong> ${esc(ld.searchExample.area)}</span><span><strong>Mode:</strong> ${esc(ld.searchExample.mode)}</span></div><h3 style="font-size:21px;margin:0 0 8px">${esc(sr.company)}</h3><p style="font-size:14px;margin:0 0 18px"><strong>Google Maps trading location:</strong> ${esc(sr.tradingLocation)}</p><div class="crm-split-grid"><div><h4 style="font-size:15px;margin:0 0 10px;color:var(--ink)">Website check &amp; Companies House legal states</h4><ul class="workspace-feature-list">${sr.websiteStates.map(([state, detail]) => `<li><strong>${esc(state)}:</strong> ${esc(detail)}</li>`).join('')}</ul></div><div><h4 style="font-size:15px;margin:0 0 10px;color:var(--ink)">Companies House officers/PSCs vs Account contacts</h4><ul class="workspace-feature-list">${sr.officersAndPsc.map(o => `<li><span class="mini-status-tag">Companies House statutory record</span><br>${esc(o)}</li>`).join('')}${sr.accountContacts.map(c => `<li><span class="mini-status-tag" style="background:#ecfdf5!important;color:#065f46!important">Synthetic account relationship</span><br>${esc(c)}</li>`).join('')}</ul></div></div><div class="boundary-callout" role="note" style="margin-top:18px"><strong>Trading address vs registered office &amp; review step:</strong> ${esc(ld.branchVsRegisteredNote)} ${esc(sr.reviewStep)}</div></div></section>`;
}

function renderBillingHandoffSection(g) {
  if (!g.billingHandoff) return '';
  const bh = g.billingHandoff;
  return `<section class="wrap section" id="billing-drafts" aria-labelledby="billing-drafts-heading"><div class="section-head"><div><span class="platform-status-pill">${esc(bh.badge)}</span><h2 id="billing-drafts-heading">${esc(bh.heading)}</h2></div><p>${esc(bh.copy)}</p></div><ol class="intel-pipeline-grid grid-4col">${bh.steps.map(([title, desc], idx) => `<li><span class="intel-step-num">${esc(title)}</span><h3>${esc(title.replace(/^\d+\s*·\s*/, ''))}</h3><p>${esc(desc)}</p>${idx === 3 ? '<div class="intel-chip ok">CSV or reviewed JSON handoff</div>' : ''}</li>`).join('')}</ol><div class="boundary-callout" role="note" style="margin-top:22px"><strong>Internal billing draft &amp; CRM link boundary:</strong> ${esc(bh.boundaryNote)}</div></section>`;
}

function renderShortlistEvidenceSection(g) {
  if (!g.shortlistEvidence) return '';
  const se = g.shortlistEvidence;
  return `<section class="wrap section" id="shortlist-evidence" aria-labelledby="shortlist-evidence-heading"><div class="section-head"><div><span class="platform-status-pill">${esc(se.badge)}</span><h2 id="shortlist-evidence-heading">${esc(se.heading)}</h2></div><p>${esc(se.copy)}</p></div><div class="bwr-grid">${se.checks.map(([step, desc], idx) => `<article class="bwr-card${idx === 1 ? ' bwr-mid' : idx === 2 ? ' bwr-result' : ''}"><span>SHORTLIST EVIDENCE STEP 0${idx + 1}</span><h3>${esc(step)}</h3><p>${esc(desc)}</p></article>`).join('')}</div></section>`;
}

function renderWhereItFitsSection(g) {
  if (!g.whereItFits) return '';
  return `<section class="wrap note-band offer-link-band" id="growth-plan-fit"><div>${label('WHERE THIS FITS IN YOUR GROWTH PLAN')}<h2>Connected to your regional growth plan.</h2><p>${esc(g.whereItFits)}</p></div><div class="actions">${btn('See how a partnership works', '/partnerships')}${btn('Discuss your growth plans', '/contact?interest=Regional%20growth%20partnership', true)}</div></section>`;
}

function renderBeforeWorkflowResult(g) {
  if (!g.beforeWorkflowResult) return '';
  const { before, workflow, result } = g.beforeWorkflowResult;
  return `<section class="wrap section bwr-section" aria-labelledby="bwr-heading"><div class="section-head"><div>${label('BEFORE → WORKFLOW → RESULT')}<h2 id="bwr-heading">What changes in your<br><em>working day.</em></h2></div><p>Observable workflow improvement showing how teams move from manual chasing to reviewed, human-controlled execution.</p></div><div class="bwr-grid"><article class="bwr-card"><span>01 · BEFORE</span><h3>The buyer’s problem</h3><p>${esc(before)}</p></article><article class="bwr-card bwr-mid"><span>02 · WORKFLOW</span><h3>How ${esc(g.title)} works</h3><p>${esc(workflow)}</p></article><article class="bwr-card bwr-result"><span>03 · OBSERVABLE RESULT</span><h3>Clearer daily execution</h3><p>${esc(result)}</p></article></div></section>`;
}

function renderSalesIntelligenceDeepDive(g) {
  if (!g.marketIntelligence || !g.prospectIntelligence) return '';
  const radarCard = g.opportunityRadar ? `<article class="crm-workspace-card" id="opportunity-radar" style="margin-top:24px"><span class="platform-status-pill">${esc(g.opportunityRadar.badge)}</span><h3>${esc(g.opportunityRadar.heading)}</h3><ul class="workspace-feature-list">${g.opportunityRadar.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul><div class="in-practice" style="margin-top:18px"><span>${esc(g.opportunityRadar.exampleTitle)}</span><p>${esc(g.opportunityRadar.exampleBody)}</p></div></article>` : '';
  return `<section class="wrap section" id="intelligence-deep-dive" aria-labelledby="intel-deep-heading"><div class="section-head"><div>${label('OPPORTUNITY RADAR, TENDERS &amp; PROSPECT INTELLIGENCE')}<h2 id="intel-deep-heading">Public UK data &amp; dated signals<br><em>under human review.</em></h2></div><p>Alongside Find and research businesses above, Sales &amp; Intelligence covers public UK Planning Data &amp; Find a Tender lookup, Opportunity Radar hiring signals, quote follow-up and won-deal Delivery proposals.</p></div><div class="crm-split-grid"><article class="crm-workspace-card" id="market-intelligence"><span class="platform-status-pill">Public UK Sources</span><h3>${esc(g.marketIntelligence.heading)}</h3><ul class="workspace-feature-list">${g.marketIntelligence.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul><div class="in-practice" style="margin-top:18px"><span>${esc(g.marketIntelligence.exampleTitle)}</span><p>${esc(g.marketIntelligence.exampleBody)}</p></div></article><article class="crm-workspace-card" id="prospect-intelligence"><span class="platform-status-pill">Account Relationships &amp; Fit</span><h3>${esc(g.prospectIntelligence.heading)}</h3><ul class="workspace-feature-list">${g.prospectIntelligence.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul><div class="in-practice" style="margin-top:18px"><span>${esc(g.prospectIntelligence.exampleTitle)}</span><p>${esc(g.prospectIntelligence.exampleBody)}</p></div></article></div>${radarCard}<div style="margin-top:32px">${productScreenshot('actionQueue')}</div></section>`;
}

function renderFeatureInventory(g) {
  if (g.workspaces) {
    return `<section class="service-included-band" aria-labelledby="included-heading"><div class="wrap"><div class="section-head"><div>${label('THREE WORKSPACES · SEPARATE ACCESS BOUNDARIES')}<h2 id="included-heading">Power CRM, standalone Business CRM<br><em>and private Personal CRM.</em></h2></div><p>Each workspace owns distinct workflows and stays clearly separated so personal networks never leak into commercial or recruiter records.</p></div><div class="crm-split-grid grid-3col">${g.workspaces.map(w => `<article class="crm-workspace-card"><span class="platform-status-pill">${esc(w.badge)}</span><h3 style="font-size:20px">${esc(w.name)}</h3><p>${esc(w.summary)}</p><ul class="workspace-feature-list">${w.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></article>`).join('')}</div><div class="boundary-callout" role="note"><strong>Separate access &amp; data boundary:</strong> ${esc(g.boundaryNote)}</div></div></section>`;
  }
  return `<section class="service-included-band" aria-labelledby="included-heading"><div class="wrap"><div class="section-head"><div>${label('CAPABILITIES &amp; WORKFLOWS')}<h2 id="included-heading">What ${esc(g.title)}<br><em>lets your team do.</em></h2></div><p>${esc(g.extra)}</p></div><div class="feature-group-grid">${g.featureGroups.map(([title, desc], idx) => `<article class="feature-group-card"><span>0${idx + 1}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join('')}</div></div></section>${renderSalesIntelligenceDeepDive(g)}`;
}

function renderProblemsAndOffer(g) {
  if (!g.problemsSolved || !g.whatWeOffer) return '';
  return `<section class="wrap section" aria-labelledby="offer-fit-heading"><div class="crm-split-grid"><article class="crm-workspace-card" id="problems-we-solve"><span class="platform-status-pill">Problems we solve</span><h2 id="offer-fit-heading" style="font-size:24px;margin-top:8px">Where work slows down</h2><ul class="workspace-feature-list">${g.problemsSolved.map(item => `<li>${esc(item)}</li>`).join('')}</ul></article><article class="crm-workspace-card" id="what-we-offer"><span class="platform-status-pill">What we offer</span><h2 style="font-size:24px;margin-top:8px">Verified capabilities &amp; outputs</h2><ul class="workspace-feature-list">${g.whatWeOffer.map(item => `<li>${esc(item)}</li>`).join('')}</ul></article></div></section>`;
}

function renderExampleAndAvailability(g) {
  return `<section class="wrap in-dev-section" aria-labelledby="indev-heading"><div class="in-dev-card"><div class="in-dev-intro">${label('EXAMPLE TO SHOW &amp; AVAILABILITY')}<h2 id="indev-heading">In practice &amp;<br><em>verified scope.</em></h2>${g.exampleToShow ? `<div class="in-practice" style="margin-top:16px"><span>EXAMPLE TO SHOW</span><p>${esc(g.exampleToShow)}</p></div>` : ''}<div class="in-practice" style="margin-top:14px"><span>WORKFLOW DETAIL</span><p>${esc(g.practicalExample)}</p></div><p style="margin-top:14px;font-size:13px">See the <a href="/platforms#from-search-to-billing" style="color:#ffe000;text-decoration:underline">5-step search-to-billing route ↗</a> and <a href="/platforms#evidence-to-action" style="color:#ffe000;text-decoration:underline">overdue invoice workflow ↗</a> on the hub.</p></div><div><h3 style="color:#ffffff;font-size:17px;margin:0 0 12px">Availability &amp; boundaries</h3><ul class="in-dev-list"><li><span>${esc(g.statusBadge)}</span><p>${esc(g.whatYouCanTry)}</p></li></ul><details class="mobile-disclosure" open><summary>Requires provider setup &amp; planned items (${g.inDevelopment.length})</summary><ul class="in-dev-list" style="margin-top:12px">${g.inDevelopment.map(item => `<li><span>Requires provider setup / Planned</span><p>${esc(item)}</p></li>`).join('')}</ul></details></div></div></section>`;
}

function servicePage(g, index) {
  const d = previewData[g.id];
  const related = (g.relatedIds || []).map(rid => aiGroups.find(x => x.id === rid)).filter(Boolean);
  const ctaText = g.ctaLabel || 'Request a walkthrough';
  const powerCrmCta = g.powerCrmLinkLabel ? `<a class="text-link" style="color:#ffe000;border-bottom-color:#ffe000" href="${POWER_CRM_URL}" target="_blank" rel="noopener">${esc(g.powerCrmLinkLabel)} ${arrow}</a>` : '';
  return `<section class="service-page-hero"><video autoplay loop muted playsinline preload="metadata" class="hero-video-bg" aria-hidden="true"><source src="assets/videos/ai-hero.mp4" type="video/mp4"></video><div class="video-overlay"></div><div class="wrap"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/platforms">AI Business Services</a><span aria-hidden="true">/</span><span aria-current="page">${esc(g.title)}</span></nav><div class="service-hero-grid"><div>${label('POWER-UP TALENT | ' + upper(g.title))}<h1>${esc(g.title)} — ${g.short}</h1><p>${esc(g.plainBenefit)}</p><div class="actions">${btn(ctaText, ask(g))}${btn('Sample-data demo', demoHrefFor(g), true)}</div><span class="service-hero-note">${esc(g.statusBadge)} · <a href="/platforms" style="color:#ffe000;text-decoration:underline">Back to AI Business Services hub ↗</a>${powerCrmCta ? ' · ' + powerCrmCta : ''}</span></div><aside class="service-outcome" aria-label="Who it is for and what is available"><span class="service-brand-icon">${icon(g, 34)}</span><p>WHO IT’S FOR</p><h2 style="font-size:18px;line-height:1.45">${esc(g.roles)}</h2><p style="margin-top:14px">STATUS &amp; WHAT YOU CAN REVIEW</p><span style="display:block;color:rgba(255,255,255,.88);font-size:13.5px;line-height:1.55">${esc(g.whatYouCanTry)}</span></aside></div><div class="signature-visual-wrap">${signatureVisual(g)}</div></div></section>${g.id === 'delivery' ? renderBillingHandoffSection(g) : ''}${renderLiveBriefingCallout(g)}${renderMeetingPrepSection(g)}${renderLeadDiscoverySection(g)}${renderShortlistEvidenceSection(g)}${renderBeforeWorkflowResult(g)}${renderProblemsAndOffer(g)}${renderFeatureInventory(g)}${renderShortlistDecisionsSection(g)}${g.id === 'crm' ? `<section class="wrap captured-personal"><h2>Personal CRM — its own private workspace.</h2>${productScreenshot('personal')}</section>` : ''}${renderExampleAndAvailability(g)}${renderWhereItFitsSection(g)}<section class="wrap dashboard-feature" id="service-dashboard" aria-labelledby="service-dashboard-heading"><div class="section-head"><div>${label('SAMPLE-DATA DEMO · ' + upper(g.title))}<h2 id="service-dashboard-heading">${d.callout}</h2></div><p>Explore the synthetic sample-data demo for ${esc(g.title)} below, or <a href="/dashboard?service=${g.id}" style="text-decoration:underline;font-weight:700">open the full sample-data demo ↗</a>.</p></div>${dashboardPreview(g.id)}</section><section class="wrap related-services" aria-labelledby="related-heading"><div class="related-head"><div>${label('CONNECTED WORKFLOWS')}<h2 id="related-heading">Related services &amp; hub overview</h2></div><a class="text-link" href="/platforms#from-search-to-billing">Back to AI Business Services hub ↗</a></div><div class="crm-split-grid" style="margin-top:18px">${related.map(o => `<article class="crm-workspace-card"><span class="service-brand-icon">${icon(o, 28)}</span><h3><a href="/${serviceSlugs[o.id]}" style="text-decoration:none;color:inherit">${esc(o.title)} — ${esc(o.short)}</a></h3><p>${esc(o.cardCopy)}</p><p style="margin-top:12px"><a class="text-link" href="/${serviceSlugs[o.id]}">Explore ${esc(o.title)} ↗</a></p></article>`).join('')}</div></section><section class="wrap cta cta-signature"><span class="cta-power" aria-hidden="true">${ico('power')}</span><div>${label('NEXT STEP')}<h2>See ${esc(g.title)}<br>around your workflow.</h2><p>Open our enquiry form with <strong>AI services: ${esc(g.title)}</strong> pre-selected so you can tell us what you want to review or connect to your growth plan.</p></div><div class="actions">${btn(ctaText, ask(g))}${btn('See Growth Partnerships', '/partnerships', true)}</div></section>`;
}

export const servicePages = aiGroups.map((g, i) => [serviceSlugs[g.id], `${g.title} — ${g.short.replace(/\.$/, '')}`, `${g.plainBenefit}`, servicePage(g, i)]);

export function professionalPage(id, html) {
  if (['intelligence', 'platforms'].includes(id)) {
    html = html.replace(/<section class="ai-overview"[\s\S]*?<\/section>/, directory());
  }
  return html;
}

export function professionalShell(html, id) {
  const isPlatformRoute = ['platforms', 'intelligence', ...Object.values(serviceSlugs)].includes(id);
  const isRecruitmentRoute = ['talent', 'partnerships'].includes(id);
  const recruitmentNavigation = `<details class="service-menu recruitment-menu"><summary${isRecruitmentRoute ? ' aria-current="page"' : ''}>Recruitment &amp; Headhunting <span aria-hidden="true" class="chev">⌄</span></summary><div class="service-menu-panel"><a href="/talent"${id === 'talent' ? ' aria-current="page"' : ''}><span>Recruitment &amp; Headhunting</span></a><a href="/partnerships"${id === 'partnerships' ? ' aria-current="page"' : ''}><span>Growth Partnerships</span></a><a href="/contact?path=candidate#candidate-path"><span>Confidential Candidate Register</span></a></div></details>`;
  const serviceNavigation = `<details class="service-menu ai-services-menu"><summary${isPlatformRoute ? ' aria-current="page"' : ''}>AI Business Services <span aria-hidden="true" class="chev">⌄</span></summary><div class="service-menu-panel"><a class="service-menu-overview" href="/platforms">AI Business Services hub (all 7) ↗</a>${aiGroups.map(g => `<a href="/${serviceSlugs[g.id]}"${id === serviceSlugs[g.id] ? ' aria-current="page"' : ''}>${icon(g)}<span>${esc(g.title)}</span></a>`).join('')}<a class="service-menu-overview" href="/dashboard">Sample-data demo ↗</a><a class="service-menu-overview" href="${POWER_CRM_URL}" target="_blank" rel="noopener">Sign in to Power CRM ↗</a></div></details>`;
  const footerPlatforms = `<div><h3>AI Business Services</h3><a href="/platforms">AI Business Services hub</a>${aiGroups.map(g => `<a href="/${serviceSlugs[g.id]}">${esc(g.title)}</a>`).join('')}<a href="/dashboard">Sample-data demo</a></div>`;
  if (id === 'platforms' || id === 'intelligence') html = html.replace('</main>', selectedProductScreens() + '</main>');
  return html.replace(/(<nav id="navigation"[^>]*>)([\s\S]*?)(<\/nav>)/, (_, start, links, end) => start + links
    .replace(/<a\s+(?:aria-current="page" )?href="\/?talent(?:\.html)?">Recruitment &amp; Headhunting<\/a>/, recruitmentNavigation)
    .replace(/<a\s+(?:aria-current="page" )?href="\/?(?:intelligence|platforms)(?:\.html)?">AI (?:Business Services|&amp; Business Platforms)<\/a>/, serviceNavigation) + end)
    .replace('</head>', '<link rel="stylesheet" href="product-screenshots.css?v=1"><link rel="stylesheet" href="professional.css?v=16.0"><script src="dashboard-preview.js?v=16.0" defer></script></head>')
    .replace(/href="styles\.css\?v=[\d.]+"/, 'href="styles.css?v=14.0"')
    .replace(/href="ai-services\.css\?v=[\d.]+"/, 'href="ai-services.css?v=14.0"')
    .replace('src="app.js"', 'src="enquiry-config.js?v=1" defer></script><script src="app.js?v=4"')
    .replace('<h3>Explore</h3>', '<h3>Explore</h3><a href="/check">Territory exclusivity review</a>')
    .replace('<div><h3>Start a conversation</h3>', footerPlatforms + '<div><h3>Start a conversation</h3>');
}
