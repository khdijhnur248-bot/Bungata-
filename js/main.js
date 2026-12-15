/* =====================================================================
   Bungata - Bunga Kita  |  App logic (js/main.js)
   ---------------------------------------------------------------------
   - Renders featured + gallery cards from window.BUNGATA_FLOWERS
   - Builds colour / fragrance / cultural / area filter chips
   - Live search across names, description and areas
   - Multi-select OR filtering within a group, AND across groups
   - Detail modal with full botanical + cultural profile
   - Image error fallback (clearly labelled, with retry)
   - Mobile nav, year stamp, credits table, keyboard a11y
   ===================================================================== */
(function () {
  "use strict";

  var FLOWERS = window.BUNGATA_FLOWERS || [];
  var FILTERS = window.BUNGATA_FILTERS || { colors: [], fragrance: [], cultural: [], areas: [] };
  var LABELS  = window.BUNGATA_LABELS  || {};

  var state = {
    query: "",
    colors: new Set(),
    fragrance: new Set(),
    cultural: new Set(),
    areas: new Set()
  };

  /* ---------- small helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function debounce(fn, ms) {
    var t; return function () { var ctx = this, a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(ctx, a); }, ms || 150); };
  }

  /* ---------- featured cards ---------- */
  function renderFeatured() {
    var grid = $("#featuredGrid");
    if (!grid) return;
    var featured = FLOWERS.filter(function (f) { return f.featured; });
    if (featured.length === 0) featured = FLOWERS.slice(0, 3);
    grid.innerHTML = featured.map(cardHtml).join("");
    bindCards(grid);
  }

  /* ---------- one card ---------- */
  function colorBadge(f) {
    var c = (f.colors || []).slice(0, 2);
    return c.map(function (id) {
      var def = (FILTERS.colors.filter(function (x) { return x.id === id; })[0]) || { swatch: "#ccc", label: id };
      return '<span class="badge colour"><span class="dot" style="background:' + esc(def.swatch) + '"></span>' +
             esc(LABELS.colorName[id] || def.label) + '</span>';
    }).join("");
  }
  function statusBadge(f) {
    var s = LABELS.culturalStatus[f.culturalStatus] || { label: f.culturalStatus, cls: "" };
    return '<span class="badge ' + esc(s.cls) + '">' + esc(s.label) + '</span>';
  }

  function cardHtml(f) {
    return '' +
      '<article class="flower-card" tabindex="0" role="button" aria-label="Open details for ' + esc(f.localName) + '" data-id="' + esc(f.id) + '">' +
        '<div class="card-media" data-imgwrap="' + esc(f.id) + '">' +
          '<div class="card-badges">' + colorBadge(f) + statusBadge(f) + '</div>' +
          '<img src="' + esc(f.image) + '" alt="' + esc(f.imageAlt) + '" loading="lazy" ' +
               'data-flower="' + esc(f.id) + '" data-src="' + esc(f.image) + '" />' +
          '<div class="card-fallback" role="status">' +
            '<span class="fb-icon" aria-hidden="true">&#127803;</span>' +
            '<span class="fb-name">Photo unavailable</span>' +
            '<span class="fb-note">' + esc(f.localName) + ' &middot; ' + esc(f.scientificName) + '</span>' +
            '<button type="button" class="fb-retry" data-retry="' + esc(f.id) + '">Retry image</button>' +
          '</div>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3 class="card-local">' + esc(f.localName) + '</h3>' +
          '<p class="card-common">' + esc(f.commonName) + (f.indonesianName && f.indonesianName !== f.commonName ? ' &middot; ' + esc(f.indonesianName) : '') + '</p>' +
          '<p class="card-sci">' + esc(f.scientificName) + '</p>' +
          '<p class="card-desc">' + esc(f.shortDesc) + '</p>' +
          '<button type="button" class="card-cta">Explore details &rarr;</button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- image error handling ---------- */
  function bindCardImages(root) {
    $all("img[data-flower]", root).forEach(function (img) {
      if (img.dataset.bound) return;
      img.dataset.bound = "1";
      img.addEventListener("error", function () {
        var wrap = img.closest(".card-media") || img.closest(".modal-hero");
        if (wrap) wrap.classList.add("is-fallback");
      });
      img.addEventListener("load", function () {
        if (img.naturalWidth === 0) {
          var wrap = img.closest(".card-media") || img.closest(".modal-hero");
          if (wrap) wrap.classList.add("is-fallback");
        }
      });
    });
    $all("[data-retry]", root).forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        retryImage(btn.dataset.retry);
      });
    });
  }
  function retryImage(id) {
    var img = $('img[data-flower="' + cssEscape(id) + '"]');
    if (!img) return;
    var wrap = img.closest(".card-media") || img.closest(".modal-hero");
    if (wrap) wrap.classList.remove("is-fallback");
    // bust cache
    var src = img.dataset.src || img.getAttribute("src");
    img.setAttribute("src", src + (src.indexOf("?") === -1 ? "?r=" : "&r=") + Date.now());
  }
  function cssEscape(s) {
    return String(s).replace(/[^a-zA-Z0-9_-]/g, function (c) { return "\\" + c; });
  }

  /* ---------- bind card open ---------- */
  function bindCards(root) {
    bindCardImages(root);
    $all(".flower-card", root).forEach(function (card) {
      card.addEventListener("click", function () { openModal(card.dataset.id); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(card.dataset.id); }
      });
    });
  }

  /* ---------- filter chips ---------- */
  function buildChips(container, items, set, isArea) {
    if (!container) return;
    var html = items.map(function (it) {
      var id, label, swatch;
      if (isArea) { id = it; label = it; swatch = null; }
      else { id = it.id; label = it.label; swatch = it.swatch; }
      return '<label class="chip">' +
        '<input type="checkbox" value="' + esc(id) + '" />' +
        (swatch ? '<span class="swatch" style="background:' + esc(swatch) + '"></span>' : '') +
        '<span>' + esc(label) + '</span>' +
      '</label>';
    }).join("");
    container.innerHTML = html;
    $all("input[type=checkbox]", container).forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (cb.checked) set.add(cb.value); else set.delete(cb.value);
        applyFilters();
      });
    });
  }

  function buildFilters() {
    buildChips($("#colorChips"), FILTERS.colors, state.colors, false);
    buildChips($("#fragranceChips"), FILTERS.fragrance, state.fragrance, false);
    buildChips($("#culturalChips"), FILTERS.cultural, state.cultural, false);
    buildChips($("#geoChips"), FILTERS.areas, state.areas, true);
  }

  /* ---------- filtering ---------- */
  function matchesQuery(f) {
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var haystack = [
      f.localName, f.commonName, f.indonesianName, f.scientificName, f.family,
      f.shortDesc, (f.areas || []).join(" ")
    ].join(" ").toLowerCase();
    return haystack.indexOf(q) !== -1;
  }
  function matchesSet(arr, set) {
    if (set.size === 0) return true;
    return (arr || []).some(function (v) { return set.has(v); });
  }
  function applyFilters() {
    var grid = $("#galleryGrid");
    if (!grid) return;
    var list = FLOWERS.filter(function (f) {
      return matchesQuery(f) &&
        matchesSet(f.colors, state.colors) &&
        (state.fragrance.size === 0 ? true : state.fragrance.has(f.fragrance)) &&
        (state.cultural.size === 0 ? true : state.cultural.has(f.culturalStatus)) &&
        matchesSet(f.areas, state.areas);
    });

    if (list.length === 0) {
      grid.innerHTML = "";
      grid.setAttribute("hidden", "hidden");
      var empty = $("#emptyState"); if (empty) empty.hidden = false;
    } else {
      var empty2 = $("#emptyState"); if (empty2) empty2.hidden = true;
      grid.removeAttribute("hidden");
      grid.innerHTML = list.map(cardHtml).join("");
      bindCards(grid);
    }
    var rc = $("#resultCount");
    if (rc) rc.textContent = list.length + " of " + FLOWERS.length + " flowers";
    syncClearButtons();
  }

  function syncClearButtons() {
    var anyFilter = state.query.trim() !== "" || state.colors.size || state.fragrance.size || state.cultural.size || state.areas.size;
    var cf = $("#clearFilters"); if (cf) cf.disabled = !anyFilter;
    var cs = $("#clearSearch");
    if (cs) cs.hidden = state.query.trim() === "";
  }

  /* ---------- clear all ---------- */
  function clearAll() {
    state.query = "";
    var si = $("#searchInput"); if (si) si.value = "";
    [state.colors, state.fragrance, state.cultural, state.areas].forEach(function (s) { s.clear(); });
    $all("#controls input[type=checkbox]").forEach(function (cb) { cb.checked = false; });
    applyFilters();
  }

  /* ---------- modal ---------- */
  var lastFocused = null;

  function openModal(id) {
    var f = FLOWERS.filter(function (x) { return x.id === id; })[0];
    if (!f) return;
    var modal = $("#flowerModal");
    var body = $("#modalBody");
    if (!modal || !body) return;

    body.innerHTML = modalHtml(f);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    lastFocused = document.activeElement;
    bindCardImages(body);

    // focus close button
    var close = $("#modalClose");
    if (close) close.focus();

    // escape + focus trap
    document.addEventListener("keydown", onKeydown);
  }
  function closeModal() {
    var modal = $("#flowerModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKeydown);
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }
  function onKeydown(e) {
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {
      var modal = $("#flowerModal");
      var focusables = $all('button, [href], input, [tabindex]:not([tabindex="-1"])', modal)
        .filter(function (el) { return el.offsetParent !== null; });
      if (focusables.length === 0) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function modalHtml(f) {
    var b = f.botanical, c = f.cultural, v = f.verification;
    var fragLabel = (LABELS.fragrance && LABELS.fragrance[f.fragrance]) || f.fragrance;
    var habLabel  = (LABELS.habitatType && LABELS.habitatType[f.habitatType]) || f.habitatType;
    var statInfo  = (LABELS.culturalStatus && LABELS.culturalStatus[f.culturalStatus]) || { label: f.culturalStatus };

    var colorTags = (f.colors || []).map(function (id) {
      return '<span class="badge">' + esc(LABELS.colorName[id] || id) + '</span>';
    }).join("");
    var areaTags = (f.areas || []).map(function (a) {
      return '<span class="badge">' + esc(a) + '</span>';
    }).join("");

    return '' +
      '<div class="modal-hero" data-imgwrap="' + esc(f.id) + '">' +
        '<img src="' + esc(f.image) + '" alt="' + esc(f.imageAlt) + '" data-flower="' + esc(f.id) + '" data-src="' + esc(f.image) + '" />' +
        '<div class="card-fallback" role="status">' +
          '<span class="fb-icon" aria-hidden="true">&#127803;</span>' +
          '<span class="fb-name">Photo unavailable</span>' +
          '<span class="fb-note">' + esc(f.localName) + ' &middot; ' + esc(f.scientificName) + '</span>' +
          '<button type="button" class="fb-retry" data-retry="' + esc(f.id) + '">Retry image</button>' +
        '</div>' +
        '<div class="modal-hero-overlay">' +
          '<p class="m-local">' + esc(f.localName) + '</p>' +
          '<p class="m-sci">' + esc(f.scientificName) + ' &middot; ' + esc(f.family) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="modal-content">' +
        '<p style="margin:0 0 4px;color:var(--ink-soft)">' + esc(f.commonName) + (f.indonesianName && f.indonesianName !== f.commonName ? ' &middot; Indonesian: ' + esc(f.indonesianName) : '') + '</p>' +
        '<div class="modal-tags">' + colorTags + '<span class="badge">' + esc(fragLabel) + '</span><span class="badge ' + esc(statInfo.cls || '') + '">' + esc(statInfo.label) + '</span></div>' +

        '<h3>Botanical description</h3>' +
        '<p>' + esc(b.description) + '</p>' +

        '<h3>Physical characteristics</h3>' +
        '<ul>' + b.characteristics.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +

        '<dl>' +
          '<dt>Flower colours</dt><dd>' + esc(b.flowerColors) + '</dd>' +
          '<dt>Fragrance</dt><dd>' + esc(b.fragrance) + '</dd>' +
          '<dt>Growing environment</dt><dd>' + esc(b.growingEnvironment) + '</dd>' +
          '<dt>Distribution</dt><dd>' + esc(b.distribution) + '</dd>' +
          '<dt>Reported growing areas</dt><dd>' + (f.areas.length ? areaTags : '<em>Not yet verified</em>') + '</dd>' +
          '<dt>Habitat type</dt><dd>' + esc(habLabel) + '</dd>' +
        '</dl>' +

        '<h3>Cultural significance &amp; heritage</h3>' +
        '<p>' + esc(c.significance) + '</p>' +
        '<p><strong>Traditional / ceremonial use:</strong> ' + esc(c.traditionalUse) + '</p>' +
        '<p><strong>Cultural status:</strong> ' + esc(c.status) + '</p>' +

        (v ? '<div class="modal-verify"><strong>&#9888; ' + esc(v.label) + ':</strong> ' + esc(v.note) + '</div>' : '') +
      '</div>';
  }

  /* ---------- credits table ---------- */
  function buildCredits() {
    var tbody = $("#creditsTable tbody");
    if (!tbody) return;
    var LIC = {
      hibiscus:    { source: "Unsplash",  licence: "Unsplash Licence (free to use; attribution appreciated)" },
      champaca:    { source: "Alamy",     licence: "Alamy stock image &mdash; verify licence before redistribution" },
      jasmine:     { source: "Reddit (user-submitted)", licence: "Community-submitted photo &mdash; verify licence at source" },
      "ylang-ylang": { source: "Shutterstock", licence: "Shutterstock stock image &mdash; licence required for redistribution" },
      "black-orchid": { source: "Windward Orchid Society", licence: "Specialist orchid-society photo &mdash; verify licence at source" },
      "palmyra-palm": { source: "Shutterstock", licence: "Shutterstock stock image &mdash; licence required for redistribution" }
    };
    tbody.innerHTML = FLOWERS.map(function (f) {
      var l = LIC[f.id] || { source: "Image search (re-hosted)", licence: "Verify licence at source" };
      return '<tr><td>' + esc(f.localName) + ' <em>(' + esc(f.scientificName) + ')</em></td>' +
             '<td>' + esc(l.source) + '</td>' +
             '<td>' + l.licence + '</td></tr>';
    }).join("");
  }

  /* ---------- mobile nav ---------- */
  function bindNav() {
    var toggle = $("#navToggle");
    var nav = $("#primaryNav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // close on link click (mobile)
    $all("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- init ---------- */
  function init() {
    var year = $("#year"); if (year) year.textContent = new Date().getFullYear();

    buildFilters();
    renderFeatured();

    // initial gallery = all
    var grid = $("#galleryGrid");
    if (grid) { grid.innerHTML = FLOWERS.map(cardHtml).join(""); bindCards(grid); }
    applyFilters();

    buildCredits();
    bindNav();

    // search
    var si = $("#searchInput");
    if (si) {
      si.addEventListener("input", debounce(function () {
        state.query = si.value;
        applyFilters();
      }, 120));
    }
    var csBtn = $("#clearSearch");
    if (csBtn) csBtn.addEventListener("click", function () {
      state.query = ""; if (si) si.value = ""; applyFilters(); if (si) si.focus();
    });

    // clear filters
    var cf = $("#clearFilters");
    if (cf) cf.addEventListener("click", clearAll);
    var ec = $("#emptyClear");
    if (ec) ec.addEventListener("click", clearAll);

    // modal close
    var mc = $("#modalClose");
    if (mc) mc.addEventListener("click", closeModal);
    var modal = $("#flowerModal");
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.dataset && e.target.dataset.close === "true") closeModal();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
