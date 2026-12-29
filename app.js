/* ==========================================================================
 * akhror.me V9 — Flowing Pixel / Sand-Grain WebGL, Layered Liquid Glass,
 * Unclipped Claude Dodecagons, British Council Shields & Canonical Cert PDFs
 * Reads window.SITE_DATA directly (100% file:// + strict CSP safe).
 * ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SITE_DATA;
  if (!DATA) return;

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var liveStatus = document.getElementById("live-status");

  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    requestAnimationFrame(function () { liveStatus.textContent = msg; });
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function lucideImg(name, size, extraClass) {
    var s = size || 16;
    return '<img class="lucide' + (extraClass ? " " + extraClass : "") + '" src="assets/icons/' + esc(name) + '.svg" width="' + s + '" height="' + s + '" alt="" aria-hidden="true" />';
  }

  /* ------------------------------------------------------------------------
   * 1. Dynamic Future-Proof Formulas (Exact Calendar Age + Academic Year)
   * ------------------------------------------------------------------------ */
  function computeAge(birthIso, refDate) {
    var parts = birthIso.split("-");
    var by = parseInt(parts[0], 10);
    var bm = parseInt(parts[1], 10);
    var bd = parseInt(parts[2], 10);
    var now = refDate || new Date();
    var age = now.getUTCFullYear() - by;
    var m = now.getUTCMonth() + 1;
    var d = now.getUTCDate();
    if (m < bm || (m === bm && d < bd)) age -= 1;
    return age;
  }
  window.__computeAge = computeAge;

  function computeAcademicYear(startIso, endIso, refDate) {
    var start = new Date(startIso + "T00:00:00Z");
    var end = new Date(endIso + "T00:00:00Z");
    var now = refDate || new Date();
    if (now >= end) return "Alumni";
    var years = Math.floor((now - start) / (365.2425 * 86400000)) + 1;
    return "Year " + Math.max(1, Math.min(4, years));
  }

  /* ------------------------------------------------------------------------
   * 2. Real CC0 UI Sound Engine (romainsimon/uisfx CC0 1.0 MP3 cues)
   * ------------------------------------------------------------------------ */
  var SOUND_KEY = "akhror-v9-sound";
  var soundEnabled = false;
  try { soundEnabled = window.localStorage.getItem(SOUND_KEY) === "on"; } catch (e) {}

  var SFX_FILES = {
    click:   "assets/audio/click.mp3",
    toggle:  "assets/audio/toggle.mp3",
    confirm: "assets/audio/confirm.mp3",
    theme:   "assets/audio/theme.mp3"
  };
  var sfxPool = {};

  function preloadSfx() {
    Object.keys(SFX_FILES).forEach(function (k) {
      if (sfxPool[k]) return;
      try {
        var a = new Audio(SFX_FILES[k]);
        a.preload = "auto";
        a.volume = k === "theme" ? 0.11 : 0.09;
        sfxPool[k] = a;
      } catch (e) {}
    });
  }

  function playSfx(name) {
    if (!soundEnabled || reducedMotion.matches) return;
    preloadSfx();
    var src = sfxPool[name];
    if (!src) return;
    try {
      var inst = src.cloneNode();
      inst.volume = name === "theme" ? 0.11 : 0.09;
      var p = inst.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } catch (e) {}
  }

  var soundToggle = document.getElementById("sound-toggle");
  function syncSoundBtn() {
    if (!soundToggle) return;
    soundToggle.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
    soundToggle.setAttribute("aria-label", soundEnabled ? "Mute UI sounds" : "Enable subtle UI sounds");
  }
  syncSoundBtn();
  if (soundToggle) {
    soundToggle.addEventListener("click", function () {
      soundEnabled = !soundEnabled;
      try { window.localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off"); } catch (e) {}
      syncSoundBtn();
      if (soundEnabled) {
        preloadSfx();
        playSfx("toggle");
        announce("UI sound enabled");
      } else {
        announce("UI sound muted");
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Flowing Pixel / Sand-Grain & Bayer-Dithered Contour WebGL Field
   * ------------------------------------------------------------------------ */
  var SAND_PALETTES = {
    light: { bg: "#ffffff", mid: "#d8dde6", hi: "#a6b0c2" },
    dark:  { bg: "#0b0b0c", mid: "#2a303a", hi: "#7e8a9e" }
  };
  var SAND_STRENGTH = { light: 0.36, dark: 0.48 };

  var activeTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  var sandCtrl = null;
  var sandCanvas = document.getElementById("sand-canvas");
  if (sandCanvas && typeof window.createSandGrainField === "function") {
    sandCtrl = window.createSandGrainField(sandCanvas, {
      palette: SAND_PALETTES[activeTheme],
      strength: SAND_STRENGTH[activeTheme],
      cellPx: 3.4,
      dprCap: 1.5,
      respectReducedMotion: true
    });
  }
  window.__sandActive = Boolean(sandCtrl);

  /* ------------------------------------------------------------------------
   * 4. Official Brand Asset Helpers, Unclipped Dodecagons & BC Shields
   * ------------------------------------------------------------------------ */
  var SOCIAL_LABELS = {
    github:   { fileDark: "assets/brand-github-dark.svg", fileLight: "assets/brand-github-light.svg", w: 15, h: 15 },
    linkedin: { file: "assets/brand-linkedin.svg", w: 15, h: 15 },
    x:        { fileDark: "assets/brand-x-dark.svg", fileLight: "assets/brand-x-light.svg", w: 14, h: 14 },
    telegram: { file: "assets/brand-telegram.svg", w: 15, h: 15 }
  };

  function socialIconHtml(id) {
    var meta = SOCIAL_LABELS[id];
    if (!meta) return "";
    if (meta.file) {
      return '<img class="brand-icon" src="' + meta.file + '" width="' + meta.w + '" height="' + meta.h + '" alt="" aria-hidden="true" />';
    }
    return '<img class="brand-icon logo-dark" src="' + meta.fileDark + '" width="' + meta.w + '" height="' + meta.h + '" alt="" aria-hidden="true" />' +
           '<img class="brand-icon logo-light" src="' + meta.fileLight + '" width="' + meta.w + '" height="' + meta.h + '" alt="" aria-hidden="true" />';
  }

  function arrowSwap() {
    return '<span class="arrow-swap" aria-hidden="true">' +
      '<span class="arrow-swap__a">' + lucideImg("arrow-up-right", 12) + '</span>' +
      '<span class="arrow-swap__b">' + lucideImg("arrow-up-right", 12) + '</span>' +
    '</span>';
  }

  function dodecagonSvg(fillColor, kind) {
    var inner = "";
    if (kind === "code-gear") {
      inner = '<circle cx="48" cy="48" r="16" fill="none" stroke="#141413" stroke-width="1.9" stroke-dasharray="3 3"/>' +
              '<text x="48" y="53" text-anchor="middle" font-family="Geist Mono, monospace" font-size="13.5" font-weight="500" fill="#141413">&lt;/&gt;</text>';
    } else if (kind === "browser-code") {
      inner = '<rect x="31" y="34" width="34" height="27" rx="5" fill="none" stroke="#141413" stroke-width="1.9"/>' +
              '<line x1="31" y1="42" x2="65" y2="42" stroke="#141413" stroke-width="1.5"/>' +
              '<circle cx="36" cy="38" r="1.2" fill="#141413"/>' +
              '<circle cx="40.5" cy="38" r="1.2" fill="#141413"/>' +
              '<text x="48" y="55" text-anchor="middle" font-family="Geist Mono, monospace" font-size="10.5" font-weight="500" fill="#141413">&lt;/&gt;</text>';
    } else {
      inner = '<rect x="33" y="36" width="30" height="21" rx="8" fill="none" stroke="#141413" stroke-width="1.9"/>' +
              '<line x1="40" y1="44" x2="56" y2="44" stroke="#141413" stroke-width="1.7" stroke-linecap="round"/>' +
              '<line x1="40" y1="49.5" x2="51" y2="49.5" stroke="#141413" stroke-width="1.7" stroke-linecap="round"/>';
    }
    return '<svg class="cert-cover__dodecagon" viewBox="0 0 96 96" aria-hidden="true"><polygon fill="' + fillColor + '" points="48,4 70,10 86,26 92,48 86,70 70,86 48,92 26,86 10,70 4,48 10,26 26,10"/>' + inner + '</svg>';
  }

  function bcShieldSvg(color, score, cls) {
    return '<svg class="' + (cls || "cert-cover__shield") + '" viewBox="0 0 64 74" aria-hidden="true">' +
      '<path d="M32 3 L59 13 V36 C59 53 47 64 32 71 C17 64 5 53 5 36 V13 Z" fill="' + esc(color) + '"/>' +
      '<text x="32" y="42" text-anchor="middle" font-family="Geist, system-ui, sans-serif" font-size="19" font-weight="600" fill="#ffffff">' + esc(score) + '</text>' +
    '</svg>';
  }

  function certBrandIcon(style, size) {
    var s = size || 18;
    if (style === "bc-core" || style === "bc-speaking" || style === "bc") {
      return '<svg class="brand-icon--bc" viewBox="0 0 31.3 31.3" width="' + s + '" height="' + s + '" aria-hidden="true">' +
        '<circle cx="7.4" cy="7.4" r="7.4"/><circle cx="23.9" cy="7.4" r="7.4"/>' +
        '<circle cx="7.4" cy="23.9" r="7.4"/><circle cx="23.9" cy="23.9" r="7.4"/>' +
      '</svg>';
    }
    if (style === "github") return socialIconHtml("github");
    if (style === "swift") return '<img class="brand-swift" src="assets/swift.svg" width="' + s + '" height="' + s + '" alt="" aria-hidden="true" />';
    if (style === "claude-sage" || style === "claude-code-101" || style === "anthropic") return '<img src="assets/claude-code.svg" width="' + s + '" height="' + s + '" alt="" aria-hidden="true" />';
    return '<img src="assets/claude.svg" width="' + s + '" height="' + s + '" alt="" aria-hidden="true" />';
  }

  /* ------------------------------------------------------------------------
   * 5. Render Dynamic Content from window.SITE_DATA
   * ------------------------------------------------------------------------ */
  var nowDate = new Date();
  var age = computeAge(DATA.profile.birthDate, nowDate);
  var birthYear = DATA.profile.birthDate.slice(0, 4);
  var activeBuilds = DATA.systems.filter(function (s) { return s.active; }).length;
  var acadYear = computeAcademicYear(DATA.focus.education.startDate, DATA.focus.education.endDate, nowDate);
  var earnedCerts = DATA.certificates.filter(function (c) { return c.status === "earned"; }).length;
  var upcomingCerts = DATA.certificates.filter(function (c) { return c.status === "upcoming"; }).length;

  document.getElementById("hero-location").textContent = DATA.profile.location;
  document.getElementById("hero-title").textContent = DATA.profile.name;
  document.getElementById("hero-lead").textContent = DATA.profile.role;
  document.getElementById("hero-meta").textContent =
    "Born " + birthYear + " · " + age + " y.o. · " + DATA.profile.languagesLabel + " · " + activeBuilds + " active builds";

  var socialHtml = DATA.profile.socials.map(function (s) {
    if (s.iconOnly) {
      return '<a class="action-link action-link--icon ext-link" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.ariaLabel || s.label) + '">' + socialIconHtml(s.id) + '<span class="sr-only">' + esc(s.label) + '</span></a>';
    }
    return '<a class="action-link ext-link" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + socialIconHtml(s.id) + '<span>' + esc(s.label) + '</span>' + arrowSwap() + '</a>';
  }).join("");
  document.getElementById("hero-socials").innerHTML = socialHtml;
  document.getElementById("footer-links").innerHTML = socialHtml;

  // Focus — Light theme keeps AUT & ASU 100% untouched; Dark theme shows original colors in pearl rounded-square badges!
  var w = DATA.focus.work;
  var ed = DATA.focus.education;
  document.getElementById("focus-body").innerHTML =
    '<article class="ledger-item ledger-item--first">' +
      '<header class="ledger-item__head">' +
        '<div class="entity-title">' +
          '<span class="edu-tile icon-react" aria-hidden="true">' +
            '<img class="logo-dark" src="assets/inexbrand-dark.svg" width="26" height="22" alt="" />' +
            '<img class="logo-light" src="assets/inexbrand-light.svg" width="26" height="22" alt="" />' +
          '</span>' +
          '<div><h3 class="ledger-item__title">' + esc(w.org) + '</h3><p class="ledger-item__role">' + esc(w.role) + '</p></div>' +
        '</div>' +
        '<p class="ledger-item__meta mono tabular">' + esc(w.period) + '</p>' +
      '</header>' +
      '<p class="ledger-item__prose">' + esc(w.summary) + '</p>' +
      '<div class="ledger-item__links mono">' +
        '<a class="inline-link ext-link" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<img class="logo-dark" src="assets/inexbrand-dark.svg" width="15" height="13" alt="" aria-hidden="true" />' +
          '<img class="logo-light" src="assets/inexbrand-light.svg" width="15" height="13" alt="" aria-hidden="true" />' +
          '<span>' + esc(w.linkLabel) + '</span>' + arrowSwap() +
        '</a>' +
      '</div>' +
    '</article>' +
    '<article class="ledger-item">' +
      '<header class="ledger-item__head">' +
        '<div class="edu-header">' +
          '<span class="edu-pair" aria-hidden="true">' +
            '<span class="edu-tile edu-tile--aut edu-tile--badge icon-react"><img src="assets/aut-light.svg" width="19" height="24" alt="" /></span>' +
            '<span class="edu-pair__sep">×</span>' +
            '<span class="edu-tile edu-tile--asu edu-tile--badge icon-react"><img src="assets/asu-light.svg" width="116" height="22" alt="" /></span>' +
          '</span>' +
          '<div><h3 class="ledger-item__title">' + esc(ed.org) + '</h3><p class="ledger-item__role">' + esc(ed.degree) + ' (' + esc(acadYear) + ')</p></div>' +
        '</div>' +
        '<p class="ledger-item__meta mono tabular">' + esc(ed.periodLabel) + '</p>' +
      '</header>' +
      '<p class="ledger-item__prose">' + esc(ed.summary) + '</p>' +
      '<div class="ledger-item__links mono">' +
        '<a class="inline-link ext-link" href="' + esc(ed.autUrl) + '" target="_blank" rel="noopener noreferrer"><span>aut-edu.uz</span>' + arrowSwap() + '</a>' +
        '<a class="inline-link ext-link" href="' + esc(ed.asuUrl) + '" target="_blank" rel="noopener noreferrer"><span>asu.edu</span>' + arrowSwap() + '</a>' +
        '<span class="edu-mail">' + esc(ed.academicEmail) + '</span>' +
      '</div>' +
    '</article>';

  // Systems
  document.getElementById("systems-list").innerHTML = DATA.systems.map(function (sys, idx) {
    var iconMarkup = sys.iconType === "img"
      ? '<img class="entity-icon squircle icon-react" src="' + esc(sys.iconSrc) + '" width="24" height="24" alt="" aria-hidden="true" />'
      : '<span class="glyph-tile icon-react" aria-hidden="true">' + lucideImg(sys.iconId, 16) + '</span>';
    var linkBlock = sys.linkUrl
      ? '<div class="system-row__meta mono">' +
          (sys.linkPrefix ? '<span>' + esc(sys.linkPrefix) + '</span>' : '') +
          '<a class="inline-link ext-link" href="' + esc(sys.linkUrl) + '" target="_blank" rel="noopener noreferrer">' +
          socialIconHtml("github") + '<span>' + esc(sys.linkLabel) + '</span>' + arrowSwap() + '</a>' +
        '</div>'
      : '';
    return '<article class="system-row">' +
      '<button type="button" class="system-row__trigger" aria-expanded="false" aria-controls="system-panel-' + idx + '" id="system-btn-' + idx + '">' +
        '<span class="system-row__main">' + iconMarkup +
          '<span class="system-row__title">' + esc(sys.title) + '</span>' +
          '<span class="system-row__badge mono">' + esc(sys.badge) + '</span>' +
        '</span>' +
        '<span class="system-row__summary">' + esc(sys.summary) + '</span>' +
        '<span class="system-row__toggle" aria-hidden="true">' + lucideImg("plus", 15) + '</span>' +
      '</button>' +
      '<div class="system-row__drawer" id="system-panel-' + idx + '" role="region" aria-labelledby="system-btn-' + idx + '" hidden>' +
        '<div class="system-row__drawer-inner"><p class="system-row__detail">' + esc(sys.detail) + '</p>' + linkBlock + '</div>' +
      '</div>' +
    '</article>';
  }).join("");

  // Experience + Official Odoo logo callout
  var exp = DATA.experience;
  document.getElementById("experience-body").innerHTML =
    '<p class="section-lead tabular">' + esc(exp.lead) + '</p>' +
    '<div class="rollout-table" role="list" aria-label="SMB rollout history">' +
      exp.rows.map(function (r) {
        return '<div class="rollout-row" role="listitem">' +
          '<span class="rollout-row__sector"><span class="cat-tile icon-react" aria-hidden="true">' + lucideImg(r.icon, 16) + '</span><span>' + esc(r.sector) + '</span></span>' +
          '<span class="rollout-row__scope">' + esc(r.scope) + '</span>' +
          '<span class="rollout-row__count mono tabular">' + esc(r.count) + '</span>' +
        '</div>';
      }).join("") +
    '</div>' +
    '<div class="odoo-callout">' +
      '<img class="odoo-logo logo-dark" src="assets/odoo-dark.svg" alt="Odoo" width="48" height="16" />' +
      '<img class="odoo-logo logo-light" src="assets/odoo-light.svg" alt="Odoo" width="48" height="16" />' +
      '<span class="odoo-callout__text">' + esc(exp.odooNote) + '</span>' +
    '</div>' +
    '<p class="pipeline mono" aria-label="Delivery methodology">' +
      exp.pipeline.map(function (step) { return '<span>' + esc(step) + '</span>'; }).join('<span aria-hidden="true"> → </span>') +
    '</p>' +
    '<p class="section-footnote">' + esc(exp.footnote) + '</p>';

  // Certificates
  var certs = DATA.certificates;
  var counts = {
    all: certs.length,
    earned: earnedCerts,
    upcoming: upcomingCerts,
    ai: certs.filter(function (c) { return c.category === "ai"; }).length,
    languages: certs.filter(function (c) { return c.category === "languages"; }).length
  };
  var certFilterBar = document.getElementById("cert-filter");
  certFilterBar.insertAdjacentHTML("beforeend", [
    { key: "all", label: "All", count: counts.all },
    { key: "earned", label: "Earned", count: counts.earned },
    { key: "upcoming", label: "Upcoming", count: counts.upcoming },
    { key: "ai", label: "AI", count: counts.ai },
    { key: "languages", label: "Languages", count: counts.languages }
  ].map(function (f, i) {
    return '<button type="button" class="cert-filter__btn mono' + (i === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (i === 0 ? "true" : "false") + '" data-cert-filter="' + f.key + '">' + esc(f.label) + ' <span class="tabular">(' + f.count + ')</span></button>';
  }).join(""));

  var certGrid = document.getElementById("cert-grid");
  certGrid.setAttribute("data-active-filter", "all");
  certGrid.innerHTML = certs.map(function (c) {
    var med = "";
    if (c.style === "claude-terracotta") med = dodecagonSvg("#e8cbb9", "speech");
    else if (c.style === "claude-sage") med = dodecagonSvg("#c1d1ca", "code-gear");
    else if (c.style === "claude-code-101") med = dodecagonSvg("#e8cbb9", "browser-code");
    else if (c.shieldColor) med = bcShieldSvg(c.shieldColor, c.coverValue, "cert-cover__shield");

    var badgeBg = c.badgeImage
      ? '<img class="cert-cover__badge-bg" src="' + esc(c.badgeImage) + '" alt="" aria-hidden="true" /><span class="cert-cover__frost" aria-hidden="true"></span>'
      : (c.status === "upcoming" ? '<span class="cert-cover__frost" aria-hidden="true"></span>' : "");

    var subText = c.status === "upcoming"
      ? esc(c.score)
      : (c.credentialId ? esc(c.issuer.split("·")[0].trim()) + " · " + esc(c.credentialId.slice(0, 12)) : esc(c.issuer.split("·")[0].trim()) + " · " + esc(c.score));
    var cls = "cert-card" + (c.status === "upcoming" ? " cert-card--upcoming" : "");
    var tagCls = "mono cert-cover__tag" + (c.status === "upcoming" ? " cert-cover__tag--upcoming" : "");
    return '<button type="button" class="' + cls + '" data-cert-id="' + esc(c.id) + '" data-status="' + esc(c.status) + '" data-category="' + esc(c.category) + '" aria-label="Preview ' + esc(c.title) + '">' +
      '<div class="cert-cover cert-cover--' + esc(c.style) + ' squircle">' +
        badgeBg +
        med +
        '<div class="cert-cover__top">' + certBrandIcon(c.style, 18) + '<span class="' + tagCls + '">' + esc(c.coverTag) + '</span></div>' +
        '<p class="cert-cover__score tabular">' + esc(c.coverValue) + '</p>' +
        '<p class="cert-cover__mini mono">' + esc(c.coverNote) + '</p>' +
      '</div>' +
      '<div class="cert-card__meta">' +
        '<span class="cert-card__title">' + esc(c.title) + '</span>' +
        '<span class="cert-card__sub mono tabular">' + subText + '</span>' +
      '</div>' +
    '</button>';
  }).join("");

  document.getElementById("creds-list").innerHTML =
    '<div class="creds-row"><dt class="mono">Languages</dt><dd>' + esc(DATA.background.languages) + '</dd></div>' +
    '<div class="creds-row"><dt class="mono">Principles</dt><dd><ol class="principles-list mono tabular">' +
      DATA.background.principles.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") +
    '</ol></dd></div>';
  document.getElementById("background-note").textContent = DATA.background.note;
  document.getElementById("footer-copy").textContent =
    "© " + nowDate.getFullYear() + " " + DATA.profile.name + " · " + DATA.profile.location;

  /* ------------------------------------------------------------------------
   * 6. Sculptural Multi-Harmonic Liquid-Wave Curtain Theme Flip
   * ------------------------------------------------------------------------ */
  var THEME_KEY = "akhror-v9-theme";
  var themeToggle = document.getElementById("theme-toggle");
  var waveGlint = document.getElementById("theme-wave-glint");

  function setThemeDom(mode) {
    root.setAttribute("data-theme", mode);
    root.setAttribute("data-mood", mode === "dark" ? "graphite" : "alabaster");
    try { window.localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    if (themeToggle) {
      var dark = mode === "dark";
      themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
      themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#0b0b0c" : "#ffffff");
    if (sandCtrl) sandCtrl.setPalette(SAND_PALETTES[mode], SAND_STRENGTH[mode]);
  }

  setThemeDom(activeTheme);

  function buildLiquidCurtainFrames(toDark) {
    var steps = 24;
    var frames = [];
    for (var s = 0; s <= steps; s++) {
      var p = s / steps;
      var ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var base = -28 + ease * 160;
      var pts = [];
      var segs = 36;
      for (var i = 0; i <= segs; i++) {
        var yNorm = i / segs;
        var yPct = yNorm * 100;
        var wave = Math.sin(yNorm * Math.PI * 2.8 + p * 5.0) * 6.5 +
                   Math.sin(yNorm * Math.PI * 5.2 - p * 3.2) * 2.6;
        var skew = (toDark ? (1 - yNorm) : yNorm) * 18;
        var xPct = base + skew + wave * Math.sin(p * Math.PI);
        pts.push(xPct.toFixed(2) + "% " + yPct.toFixed(2) + "%");
      }
      pts.push("-32% 100%", "-32% 0%");
      frames.push("polygon(" + pts.join(", ") + ")");
    }
    return frames;
  }

  function sweepGlint() {
    if (!waveGlint || reducedMotion.matches) return;
    waveGlint.animate(
      [
        { transform: "translate3d(-75%, 0, 0)", opacity: 0 },
        { transform: "translate3d(0%, 0, 0)", opacity: 1, offset: 0.45 },
        { transform: "translate3d(85%, 0, 0)", opacity: 0 }
      ],
      { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }

  function toggleThemeLiquid() {
    var next = activeTheme === "dark" ? "light" : "dark";
    playSfx("theme");
    if (sandCtrl) sandCtrl.pulse(0.5, 0.5);
    if (!document.startViewTransition || reducedMotion.matches) {
      activeTheme = next;
      setThemeDom(next);
      announce("Theme set to " + next);
      return;
    }
    var frames = buildLiquidCurtainFrames(next === "dark").map(function (cp) { return { clipPath: cp }; });
    sweepGlint();
    var vt = document.startViewTransition(function () {
      activeTheme = next;
      setThemeDom(next);
    });
    vt.ready.then(function () {
      root.animate(frames, {
        duration: 740,
        easing: "linear",
        pseudoElement: "::view-transition-new(root)"
      });
    }).catch(function () {});
    announce("Theme set to " + next);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () { toggleThemeLiquid(); });
  }

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented) return;
    if (event.key === "Escape" && certModal && !certModal.hidden) { closeCertModal(); return; }
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (event.target && event.target.isContentEditable)) return;
    if (event.key === "t" || event.key === "T") {
      event.preventDefault();
      toggleThemeLiquid();
    }
  });

  /* ------------------------------------------------------------------------
   * 7. Button FX + Scroll Reveals + Dock Indicator + Drawers + Modal + Copy
   * ------------------------------------------------------------------------ */
  function bindButtonFX(container) {
    Array.prototype.slice.call(container.querySelectorAll(".fx-btn")).forEach(function (btn) {
      btn.addEventListener("pointerenter", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty("--px", (e.clientX - r.left).toFixed(1) + "px");
        btn.style.setProperty("--py", (e.clientY - r.top).toFixed(1) + "px");
      });
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty("--px", (e.clientX - r.left).toFixed(1) + "px");
        btn.style.setProperty("--py", (e.clientY - r.top).toFixed(1) + "px");
      });
      btn.addEventListener("pointerdown", function (e) {
        if (reducedMotion.matches) return;
        var fill = btn.querySelector(".fx-btn__fill");
        if (!fill) return;
        var r = btn.getBoundingClientRect();
        var size = Math.max(r.width, r.height) * 2.1;
        var rip = document.createElement("span");
        rip.className = "fx-ripple";
        rip.style.width = size + "px";
        rip.style.height = size + "px";
        rip.style.left = (e.clientX - r.left) + "px";
        rip.style.top = (e.clientY - r.top) + "px";
        fill.appendChild(rip);
        window.setTimeout(function () { if (rip.parentNode) rip.parentNode.removeChild(rip); }, 520);
      });
    });

    Array.prototype.slice.call(container.querySelectorAll(".magnetic")).forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        if (!finePointer.matches || reducedMotion.matches) return;
        var r = el.getBoundingClientRect();
        el.style.transform = "translate3d(" + (((e.clientX - r.left) / r.width - 0.5) * 5).toFixed(1) + "px," + (((e.clientY - r.top) / r.height - 0.5) * 5).toFixed(1) + "px,0)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }
  bindButtonFX(document);

  function bindCopyButtons(container) {
    Array.prototype.slice.call(container.querySelectorAll(".copy-btn")).forEach(function (btn) {
      if (btn._copyBound) return;
      btn._copyBound = true;
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-copy");
        var textEl = btn.querySelector(".copy-btn__text");
        var idleLabel = textEl ? (textEl.getAttribute("data-idle") || textEl.textContent) : "Copy";
        if (textEl && !textEl.getAttribute("data-idle")) textEl.setAttribute("data-idle", idleLabel);
        if (!val) return;
        var done = function () {
          playSfx("confirm");
          btn.classList.add("is-copied");
          if (textEl) textEl.textContent = "Copied";
          announce("Copied " + val);
          window.clearTimeout(btn._t);
          btn._t = window.setTimeout(function () {
            btn.classList.remove("is-copied");
            if (textEl) textEl.textContent = idleLabel;
          }, 1800);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(val).then(done).catch(function () { fallbackCopy(val); done(); });
        } else { fallbackCopy(val); done(); }
      });
    });
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(area);
  }
  bindCopyButtons(document);

  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".scroll-reveal"));
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Dock active section
  var dockNav = document.querySelector(".dock-nav");
  var dockIndicator = document.getElementById("dock-indicator");
  var dockLinks = Array.prototype.slice.call(document.querySelectorAll(".dock-nav__link"));
  var sectionIds = dockLinks.map(function (a) { return a.getAttribute("data-section"); }).filter(Boolean);
  var activeSectionId = null;

  function moveDockIndicator(id) {
    if (!dockIndicator || !dockNav) return;
    var active = null;
    dockLinks.forEach(function (a) { var m = a.getAttribute("data-section") === id; a.classList.toggle("is-active", m); if (m) active = a; });
    if (!active) { dockIndicator.classList.remove("is-visible"); return; }
    var nr = dockNav.getBoundingClientRect();
    var lr = active.getBoundingClientRect();
    dockIndicator.style.width = lr.width.toFixed(1) + "px";
    dockIndicator.style.transform = "translateX(" + (lr.left - nr.left - 3).toFixed(1) + "px)";
    dockIndicator.classList.add("is-visible");
  }

  function syncScroll() {
    var y = window.scrollY;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    root.style.setProperty("--dock-rim-x", (12 + Math.max(0, Math.min(1, y / maxScroll)) * 76).toFixed(1) + "%");
    if (y < 140) { if (activeSectionId !== null) { activeSectionId = null; moveDockIndicator(null); } return; }
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) { activeSectionId = "contact"; moveDockIndicator("contact"); return; }
    var anchor = y + window.innerHeight * 0.34;
    var found = null;
    sectionIds.forEach(function (id) { var el = document.getElementById(id); if (el && el.offsetTop <= anchor) found = id; });
    if (found !== activeSectionId) { activeSectionId = found; moveDockIndicator(found); }
  }
  window.addEventListener("scroll", syncScroll, { passive: true });
  window.addEventListener("resize", function () { if (activeSectionId) moveDockIndicator(activeSectionId); positionCertThumb(); }, { passive: true });
  dockLinks.forEach(function (a) { a.addEventListener("click", function () { playSfx("click"); var id = a.getAttribute("data-section"); if (id) { activeSectionId = id; moveDockIndicator(id); } }); });

  // Drawers
  Array.prototype.slice.call(document.querySelectorAll(".system-row__trigger")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      playSfx("click");
      var open = btn.getAttribute("aria-expanded") !== "true";
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { panel.hidden = false; void panel.offsetHeight; panel.classList.add("is-open"); }
      else {
        panel.classList.remove("is-open");
        if (reducedMotion.matches) panel.hidden = true;
        else window.setTimeout(function () { if (btn.getAttribute("aria-expanded") === "false") panel.hidden = true; }, 560);
      }
    });
  });

  // Cert filter + modal
  var certFilterThumb = document.getElementById("cert-filter-thumb");
  var certFilterBtns = Array.prototype.slice.call(document.querySelectorAll("[data-cert-filter]"));
  var certCards = Array.prototype.slice.call(document.querySelectorAll(".cert-card"));

  function positionCertThumb() {
    if (!certFilterThumb || !certFilterBar) return;
    var active = certFilterBar.querySelector(".is-active");
    if (!active) return;
    var br = certFilterBar.getBoundingClientRect();
    var ar = active.getBoundingClientRect();
    certFilterThumb.style.width = ar.width.toFixed(1) + "px";
    certFilterThumb.style.transform = "translateX(" + (ar.left - br.left - 3).toFixed(1) + "px)";
  }

  certFilterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      playSfx("click");
      var f = btn.getAttribute("data-cert-filter");
      certGrid.setAttribute("data-active-filter", f);
      certFilterBtns.forEach(function (b) { var m = b === btn; b.classList.toggle("is-active", m); b.setAttribute("aria-selected", m ? "true" : "false"); });
      positionCertThumb();
      certCards.forEach(function (card) {
        var st = card.getAttribute("data-status");
        var cat = card.getAttribute("data-category");
        card.hidden = !(f === "all" || f === st || f === cat);
      });
    });
  });

  var certModal = document.getElementById("cert-modal");
  var certModalClose = document.getElementById("cert-modal-close");
  var certModalIssuer = document.getElementById("cert-modal-issuer");
  var certModalVisual = document.getElementById("cert-modal-visual");
  var certModalDate = document.getElementById("cert-modal-date");
  var certModalIdRow = document.getElementById("cert-modal-id-row");
  var certModalId = document.getElementById("cert-modal-id");
  var certModalBreakdown = document.getElementById("cert-modal-breakdown");
  var certModalNote = document.getElementById("cert-modal-note");
  var certModalActions = document.getElementById("cert-modal-actions");
  var lastTrigger = null;

  function openCertModal(cert, triggerEl) {
    if (!certModal || !cert) return;
    playSfx("click");
    lastTrigger = triggerEl;
    certModalIssuer.textContent = cert.issuer || "";
    certModalDate.textContent = cert.date || "—";
    if (cert.credentialId) { certModalIdRow.hidden = false; certModalId.textContent = cert.credentialId; }
    else { certModalIdRow.hidden = true; certModalId.textContent = ""; }
    if (cert.breakdown && certModalBreakdown) { certModalBreakdown.hidden = false; certModalBreakdown.textContent = cert.breakdown; }
    else if (certModalBreakdown) { certModalBreakdown.hidden = true; certModalBreakdown.textContent = ""; }
    if (cert.note) { certModalNote.hidden = false; certModalNote.textContent = cert.note; }
    else { certModalNote.hidden = true; certModalNote.textContent = ""; }

    certModalVisual.className = "cert-modal__cover squircle" + (cert.image ? "" : " cert-modal__cover--" + cert.style);
    if (cert.image) {
      certModalVisual.innerHTML = '<img class="cert-modal__photo" src="' + esc(cert.image) + '" alt="' + esc(cert.title) + '" /><h3 class="cert-modal__title" id="cert-modal-title">' + esc(cert.title) + '</h3>';
    } else if (cert.badgeImage) {
      certModalVisual.innerHTML = '<img class="cert-modal__badge-preview" src="' + esc(cert.badgeImage) + '" alt="' + esc(cert.title) + ' badge" /><h3 class="cert-modal__title" id="cert-modal-title">' + esc(cert.title) + '</h3><p class="cert-modal__score tabular">' + esc(cert.score) + ' · ' + esc(cert.coverTag) + '</p>';
    } else if (cert.shieldColor) {
      certModalVisual.innerHTML = bcShieldSvg(cert.shieldColor, cert.coverValue, "cert-modal__shield") +
        '<div class="cert-modal__brand">' + certBrandIcon(cert.style, 22) + '</div>' +
        '<h3 class="cert-modal__title" id="cert-modal-title">' + esc(cert.title) + '</h3>' +
        '<p class="cert-modal__score tabular">' + esc(cert.score) + '</p>';
    } else {
      var med = "";
      if (cert.style === "claude-terracotta") med = dodecagonSvg("#e8cbb9", "speech");
      else if (cert.style === "claude-sage") med = dodecagonSvg("#c1d1ca", "code-gear");
      else if (cert.style === "claude-code-101") med = dodecagonSvg("#e8cbb9", "browser-code");
      certModalVisual.innerHTML = med + '<div class="cert-modal__brand">' + certBrandIcon(cert.style, 26) + '</div><h3 class="cert-modal__title" id="cert-modal-title">' + esc(cert.title) + '</h3><p class="cert-modal__score tabular">' + esc(cert.score) + '</p>';
    }

    var links = [];
    if (cert.verifyUrl) {
      links.push('<a class="btn btn--primary fx-btn" href="' + esc(cert.verifyUrl) + '" target="_blank" rel="noopener noreferrer"><span class="fx-btn__fill" aria-hidden="true"></span><span class="fx-btn__label">' + esc(cert.verifyLabel || "Verify certificate") + ' ↗</span></a>');
    }
    if (cert.pdfUrl) {
      links.push('<a class="btn btn--glass liquid-glass fx-btn" href="' + esc(cert.pdfUrl) + '" target="_blank" rel="noopener noreferrer"><span class="fx-btn__fill" aria-hidden="true"></span><span class="fx-btn__label">Open PDF ↗</span></a>');
    }
    if (cert.copyCode && cert.credentialId) {
      links.push('<button type="button" class="btn btn--glass liquid-glass fx-btn copy-btn" data-copy="' + esc(cert.credentialId) + '" aria-label="Copy certificate code ' + esc(cert.credentialId) + '">' +
        '<span class="fx-btn__fill" aria-hidden="true"></span>' +
        '<img class="lucide copy-btn__icon copy-btn__icon--copy fx-btn__icon" src="assets/icons/copy.svg" width="13" height="13" alt="" aria-hidden="true" />' +
        '<img class="lucide copy-btn__icon copy-btn__icon--check fx-btn__icon" src="assets/icons/check.svg" width="13" height="13" alt="" aria-hidden="true" />' +
        '<span class="copy-btn__text fx-btn__label" data-idle="Copy code">Copy code</span></button>');
    }
    if (cert.secondaryUrl) {
      links.push('<a class="btn btn--glass liquid-glass fx-btn" href="' + esc(cert.secondaryUrl) + '" target="_blank" rel="noopener noreferrer"><span class="fx-btn__fill" aria-hidden="true"></span><span class="fx-btn__label">' + esc(cert.secondaryLabel || "Study guide") + ' ↗</span></a>');
    }
    if (links.length) {
      certModalActions.hidden = false;
      certModalActions.innerHTML = links.join("");
      bindButtonFX(certModalActions);
      bindCopyButtons(certModalActions);
    } else {
      certModalActions.hidden = true;
      certModalActions.innerHTML = "";
    }

    certModal.hidden = false;
    void certModal.offsetHeight;
    certModal.classList.add("is-open");
    if (certModalClose) certModalClose.focus();
  }

  function closeCertModal() {
    if (!certModal) return;
    playSfx("click");
    certModal.classList.remove("is-open");
    if (reducedMotion.matches) certModal.hidden = true;
    else window.setTimeout(function () { certModal.hidden = true; }, 260);
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  certCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var id = card.getAttribute("data-cert-id");
      openCertModal(certs.filter(function (c) { return c.id === id; })[0], card);
    });
  });
  if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
  if (certModal) certModal.addEventListener("click", function (e) { if (e.target && e.target.getAttribute("data-modal-close") === "true") closeCertModal(); });

  positionCertThumb();
  syncScroll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { positionCertThumb(); if (activeSectionId) moveDockIndicator(activeSectionId); });
  }
})();
