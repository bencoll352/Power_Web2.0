/* Privacy-safe Umami-compatible campaign attribution for Power-Up Talent */
(function () {
  var CAMPAIGN_KEY = 'pu_campaign_code';
  var EVENTS_KEY = 'pu_umami_events';
  var SENT_SUBMISSIONS_KEY = 'pu_sent_submissions';
  var ALLOW_RE = /^[a-z0-9_-]{3,48}$/i;

  function safeRead(store, key, fallback) {
    try {
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWrite(store, key, value) {
    try {
      store.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getAllowlistedCampaign() {
    var params = new URLSearchParams(window.location.search || '');
    var raw = (params.get('utm_campaign') || params.get('campaign') || '').trim();
    if (raw && ALLOW_RE.test(raw)) {
      safeWrite(window.sessionStorage, CAMPAIGN_KEY, raw);
      return raw;
    }
    var stored = safeRead(window.sessionStorage, CAMPAIGN_KEY, '');
    return stored && ALLOW_RE.test(stored) ? stored : 'unattributed';
  }

  function emitUmamiEvent(eventName, campaignCode, extra) {
    var payload = {
      campaignCode: ALLOW_RE.test(campaignCode) ? campaignCode : 'unattributed',
      path: window.location.pathname || '/',
      attributed: campaignCode !== 'unattributed',
      at: new Date().toISOString()
    };
    if (extra && extra.service) payload.service = String(extra.service).slice(0, 48);
    if (extra && extra.submissionId) payload.submissionId = String(extra.submissionId).slice(0, 48);

    // Never send names, emails, enquiry text, candidate details or CRM record IDs.
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(eventName, payload);
      }
    } catch (_) {}

    var list = safeRead(window.sessionStorage, EVENTS_KEY, []);
    list.push({ event: eventName, payload: payload });
    if (list.length > 50) list = list.slice(-50);
    safeWrite(window.sessionStorage, EVENTS_KEY, list);
  }

  var campaignCode = getAllowlistedCampaign();
  var path = window.location.pathname || '/';
  var params = new URLSearchParams(window.location.search || '');
  if (params.has('utm_campaign') || params.has('campaign')) {
    emitUmamiEvent('campaign_landing', campaignCode);
  }
  if (/^\/(crm|customer-service|communications|sales-intelligence|business-delivery|automation|ai-team|marketing-social-media|platforms|talent|coaching|partnerships)/.test(path)) {
    emitUmamiEvent('service_page_visit', campaignCode, { service: path.replace(/^\//, '') || 'home' });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('enquiry-form');
    if (!form) return;
    var hidden = form.querySelector('input[name="campaignCode"]');
    if (!hidden) {
      hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = 'campaignCode';
      form.appendChild(hidden);
    }
    hidden.value = campaignCode;

    form.addEventListener('submit', function () {
      var nameVal = (form.querySelector('[name="name"]') || {}).value || '';
      var emailVal = (form.querySelector('[name="email"]') || {}).value || '';
      var msgVal = (form.querySelector('[name="message"]') || {}).value || '';
      // Do not record conversion if client validation would reject it.
      if (!nameVal.trim() || !/@/.test(emailVal) || msgVal.trim().length < 10) return;

      var subId = form.getAttribute('data-submission-id') || ('sub_' + Date.now().toString(36));
      form.setAttribute('data-submission-id', subId);
      var sent = safeRead(window.sessionStorage, SENT_SUBMISSIONS_KEY, []);
      if (sent.indexOf(subId) !== -1) return; // Retry deduplication
      sent.push(subId);
      safeWrite(window.sessionStorage, SENT_SUBMISSIONS_KEY, sent);
      emitUmamiEvent('enquiry_accepted', campaignCode, { submissionId: subId });
    });
  });

  window.PowerUpAttribution = {
    getCampaignCode: getAllowlistedCampaign,
    recordAcceptedEnquiry: function (submissionId) {
      if (!submissionId) return false;
      var sent = safeRead(window.sessionStorage, SENT_SUBMISSIONS_KEY, []);
      if (sent.indexOf(submissionId) !== -1) return false;
      sent.push(submissionId);
      safeWrite(window.sessionStorage, SENT_SUBMISSIONS_KEY, sent);
      emitUmamiEvent('enquiry_accepted', getAllowlistedCampaign(), { submissionId: submissionId });
      return true;
    }
  };
})();
