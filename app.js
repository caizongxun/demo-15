/* ==========================================================================
   STERLING & VANCE — Shared Multi-Page Interaction & Motion Controller
   Product #17 (demo15) | Zero External Dependencies | Offline file:// Safe
   ========================================================================== */

(function () {
  'use strict';

  var THEME_KEY = 'sv_theme_v1';
  var VALID_THEMES = ['vellum', 'dusk-linen', 'chambers-night'];
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Cross-Page Persistent Theme Switcher */
  function applyTheme(theme) {
    if (VALID_THEMES.indexOf(theme) === -1) theme = 'vellum';
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-theme-choice') === theme;
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function initThemes() {
    var saved = 'vellum';
    try {
      saved = localStorage.getItem(THEME_KEY) || document.documentElement.getAttribute('data-theme') || 'vellum';
    } catch (e) {}
    applyTheme(saved);
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyTheme(this.getAttribute('data-theme-choice'));
      });
    }
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileNav() {
    var toggle = document.getElementById('svMenuToggle');
    var drawer = document.getElementById('svMobileDrawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 3. Designed Cross-Page View Transitions (HTTP/S) + Parchment Folio Curtain Veil */
  function initPageTransitions() {
    if (!reducedMotion && window.location && window.location.protocol !== 'file:') {
      var vtStyle = document.createElement('style');
      vtStyle.textContent = '@view-transition { navigation: auto; }';
      document.head.appendChild(vtStyle);
    }
    var veil = document.getElementById('svVeil');
    if (!veil || reducedMotion) return;

    window.addEventListener('pageshow', function () {
      veil.classList.remove('is-active');
    });

    var links = document.querySelectorAll('a[data-transition-link]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (ev) {
        var href = this.getAttribute('href');
        if (!href || href.charAt(0) === '#' || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        ev.preventDefault();
        veil.classList.add('is-active');
        window.setTimeout(function () {
          window.location.href = href;
        }, 240);
      });
    }
  }

  /* 4. Hero Book-Plate Gentle Scroll Parallax & Photo Curtain Reveal */
  function initScrollVisuals() {
    var heroFrame = document.getElementById('heroArchFrame');
    if (heroFrame && !reducedMotion) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var shift = Math.min(20, window.scrollY * 0.045);
          heroFrame.style.transform = 'translateY(' + shift.toFixed(1) + 'px)';
          ticking = false;
        });
      }, { passive: true });
    }

    var photos = document.querySelectorAll('.photo-card');
    if (photos.length && 'IntersectionObserver' in window) {
      var po = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            po.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18 });
      for (var i = 0; i < photos.length; i++) po.observe(photos[i]);
    } else {
      for (var j = 0; j < photos.length; j++) photos[j].classList.add('is-visible');
    }
  }

  /* 5. Scroll-Driven Folio Margin Illumination & Vertical Brass Bookmark */
  function initFolioReveal() {
    var clauses = document.querySelectorAll('[data-folio-clause]');
    if (!clauses.length) return;
    var pill = document.getElementById('bookmarkPill');
    var steps = document.querySelectorAll('[data-bookmark-step]');

    function updateFolio() {
      var vh = window.innerHeight || 800;
      var activeIdx = 0;
      for (var i = 0; i < clauses.length; i++) {
        var rect = clauses[i].getBoundingClientRect();
        if (rect.top < vh * 0.84) {
          clauses[i].classList.add('is-illuminated');
          activeIdx = i;
        }
      }
      if (pill) {
        pill.style.transform = 'translateY(' + (activeIdx * 34) + 'px)';
      }
      for (var s = 0; s < steps.length; s++) {
        steps[s].classList.toggle('is-active', s === activeIdx);
      }
    }

    updateFolio();
    window.addEventListener('scroll', updateFolio, { passive: true });
  }

  /* 6. Practice Areas Animated Category Tabs & Precedent Accordion (practices.html) */
  function initPracticeTabs() {
    var tabs = document.querySelectorAll('[data-practice-tab]');
    var items = document.querySelectorAll('[data-practice-category]');
    var countEl = document.getElementById('practiceCountLabel');
    if (!tabs.length || !items.length) return;

    function selectCategory(cat) {
      var visible = 0;
      for (var i = 0; i < tabs.length; i++) {
        var isSel = tabs[i].getAttribute('data-practice-tab') === cat;
        tabs[i].setAttribute('aria-selected', isSel ? 'true' : 'false');
      }
      for (var j = 0; j < items.length; j++) {
        var match = cat === 'all' || items[j].getAttribute('data-practice-category') === cat;
        items[j].hidden = !match;
        if (match) visible++;
      }
      if (countEl) {
        countEl.textContent = 'Showing ' + visible + ' advisory ' + (visible === 1 ? 'practice' : 'practices');
      }
    }

    for (var k = 0; k < tabs.length; k++) {
      tabs[k].addEventListener('click', function () {
        selectCategory(this.getAttribute('data-practice-tab'));
      });
    }
    selectCategory('all');
  }

  function initAccordions() {
    var triggers = document.querySelectorAll('[data-accordion-trigger]');
    if (!triggers.length) return;
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var expanded = this.getAttribute('aria-expanded') === 'true';
        var panelId = this.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) panel.hidden = expanded;
      });
    }
  }

  /* 7. Interactive Legal Matter & Retainer Scope Estimator (counsel.html) */
  function initRetainerEstimator() {
    var root = document.getElementById('retainerEstimator');
    if (!root) return;

    var state = {
      track: 'private-client',
      tier: 'standard',
      jurisdictions: 2,
      weeks: 8
    };

    var TRACK_BASE = {
      'private-client': { low: 18500, high: 29000, partner: 42, counsel: 34, assoc: 24, label: 'Private Client & Trusts' },
      'cross-border-ma': { low: 34000, high: 52000, partner: 36, counsel: 34, assoc: 30, label: 'Cross-Border M&A' },
      'dispute': { low: 28000, high: 46000, partner: 46, counsel: 32, assoc: 22, label: 'Dispute Resolution' },
      'regulatory': { low: 21000, high: 33000, partner: 32, counsel: 40, assoc: 28, label: 'Regulatory & ESG' }
    };

    var TIER_MULT = {
      'advisory': 0.78,
      'standard': 1.0,
      'complex': 1.42
    };

    var jurSlider = document.getElementById('estJurisdictions');
    var weeksSlider = document.getElementById('estWeeks');
    var jurReadout = document.getElementById('estJurisdictionsVal');
    var weeksReadout = document.getElementById('estWeeksVal');
    var feeOut = document.getElementById('estFeeRange');
    var teamOut = document.getElementById('estTeamSummary');
    var barPartner = document.getElementById('svgBarPartner');
    var barCounsel = document.getElementById('svgBarCounsel');
    var barAssoc = document.getElementById('svgBarAssoc');
    var mixPartnerTxt = document.getElementById('mixPartnerPct');
    var mixCounselTxt = document.getElementById('mixCounselPct');
    var mixAssocTxt = document.getElementById('mixAssocPct');

    function fmtGBP(n) {
      var rounded = Math.round(n / 500) * 500;
      return '£' + rounded.toLocaleString('en-GB');
    }

    function recalc() {
      var cfg = TRACK_BASE[state.track] || TRACK_BASE['private-client'];
      var mult = TIER_MULT[state.tier] || 1.0;
      var jurFactor = 1 + (state.jurisdictions - 1) * 0.22;
      var urgencyFactor = state.weeks <= 4 ? 1.18 : (state.weeks >= 14 ? 0.94 : 1.0);

      var low = cfg.low * mult * jurFactor * urgencyFactor;
      var high = cfg.high * mult * jurFactor * urgencyFactor;

      if (jurReadout) jurReadout.textContent = state.jurisdictions + (state.jurisdictions === 1 ? ' jurisdiction' : ' jurisdictions');
      if (weeksReadout) weeksReadout.textContent = state.weeks + ' weeks';
      if (feeOut) feeOut.textContent = fmtGBP(low) + ' – ' + fmtGBP(high);
      if (teamOut) teamOut.textContent = cfg.label + ' · ' + state.weeks + '-week phased mandate';

      var pPct = cfg.partner + (state.tier === 'complex' ? 4 : 0);
      var cPct = cfg.counsel;
      var aPct = 100 - pPct - cPct;

      var totalW = 300;
      var wP = Math.round((pPct / 100) * totalW);
      var wC = Math.round((cPct / 100) * totalW);
      var wA = totalW - wP - wC;

      if (barPartner) { barPartner.setAttribute('x', '0'); barPartner.setAttribute('width', String(wP)); }
      if (barCounsel) { barCounsel.setAttribute('x', String(wP)); barCounsel.setAttribute('width', String(wC)); }
      if (barAssoc) { barAssoc.setAttribute('x', String(wP + wC)); barAssoc.setAttribute('width', String(wA)); }

      if (mixPartnerTxt) mixPartnerTxt.textContent = pPct + '%';
      if (mixCounselTxt) mixCounselTxt.textContent = cPct + '%';
      if (mixAssocTxt) mixAssocTxt.textContent = aPct + '%';
    }

    var trackBtns = root.querySelectorAll('[data-est-track]');
    for (var i = 0; i < trackBtns.length; i++) {
      trackBtns[i].addEventListener('click', function () {
        state.track = this.getAttribute('data-est-track');
        for (var j = 0; j < trackBtns.length; j++) {
          trackBtns[j].setAttribute('aria-pressed', trackBtns[j] === this ? 'true' : 'false');
        }
        recalc();
      });
    }

    var tierBtns = root.querySelectorAll('[data-est-tier]');
    for (var m = 0; m < tierBtns.length; m++) {
      tierBtns[m].addEventListener('click', function () {
        state.tier = this.getAttribute('data-est-tier');
        for (var n = 0; n < tierBtns.length; n++) {
          tierBtns[n].setAttribute('aria-pressed', tierBtns[n] === this ? 'true' : 'false');
        }
        recalc();
      });
    }

    if (jurSlider) {
      jurSlider.addEventListener('input', function () {
        state.jurisdictions = parseInt(this.value, 10) || 1;
        recalc();
      });
    }
    if (weeksSlider) {
      weeksSlider.addEventListener('input', function () {
        state.weeks = parseInt(this.value, 10) || 8;
        recalc();
      });
    }

    recalc();
  }

  /* 8. Confidential Consultation Intake Form (counsel.html) */
  function initIntakeForm() {
    var form = document.getElementById('confidentialIntakeForm');
    var status = document.getElementById('intakeStatus');
    if (!form || !status) return;

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('clientName') || {}).value || '';
      var email = (document.getElementById('clientEmail') || {}).value || '';
      var matter = (document.getElementById('clientMatter') || {}).value || '';
      var consent = (document.getElementById('conflictCheck') || {}).checked;

      if (!name.trim() || !email.trim() || email.indexOf('@') === -1 || !consent) {
        status.hidden = false;
        status.textContent = 'Please provide your name, a valid work email, and confirm the preliminary conflict-check notice.';
        return;
      }

      var refCode = 'SV-' + String(Math.floor(1040 + Math.random() * 8900));
      status.hidden = false;
      status.textContent = 'Inquiry ' + refCode + ' received for ' + name.trim() + ' (' + matter + '). A senior partner in London or New York will respond confidentially within one business day.';
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemes();
    initMobileNav();
    initPageTransitions();
    initScrollVisuals();
    initFolioReveal();
    initPracticeTabs();
    initAccordions();
    initRetainerEstimator();
    initIntakeForm();
  });
})();
