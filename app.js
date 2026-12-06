/* ==========================================================================
   Japan Trip Guide 2027 · Interactive Application Logic
   ========================================================================== */

(function () {
  const DATA = window.JAPAN_GUIDE_DATA;
  const STORAGE_KEY = "japan_guide_2027_state_v1";

  const defaultState = {
    activeTab: "overview",
    selectedDay: 1,
    tiredMode: false,
    typeFilter: "All",
    priorityFilter: "All",
    searchQuery: "",
    searchAllDays: false,
    veganSubTab: "card",
    veganCityFilter: "All",
    fullyVeganOnly: false,
    staysSubTab: "hotels",
    fujiSubTab: "mtfuji",
    crowdCityFilter: "All",
    shopCityFilter: "All",
    bookingsCategoryFilter: "All",
    bookingsStatusFilter: "All",
    bookingsSubTab: "budget",
    budgetShowPerPerson: false,
    budgetFilterCat: "All",
    bookingActuals: {},
    customExpenses: [],
    showAddExpenseForm: false,
    exchangeRate: DATA.meta.defaultExchangeRate,
    theme: "light",
    doneStops: {},
    goshuinStamps: {},
    boughtShopping: {},
    bookedItems: {},
    highlightedStaffQ: null
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return Object.assign({}, defaultState, saved);
    } catch {
      return Object.assign({}, defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors in private mode
    }
  }

  /* ---------- Utilities ---------- */
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mapUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function formatInr(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  function formatJpy(num) {
    return "¥" + Math.round(num).toLocaleString("en-US");
  }

  function jpyToInr(yen) {
    return Math.round(yen * state.exchangeRate);
  }

  function showToast(msg) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => {
      el.classList.add("toast-leaving");
    }, 1980);
    setTimeout(() => {
      el.remove();
    }, 2200);
  }

  const ICONS = {
    mapPin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    transit: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    leaf: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    stamp: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>`
  };

  function typeBadgeClass(type) {
    const map = {
      Transport: "badge-transport",
      Stay: "badge-stay",
      Food: "badge-food",
      Sight: "badge-sight",
      Shop: "badge-shop"
    };
    return map[type] || "badge-neutral";
  }

  function priorityBadgeClass(prio) {
    const map = {
      Essential: "prio-essential",
      "Must-see": "prio-must",
      "Nice to have": "prio-nice",
      "Skip first": "prio-skip"
    };
    return map[prio] || "badge-neutral";
  }

  /* ---------- Navigation & Modals ---------- */
  function setTab(tab) {
    const changed = state.activeTab !== tab;
    state.activeTab = tab;
    saveState();
    render({ animate: changed });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncNavUI() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const target = btn.getAttribute("data-nav");
      if (btn.classList.contains("nav-link") || btn.classList.contains("bottom-nav-item")) {
        btn.classList.toggle("active", target === state.activeTab);
      }
    });
    const rateLbl = document.getElementById("header-rate-label");
    if (rateLbl) rateLbl.textContent = Number(state.exchangeRate).toFixed(2);
    applyTheme();
  }

  function applyTheme() {
    const theme = state.theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#12100E" : "#FAF7F2");
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  /* ---------- Render Overview View ---------- */
  function renderOverview() {
    const allStops = DATA.itineraryDays.flatMap((d) => d.stops);
    const totalStops = allStops.length;
    const doneCount = allStops.filter((s) => state.doneStops[s.id]).length;
    const goshuinStops = allStops.filter((s) => s.goshuin);
    const stampCount = goshuinStops.filter((s) => state.goshuinStamps[s.id]).length;

    // Recalculate total planned budget dynamically based on exchangeRate
    let totalInr = 0;
    const catRows = DATA.budgetSnapshot.categories.map((cat) => {
      const inr = cat.currency === "INR" ? cat.amount : jpyToInr(cat.amount);
      totalInr += inr;
      return Object.assign({}, cat, { inr });
    });
    const maxCatInr = Math.max(...catRows.map((c) => c.inr));

    return `
      <div class="section-stack">
        <!-- Editorial Hero -->
        <section class="hero-banner">
          <svg class="hero-sakura-bg" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="88" stroke="white" stroke-width="1.5" stroke-dasharray="4 6"/>
            <path d="M100 30C112 58 140 68 165 65C142 86 142 114 165 135C140 132 112 142 100 170C88 142 60 132 35 135C58 114 58 86 35 65C60 68 88 58 100 30Z" fill="white"/>
          </svg>
          <div class="hero-top-row">
            <span class="hero-pill">20–29 March 2027</span>
            <span class="hero-pill">2 Travellers · 9 Nights</span>
            <span class="hero-pill hero-pill-vegan">${ICONS.leaf} Strictly Vegan</span>
          </div>
          <h1 class="hero-title">Osaka, Kyoto &amp; Tokyo</h1>
          <p class="hero-subtitle">A mobile-first cherry-blossom &amp; food guide built for two — complete with step-by-step transit, crowd-beating early starts, and a tap-to-show Japanese vegan card.</p>

          <div class="hero-route-ribbon" aria-label="Trip Route">
            <span class="ribbon-stop">DEL</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Osaka</strong> (2n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Kyoto</strong> (3n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Tokyo</strong> (4n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop">NRT → DEL</span>
          </div>

          <div class="hero-cta-row">
            <button class="hero-btn-light" data-action="go-day" data-day="1">
              Open Day 1 Itinerary →
            </button>
            <button class="hero-btn-ghost" data-action="open-vegan-modal">
              ${ICONS.leaf} Show Japanese Vegan Card
            </button>
          </div>
        </section>

        <!-- Progress & Quick Tools Strip -->
        <section class="card progress-summary-card">
          <div>
            <span class="section-kicker">On-Trip Companion</span>
            <div style="font-weight:700; font-size:15px; margin-top:2px;">Track stops &amp; temple stamps as you go</div>
          </div>
          <div class="progress-stats">
            <div class="stat-item">
              <span class="stat-val">${doneCount}/${totalStops}</span>
              <span class="stat-lbl">Stops done</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">${stampCount}/${goshuinStops.length}</span>
              <span class="stat-lbl">Goshuin stamps</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">16</span>
              <span class="stat-lbl">Vegan spots</span>
            </div>
          </div>
        </section>

        <!-- Three Cities Grid -->
        <section>
          <div class="section-header" style="margin-bottom:12px;">
            <span class="section-kicker">The 9-Night Arc</span>
            <h2 class="section-title">Basecamps &amp; Jump-In</h2>
          </div>
          <div class="grid-3">
            ${DATA.meta.cities
              .map(
                (city) => `
              <article class="card city-card" data-action="go-day" data-day="${city.days[0]}">
                <div class="city-card-top">
                  <div>
                    <h3 class="city-name">${esc(city.name)}</h3>
                    <span class="city-dates">${esc(city.dates)}</span>
                  </div>
                  <span class="badge badge-sakura">${city.nights} nights</span>
                </div>
                <div style="font-size:12.5px; font-weight:700; color:var(--type-stay);">Base: ${esc(city.baseArea)}</div>
                <p class="city-highlights">${esc(city.highlights)}</p>
                <span class="city-jump">Jump to Day ${city.days[0]} →</span>
              </article>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Planned Budget Snapshot -->
        <section class="card">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:10px;">
            <div>
              <span class="section-kicker">Static Budget Reference</span>
              <h2 class="section-title" style="font-size:22px;">Planned Estimate for Two</h2>
              <p class="section-desc">Live converted at <strong>₹${Number(state.exchangeRate).toFixed(2)} / ¥1</strong> (tap ¥⇄₹ top right to adjust)</p>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-display); font-size:24px; font-weight:700; color:var(--accent);">${formatInr(totalInr)}</div>
              <div style="font-size:12px; color:var(--ink-muted); font-weight:600;">${formatInr(totalInr / 2)} per person</div>
            </div>
          </div>

          <div class="budget-list">
            ${catRows
              .map(
                (c) => `
              <div class="budget-row">
                <div class="budget-row-top">
                  <span class="budget-cat">${esc(c.name)}</span>
                  <span class="budget-amt">${c.currency === "JPY" ? formatJpy(c.amount) + " · " : ""}${formatInr(c.inr)}</span>
                </div>
                <div class="budget-bar-track">
                  <div class="budget-bar-fill" style="width:${Math.max(4, Math.round((c.inr / maxCatInr) * 100))}%"></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:14px;">
            <p style="margin:0; font-size:12.5px; color:var(--ink-muted);">
              Optional extra shopping (+${formatJpy(DATA.budgetSnapshot.optionalExtraShoppingJpy)} / ${formatInr(jpyToInr(DATA.budgetSnapshot.optionalExtraShoppingJpy))}) is kept separate, bringing the optional total to ${formatInr(totalInr + jpyToInr(DATA.budgetSnapshot.optionalExtraShoppingJpy))}.
            </p>
            <button class="btn-secondary" data-action="go-budget-tracker">Track Actuals &amp; Expenses →</button>
          </div>
        </section>

        <!-- Logistics & Essential Apps -->
        <section class="grid-2">
          <article class="card">
            <span class="section-kicker">Hands-Free Transit</span>
            <h3 style="margin:4px 0 6px; font-family:var(--font-display); font-size:20px;">${esc(DATA.logisticsEssentials.takkyubin.title)}</h3>
            <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">${esc(DATA.logisticsEssentials.takkyubin.summary)}</p>
            <ul class="info-list">
              ${DATA.logisticsEssentials.takkyubin.points.map((p) => `<li>${esc(p)}</li>`).join("")}
            </ul>
          </article>

          <article class="card">
            <span class="section-kicker">On Your Phone</span>
            <h3 style="margin:4px 0 6px; font-family:var(--font-display); font-size:20px;">Essential Apps &amp; Cash</h3>
            <div class="apps-grid">
              ${DATA.logisticsEssentials.appsAndPrep
                .map(
                  (a) => `
                <div class="app-chip-card">
                  <strong>${esc(a.name)}</strong>
                  <span>${esc(a.detail)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </article>
        </section>
      </div>
    `;
  }

  /* ---------- Render Itinerary View ---------- */
  function renderStopCard(stop, dayInfo) {
    const isDone = !!state.doneStops[stop.id];
    const isSkip = stop.priority === "Skip first";
    const hasStamp = !!state.goshuinStamps[stop.id];

    let costHtml = "";
    if (stop.cost) {
      const inrPart = stop.costYen ? ` <span class="stop-cost-inr">(~${formatInr(jpyToInr(stop.costYen))})</span>` : "";
      costHtml = `<span class="stop-cost">${esc(stop.cost)}${inrPart}</span>`;
    }

    return `
      <article class="stop-card ${isSkip ? "is-skip" : ""} ${isDone ? "is-done" : ""}" data-stop-id="${esc(stop.id)}">
        <div class="stop-top">
          <div class="stop-badges">
            <span class="stop-time">${esc(stop.time)}</span>
            ${dayInfo ? `<span class="badge badge-neutral">Day ${dayInfo.day} · ${esc(dayInfo.shortCity)}</span>` : ""}
            <span class="badge ${typeBadgeClass(stop.type)}">${esc(stop.type)}</span>
            <span class="badge ${priorityBadgeClass(stop.priority)}">${esc(stop.priority)}</span>
          </div>
          <button class="stop-done-btn ${isDone ? "checked" : ""}" data-action="toggle-done" data-id="${esc(stop.id)}" aria-label="Mark stop done" title="Mark as visited">
            ${ICONS.check}
          </button>
        </div>

        <h3 class="stop-title">${esc(stop.stop)}</h3>
        <p class="stop-desc">${esc(stop.whatToDo)}</p>

        ${
          stop.gettingThere
            ? `<div class="stop-transit">${ICONS.transit}<span><strong>Getting there:</strong> ${esc(stop.gettingThere)}</span></div>`
            : ""
        }

        ${
          stop.veganNote || stop.goshuin
            ? `<div class="stop-callouts">
                ${
                  stop.veganNote
                    ? `<span class="stop-vegan-note ${stop.veganWarn ? "is-warn" : ""}">${ICONS.leaf} ${esc(stop.veganNote)}</span>`
                    : ""
                }
                ${
                  stop.goshuin
                    ? `<button class="stop-goshuin-btn ${hasStamp ? "collected" : ""}" data-action="toggle-stamp" data-id="${esc(stop.id)}" title="Tap when you collect this temple stamp">
                        ${ICONS.stamp} ${hasStamp ? "Stamp collected ✓" : "Goshuin: " + esc(stop.goshuin)}
                      </button>`
                    : ""
                }
              </div>`
            : ""
        }

        <div class="stop-footer">
          <div>${costHtml}</div>
          <a class="map-link-btn" href="${mapUrl(stop.mapQuery)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.mapPin} Open in Maps
          </a>
        </div>
      </article>
    `;
  }

  function renderItinerary() {
    const currentDay = DATA.itineraryDays.find((d) => d.day === state.selectedDay) || DATA.itineraryDays[0];
    const query = state.searchQuery.trim().toLowerCase();
    const isGlobalSearch = state.searchAllDays && query.length > 0;

    let visibleEntries = [];
    if (isGlobalSearch) {
      DATA.itineraryDays.forEach((d) => {
        d.stops.forEach((s) => visibleEntries.push({ stop: s, dayInfo: d }));
      });
    } else {
      currentDay.stops.forEach((s) => visibleEntries.push({ stop: s, dayInfo: null }));
    }

    const totalBeforeFilter = visibleEntries.length;
    visibleEntries = visibleEntries.filter(({ stop }) => {
      if (state.tiredMode && stop.priority === "Skip first") return false;
      if (state.typeFilter !== "All" && stop.type !== state.typeFilter) return false;
      if (state.priorityFilter !== "All" && stop.priority !== state.priorityFilter) return false;
      if (query) {
        const hay = [stop.stop, stop.whatToDo, stop.gettingThere, stop.veganNote, stop.type].join(" ").toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const skippedCount = currentDay.stops.filter((s) => s.priority === "Skip first").length;
    const types = ["All", "Sight", "Food", "Transport", "Shop", "Stay"];

    return `
      <div class="section-stack">
        <!-- Sticky Day Picker -->
        <div class="day-picker-sticky">
          <div class="day-pills-scroll" role="tablist" aria-label="Select day">
            ${DATA.itineraryDays
              .map(
                (d) => `
              <button class="day-pill ${d.day === currentDay.day ? "active" : ""}" data-action="select-day" data-day="${d.day}" role="tab" aria-selected="${d.day === currentDay.day}">
                <span class="day-pill-num">Day ${d.day}</span>
                <span class="day-pill-date">${esc(d.dateLabel)}</span>
                <span class="day-pill-city">${esc(d.shortCity)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <!-- Day Header Card -->
        ${
          !isGlobalSearch
            ? `
          <section class="day-hero-card">
            <div class="day-hero-meta">
              <span class="section-kicker">Day ${currentDay.day} · ${esc(currentDay.dateLabel)} · ${esc(currentDay.city)}</span>
              <span class="badge badge-neutral">${currentDay.stops.length} stops</span>
            </div>
            <h1 class="day-hero-title">${esc(currentDay.title)}</h1>
            <div class="day-note-box">${esc(currentDay.summary)}</div>
            <div class="route-flow"><strong>Route order:</strong> ${esc(currentDay.route)}</div>
          </section>
        `
            : `
          <section class="day-hero-card">
            <span class="section-kicker">All 10 Days Search</span>
            <h1 class="day-hero-title">Results for “${esc(state.searchQuery)}”</h1>
            <p class="section-desc" style="margin-top:4px;">Showing ${visibleEntries.length} matching stops across the full trip.</p>
          </section>
        `
        }

        <!-- Controls: Search + Tired Mode + Type Chips -->
        <section class="itinerary-controls">
          <div class="search-row">
            <div class="search-input-wrap">
              ${ICONS.search}
              <input id="itinerary-search" class="search-input" type="search" placeholder="Search stops or food..." value="${esc(state.searchQuery)}" aria-label="Search itinerary" />
              ${state.searchQuery ? `<button class="search-clear-btn" data-action="clear-search" aria-label="Clear search">✕</button>` : ""}
            </div>
            <button class="filter-chip ${state.searchAllDays ? "active" : ""}" data-action="toggle-search-all" title="Search across all 10 days">
              All days
            </button>
          </div>

          <div class="chip-row">
            <button class="filter-chip ${state.tiredMode ? "tired-active" : ""}" data-action="toggle-tired" title="Hide grey 'Skip first' stops">
              ${state.tiredMode ? "😴 Tired Mode ON (hiding " + skippedCount + ")" : "😴 Tired Mode"}
            </button>
            ${types
              .map(
                (t) => `
              <button class="filter-chip ${state.typeFilter === t ? "active" : ""}" data-action="set-type-filter" data-val="${t}">
                ${t === "All" ? "All types" : esc(t)}
              </button>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Timeline List -->
        <section class="timeline-list">
          ${
            visibleEntries.length > 0
              ? visibleEntries.map((entry) => renderStopCard(entry.stop, entry.dayInfo)).join("")
              : `<div class="empty-state">
                  <p style="margin:0 0 10px; font-weight:700;">No stops match your current filters.</p>
                  <button class="btn-secondary" data-action="reset-itinerary-filters">Reset filters</button>
                </div>`
          }
        </section>

        ${
          !isGlobalSearch && visibleEntries.length < totalBeforeFilter
            ? `<p style="text-align:center; font-size:12.5px; color:var(--ink-muted); margin:0;">
                Showing ${visibleEntries.length} of ${totalBeforeFilter} stops on Day ${currentDay.day}.
              </p>`
            : ""
        }
      </div>
    `;
  }

  /* ---------- Render Vegan View ---------- */
  function renderVegan() {
    const sub = state.veganSubTab;
    const filteredRestaurants = DATA.veganRestaurants.filter((r) => {
      if (state.veganCityFilter !== "All" && r.city !== state.veganCityFilter) return false;
      if (state.fullyVeganOnly && r.status !== "Fully vegan") return false;
      return true;
    });

    return `
      <div class="section-stack">
        <div class="vegan-hero-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
            <div>
              <span class="hero-pill hero-pill-vegan" style="margin-bottom:8px;">Strictly Vegan Companion</span>
              <h2>Dining &amp; Japanese Card</h2>
              <p style="margin-top:4px;">Always verify broth (dashi), sauces, and cooking oil. Show the Japanese card at counters or scan konbini labels.</p>
            </div>
            <button class="hero-btn-light" data-action="open-vegan-modal">
              ${ICONS.leaf} Launch Full-Screen Staff Card
            </button>
          </div>
        </div>

        <div class="subtabs-wrap" role="tablist">
          <button class="subtab-btn ${sub === "card" ? "active" : ""}" role="tab" aria-selected="${sub === "card"}" data-action="set-vegan-sub" data-val="card">Phrases (9)</button>
          <button class="subtab-btn ${sub === "labels" ? "active" : ""}" role="tab" aria-selected="${sub === "labels"}" data-action="set-vegan-sub" data-val="labels">Labels (11)</button>
          <button class="subtab-btn ${sub === "restaurants" ? "active" : ""}" role="tab" aria-selected="${sub === "restaurants"}" data-action="set-vegan-sub" data-val="restaurants">Places (16)</button>
        </div>

        ${
          sub === "card"
            ? `
          <div class="section-stack" style="gap:12px;">
            <p class="section-desc" style="margin:0;">Tap <strong>Copy</strong> to copy Japanese text, or launch the <strong>Full-Screen Staff Card</strong> above to hand your phone to restaurant staff.</p>
            ${DATA.veganCard.phrases
              .map(
                (p) => `
              <article class="card phrase-card">
                <div class="phrase-jp">${esc(p.jp)}</div>
                <div class="phrase-romaji">${esc(p.romaji)}</div>
                <div class="phrase-en">${esc(p.en)}</div>
                <div class="phrase-actions">
                  ${p.core ? `<span class="badge badge-vegan">Core declaration</span>` : `<span></span>`}
                  <button class="btn-secondary" style="min-height:36px; padding:6px 12px; font-size:12px;" data-action="copy-text" data-text="${esc(p.jp)}">
                    ${ICONS.copy} Copy Japanese
                  </button>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }

        ${
          sub === "labels"
            ? `
          <div class="section-stack" style="gap:12px;">
            <p class="section-desc" style="margin:0;">Words to watch for on konbini onigiri, snacks, sauces, and restaurant menus (use Google Translate camera too).</p>
            <div class="watchlist-grid">
              ${DATA.veganCard.labelWatchlist
                .map(
                  (w) => `
                <article class="watch-item">
                  <div class="watch-jp">${esc(w.jp)}</div>
                  <div class="watch-romaji">${esc(w.romaji)}</div>
                  <div class="watch-meaning">${esc(w.meaning)}</div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          sub === "restaurants"
            ? `
          <div class="section-stack" style="gap:12px;">
            <div class="chip-row">
              ${["All", "Osaka", "Kyoto", "Tokyo"]
                .map(
                  (c) => `
                <button class="filter-chip ${state.veganCityFilter === c ? "active" : ""}" data-action="set-vegan-city" data-val="${c}">
                  ${c === "All" ? "All cities (16)" : esc(c)}
                </button>
              `
                )
                .join("")}
              <button class="filter-chip ${state.fullyVeganOnly ? "tired-active" : ""}" data-action="toggle-fully-vegan">
                ${ICONS.leaf} Fully vegan only
              </button>
            </div>

            <div class="grid-2">
              ${filteredRestaurants
                .map(
                  (r) => `
                <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span class="badge badge-neutral">${esc(r.city)} · ${esc(r.usedOn)}</span>
                    <span class="badge ${r.status === "Fully vegan" ? "badge-vegan" : "badge-caution"}">${esc(r.status)}</span>
                  </div>
                  <h3 style="margin:2px 0 0; font-size:17px;">${esc(r.place)}</h3>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(r.notes)}</p>
                  <div style="display:flex; justify-content:flex-end; margin-top:4px;">
                    <a class="map-link-btn" href="${mapUrl(r.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  /* ---------- Render Stays & Flights View ---------- */
  function renderFlightJourney(journey, isReturn) {
    return `
      <article class="card flight-card">
        <div class="flight-route-header">
          <div>
            <span class="section-kicker">${esc(journey.label)}</span>
            <h3 style="margin:2px 0 0; font-family:var(--font-display); font-size:21px;">${esc(journey.airline)}</h3>
          </div>
          <span class="badge ${isReturn ? "badge-caution" : "badge-transport"}">${esc(journey.totalTime)}</span>
        </div>

        ${journey.legs
          .map(
            (leg, idx) => `
          <div class="flight-leg">
            <div class="flight-leg-top">
              <span>${esc(leg.flight)} · ${esc(leg.date)}</span>
              <span>${esc(leg.duration)}</span>
            </div>
            <div class="flight-times">
              <div class="flight-port">
                <span class="flight-time-big">${esc(leg.departs)}</span>
                <span class="flight-city-sm">${esc(leg.from)}</span>
              </div>
              <span class="flight-duration-pill">→</span>
              <div class="flight-port" style="text-align:right;">
                <span class="flight-time-big">${esc(leg.arrives)}</span>
                <span class="flight-city-sm">${esc(leg.to)}</span>
              </div>
            </div>
            <p style="margin:6px 0 0; font-size:12.8px; color:var(--ink-secondary);">${esc(leg.notes)}</p>
          </div>
          ${idx === 0 ? `<div class="layover-banner">Layover: ${esc(journey.waitNote)}</div>` : ""}
        `
          )
          .join("")}
      </article>
    `;
  }

  function renderStays() {
    const sub = state.staysSubTab;
    return `
      <div class="section-stack">
        <div class="section-header">
          <span class="section-kicker">Basecamps &amp; Air Travel</span>
          <h1 class="section-title">Hotel Areas &amp; Flight Guide</h1>
        </div>

        <div class="subtabs-wrap" role="tablist">
          <button class="subtab-btn ${sub === "hotels" ? "active" : ""}" role="tab" aria-selected="${sub === "hotels"}" data-action="set-stays-sub" data-val="hotels">Hotel Areas (4)</button>
          <button class="subtab-btn ${sub === "flights" ? "active" : ""}" role="tab" aria-selected="${sub === "flights"}" data-action="set-stays-sub" data-val="flights">Flights &amp; Checks</button>
        </div>

        ${
          sub === "hotels"
            ? `
          <div class="section-stack" style="gap:14px;">
            <p class="section-desc" style="margin:0;">Choose the station area first, aim for ≤5 minutes walk with luggage, and book refundable rates. Book Kyoto first for cherry blossom availability.</p>
            ${DATA.hotelAreas
              .map(
                (h) => `
              <article class="card hotel-card">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
                  <div>
                    <span class="badge badge-stay">${esc(h.nights)}</span>
                    <h2 style="margin:6px 0 2px; font-family:var(--font-display); font-size:21px;">${esc(h.city)}: ${esc(h.area)}</h2>
                    <div style="font-size:13px; font-weight:700; color:var(--accent);">${formatJpy(h.budgetJpy)} (~${formatInr(jpyToInr(h.budgetJpy))}) · <span style="color:var(--ink-muted); font-weight:500;">${esc(h.budgetDetail)}</span></div>
                  </div>
                  <a class="map-link-btn" href="${mapUrl(h.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Area Map</a>
                </div>

                <div class="hotel-detail-grid">
                  <div class="hotel-detail-row">
                    <strong>Why this area fits</strong>
                    <span>${esc(h.whyFits)}</span>
                  </div>
                  <div class="hotel-detail-row">
                    <strong>Close to &amp; Avoid / Watch out</strong>
                    <span><strong>Close to:</strong> ${esc(h.closeTo)}<br/><strong>Avoid:</strong> ${esc(h.avoid)}</span>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        `
            : `
          <div class="section-stack" style="gap:16px;">
            <div class="grid-2">
              ${renderFlightJourney(DATA.flights.outbound, false)}
              ${renderFlightJourney(DATA.flights.returnTrip, true)}
            </div>

            <article class="card">
              <span class="section-kicker">Critical Checks</span>
              <h3 style="margin:4px 0 8px; font-family:var(--font-display); font-size:20px;">Check Before You Fly</h3>
              <ol class="info-list">
                ${DATA.flights.checks.map((c) => `<li>${esc(c)}</li>`).join("")}
              </ol>
            </article>

            <article class="card">
              <span class="section-kicker">Tokyo → Delhi Comparison</span>
              <h3 style="margin:4px 0 8px; font-family:var(--font-display); font-size:20px;">Return Flight Alternatives (&lt;15 hrs preferred)</h3>
              <div class="grid-3" style="margin-top:10px;">
                ${DATA.flights.alternatives
                  .map(
                    (alt) => `
                  <div class="app-chip-card">
                    <strong>${esc(alt.title)}</strong>
                    <div style="font-size:12px; font-weight:700; color:var(--accent); margin:3px 0;">${esc(alt.timing)}</div>
                    <span>${esc(alt.note)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </article>
          </div>
        `
        }
      </div>
    `;
  }

  /* ---------- Render Fuji, Crowds & Shopping View ---------- */
  function renderFujiCrowdsShop() {
    const sub = state.fujiSubTab;

    const filteredCrowds = DATA.crowdTips.filter(
      (c) => state.crowdCityFilter === "All" || c.city === state.crowdCityFilter
    );

    const filteredShop = DATA.shopping.items.filter(
      (s) => state.shopCityFilter === "All" || s.city === state.shopCityFilter
    );

    const totalShopJpy = DATA.shopping.items.reduce((sum, i) => sum + i.plannedJpy, 0);
    const boughtCount = DATA.shopping.items.filter((i) => state.boughtShopping[i.id]).length;

    return `
      <div class="section-stack">
        <div class="section-header">
          <span class="section-kicker">Day Trips, Timing &amp; Souvenirs</span>
          <h1 class="section-title">Mt. Fuji, Crowds &amp; Shopping</h1>
        </div>

        <div class="subtabs-wrap" role="tablist">
          <button class="subtab-btn ${sub === "mtfuji" ? "active" : ""}" role="tab" aria-selected="${sub === "mtfuji"}" data-action="set-fuji-sub" data-val="mtfuji">Mt. Fuji (4)</button>
          <button class="subtab-btn ${sub === "crowds" ? "active" : ""}" role="tab" aria-selected="${sub === "crowds"}" data-action="set-fuji-sub" data-val="crowds">Crowds (12)</button>
          <button class="subtab-btn ${sub === "shopping" ? "active" : ""}" role="tab" aria-selected="${sub === "shopping"}" data-action="set-fuji-sub" data-val="shopping">Shop &amp; Tax</button>
        </div>

        ${
          sub === "mtfuji"
            ? `
          <div class="section-stack" style="gap:14px;">
            <div class="day-note-box blossom-note">
              <strong>Blossom Note:</strong> ${esc(DATA.mtFuji.note)}
            </div>
            <div class="grid-2">
              ${DATA.mtFuji.options
                .map(
                  (opt) => `
                <article class="card fuji-option-card ${opt.id === "A" ? "recommended" : ""}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span class="badge ${opt.id === "A" ? "prio-must" : opt.id === "D" ? "badge-caution" : "badge-neutral"}">${esc(opt.badge)}</span>
                    <span style="font-size:13px; font-weight:700; color:var(--accent);">${formatJpy(opt.costJpy)} (~${formatInr(jpyToInr(opt.costJpy))})</span>
                  </div>
                  <h2 style="margin:0; font-family:var(--font-display); font-size:20px;">${esc(opt.title)}</h2>
                  <div style="font-size:12.5px; font-weight:700; color:var(--ink-muted);">${esc(opt.timing)}</div>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);"><strong>Route:</strong> ${esc(opt.route)}</p>
                  <p style="margin:0; font-size:13px; color:var(--ink-secondary);"><strong>Cost detail:</strong> ${esc(opt.costText)}</p>
                  <div class="stop-vegan-note ${opt.id === "D" ? "is-warn" : ""}" style="align-self:flex-start;">${ICONS.leaf} ${esc(opt.veganFood)}</div>
                  <p style="margin:0; font-size:12.8px; color:var(--ink-secondary);"><strong>Good for:</strong> ${esc(opt.goodFor)}</p>
                  <p style="margin:0; font-size:12.8px; color:var(--caution);"><strong>Watch out:</strong> ${esc(opt.watchOut)}</p>
                  <div style="margin-top:auto; padding-top:6px;">
                    <a class="map-link-btn" href="${mapUrl(opt.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          sub === "crowds"
            ? `
          <div class="section-stack" style="gap:12px;">
            <div class="day-note-box" style="margin-top:0;">
              <strong>Early Start Tip:</strong> Convenience stores open early and sell vegan-friendly onigiri (umeboshi, kombu) — always check labels for fish or bonito.
            </div>
            <div class="chip-row">
              ${["All", "Kyoto", "Tokyo", "General"]
                .map(
                  (c) => `
                <button class="filter-chip ${state.crowdCityFilter === c ? "active" : ""}" data-action="set-crowd-city" data-val="${c}">
                  ${c === "All" ? "All places (12)" : esc(c)}
                </button>
              `
                )
                .join("")}
            </div>
            <div class="grid-2">
              ${filteredCrowds
                .map(
                  (tip) => `
                <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span class="badge badge-sight">Best: ${esc(tip.bestTime)}</span>
                    <span class="badge badge-neutral">${esc(tip.city)} · ${esc(tip.day)}</span>
                  </div>
                  <h3 style="margin:2px 0 0; font-size:17px;">${esc(tip.place)}</h3>
                  <div style="font-size:12.5px; color:var(--ink-muted); font-weight:600;">Hours: ${esc(tip.hours)}</div>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(tip.note)}</p>
                  <div style="display:flex; justify-content:flex-end; margin-top:4px;">
                    ${
                      tip.link
                        ? `<a class="map-link-btn" href="${esc(tip.link)}" target="_blank" rel="noopener noreferrer">${ICONS.external} Live Forecast</a>`
                        : `<a class="map-link-btn" href="${mapUrl(tip.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>`
                    }
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          sub === "shopping"
            ? `
          <div class="section-stack" style="gap:14px;">
            <div class="card progress-summary-card">
              <div>
                <span class="section-kicker">Planned Shopping Fund</span>
                <div style="font-weight:700; font-size:16px;">${formatJpy(totalShopJpy)} (${formatInr(jpyToInr(totalShopJpy))}) for two</div>
              </div>
              <div class="stat-item" style="text-align:right;">
                <span class="stat-val">${boughtCount}/${DATA.shopping.items.length}</span>
                <span class="stat-lbl">Stops checked</span>
              </div>
            </div>

            <div class="chip-row">
              ${["All", "Osaka", "Kyoto", "Tokyo"]
                .map(
                  (c) => `
                <button class="filter-chip ${state.shopCityFilter === c ? "active" : ""}" data-action="set-shop-city" data-val="${c}">
                  ${c === "All" ? "All cities" : esc(c)}
                </button>
              `
                )
                .join("")}
            </div>

            <div class="grid-2">
              ${filteredShop
                .map((item) => {
                  const checked = !!state.boughtShopping[item.id];
                  return `
                    <article class="card ${checked ? "is-done" : ""}" style="display:flex; flex-direction:column; gap:8px;">
                      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                        <div style="display:flex; flex-wrap:wrap; gap:6px;">
                          <span class="badge badge-shop">Day ${item.day} · ${esc(item.city)}</span>
                          <span class="badge badge-neutral">${formatJpy(item.plannedJpy)} (~${formatInr(jpyToInr(item.plannedJpy))})</span>
                        </div>
                        <button class="stop-done-btn ${checked ? "checked" : ""}" data-action="toggle-shop" data-id="${esc(item.id)}" aria-label="Mark shopped">
                          ${ICONS.check}
                        </button>
                      </div>
                      <h3 style="margin:2px 0 0; font-size:17px;">${esc(item.shop)}</h3>
                      <div style="font-size:13px; font-weight:700; color:var(--type-shop);">Worth it for: ${esc(item.worthFor)}</div>
                      <p style="margin:0; font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(item.why)}</p>
                      <div style="font-size:12px; color:var(--ink-muted); background:var(--surface-warm); padding:7px 10px; border-radius:8px;">${esc(item.note)}</div>
                      <div style="display:flex; justify-content:flex-end;">
                        <a class="map-link-btn" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>

            <!-- Optional Extras -->
            <article class="card">
              <span class="section-kicker">Not in the ¥20,000 Fund</span>
              <h3 style="margin:4px 0 8px; font-family:var(--font-display); font-size:20px;">Optional Extras &amp; Budget Stores</h3>
              <div class="apps-grid">
                ${DATA.shopping.optionalExtras
                  .map(
                    (ex) => `
                  <div class="app-chip-card">
                    <strong>${esc(ex.shop)} · ${formatJpy(ex.estimateJpy)} (~${formatInr(jpyToInr(ex.estimateJpy))})</strong>
                    <div style="font-size:12px; font-weight:600; color:var(--type-shop); margin-bottom:3px;">${esc(ex.worthFor)}</div>
                    <span>${esc(ex.where)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </article>

            <!-- Tax-Free Rules -->
            <article class="taxfree-banner">
              <span class="hero-pill" style="margin-bottom:8px;">Effective since 1 Nov 2026</span>
              <h3>Japan Tax-Free Departure Rules</h3>
              <ul>
                ${DATA.shopping.taxFreeRules.map((r) => `<li>${esc(r)}</li>`).join("")}
              </ul>
            </article>
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  /* ---------- Render Bookings View ---------- */
  function bookingGroup(category) {
    if (category === "Flights" || category === "Hotels") return "Flights & Stay";
    if (category === "Premium dining" || category === "Attractions" || category === "Optional park") return "Dining & Sights";
    if (category === "Intercity transport" || category === "Local transport" || category === "Luggage forwarding") return "Transport";
    return "Docs & Prep";
  }

  function bookingAmounts(item) {
    if (item.estAmount === null || item.estAmount === undefined) return null;
    if (item.currency === "INR") {
      const inr = item.estAmount;
      const jpy = Math.round(inr / state.exchangeRate);
      return { inr, jpy, primary: formatInr(inr), secondary: formatJpy(jpy) };
    }
    const jpy = item.estAmount;
    const inr = jpyToInr(jpy);
    return { inr, jpy, primary: formatJpy(jpy), secondary: formatInr(inr) };
  }

  function formatBookBy(isoDate) {
    if (!isoDate) return { label: "TBD", urgency: "normal" };
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const parts = isoDate.split("-");
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    const label = `${d} ${months[m]} ${y}`;
    const target = new Date(y, m, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((target - today) / 86400000);
    if (diffDays < 0) return { label, urgency: "overdue", hint: "Past target" };
    if (diffDays <= 14) return { label, urgency: "soon", hint: diffDays === 0 ? "Due today" : `In ${diffDays}d` };
    return { label, urgency: "normal", hint: "" };
  }

  function bookingToBudgetCat(category) {
    if (category === "Flights") return "Flights (provisional)";
    if (category === "Hotels") return "Hotels & Tax (9 nights)";
    if (category === "Insurance" || category === "Visa" || category === "Connectivity") return "Visa, Insurance & eSIM";
    if (category === "Premium dining") return "Premium Dining (Shigetsu, Uzu, Fucha Bon)";
    if (category === "Attractions") return "Attractions & teamLab";
    if (category === "Intercity transport" || category === "Local transport") return "Intercity & Local Transport";
    if (category === "Luggage forwarding") return "Luggage Forwarding (Takkyubin)";
    return "Optional (Excluded from Core Plan)";
  }

  function toInrAndJpy(amount, currency) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num < 0) return { inr: 0, jpy: 0 };
    if (currency === "INR") {
      return { inr: num, jpy: Math.round(num / state.exchangeRate) };
    }
    return { inr: jpyToInr(num), jpy: num };
  }

  function renderBudgetTracker() {
    const div = state.budgetShowPerPerson ? 2 : 1;
    const perLabel = state.budgetShowPerPerson ? "Per person" : "For two";
    const items = DATA.bookings || [];
    const customList = Array.isArray(state.customExpenses) ? state.customExpenses : [];

    // 1. Planned total from DATA.budgetSnapshot.categories
    let plannedTotalInr = 0;
    const catTotals = {};
    DATA.budgetSnapshot.categories.forEach((c) => {
      const inr = c.currency === "INR" ? c.amount : jpyToInr(c.amount);
      plannedTotalInr += inr;
      catTotals[c.name] = { name: c.name, plannedInr: inr, actualInr: 0 };
    });

    // 2. Roll up booking actuals
    let bookingsEstInr = 0;
    let bookingsActualInr = 0;
    let bookingsWithActualCount = 0;
    let cashSpentJpy = 0;
    let cardSpentJpy = 0;
    let icocaSpentJpy = 0;

    items.forEach((b) => {
      const est = bookingAmounts(b);
      if (est && b.defaultStatus !== "Optional") {
        bookingsEstInr += est.inr;
      }
      const act = state.bookingActuals[b.id];
      if (act && act.amount !== "" && act.amount !== null && act.amount !== undefined && Number(act.amount) >= 0) {
        const curr = act.currency || b.currency || "JPY";
        const conv = toInrAndJpy(act.amount, curr);
        bookingsActualInr += conv.inr;
        bookingsWithActualCount++;
        const bCat = bookingToBudgetCat(b.category);
        if (catTotals[bCat]) catTotals[bCat].actualInr += conv.inr;
      }
    });

    // 3. Roll up custom on-trip expenses
    let customTotalInr = 0;
    customList.forEach((ex) => {
      const conv = toInrAndJpy(ex.amount, ex.currency || "JPY");
      customTotalInr += conv.inr;
      if (catTotals[ex.category]) catTotals[ex.category].actualInr += conv.inr;
      if (ex.method === "Cash") cashSpentJpy += conv.jpy;
      else if (ex.method === "ICOCA") icocaSpentJpy += conv.jpy;
      else cardSpentJpy += conv.jpy;
    });

    const totalActualInr = bookingsActualInr + customTotalInr;
    const remainingInr = plannedTotalInr - totalActualInr;
    const pctUsed = plannedTotalInr > 0 ? Math.round((totalActualInr / plannedTotalInr) * 100) : 0;
    const progressClass = pctUsed > 100 ? "is-over" : pctUsed >= 85 ? "is-warn" : "";

    const filteredBookings = items.filter((b) => {
      if (state.budgetFilterCat !== "All" && bookingGroup(b.category) !== state.budgetFilterCat) return false;
      return true;
    });

    let filteredEstInr = 0;
    let filteredActInr = 0;
    filteredBookings.forEach((b) => {
      const est = bookingAmounts(b);
      if (est && b.defaultStatus !== "Optional") filteredEstInr += est.inr;
      const act = state.bookingActuals[b.id];
      if (act && act.amount !== "" && act.amount !== null && act.amount !== undefined) {
        filteredActInr += toInrAndJpy(act.amount, act.currency || b.currency).inr;
      }
    });

    const catOptions = DATA.budgetSnapshot.categories.map((c) => c.name);
    const dayOptions = ["Pre-trip", ...DATA.itineraryDays.map((d) => `Day ${d.day} (${d.date})`)];

    return `
      <div class="section-stack">
        <!-- KPI Summary Strip -->
        <div class="budget-kpi-grid">
          <div class="card budget-kpi-card">
            <span class="section-kicker">Planned (${perLabel})</span>
            <div class="budget-kpi-val">${formatInr(plannedTotalInr / div)}</div>
            <div class="budget-kpi-sub">~${formatJpy(Math.round((plannedTotalInr / div) / state.exchangeRate))} at ₹${Number(state.exchangeRate).toFixed(2)}/¥1</div>
          </div>
          <div class="card budget-kpi-card">
            <span class="section-kicker">Actual Spent</span>
            <div class="budget-kpi-val is-accent">${formatInr(totalActualInr / div)}</div>
            <div class="budget-kpi-sub">${bookingsWithActualCount} bookings · ${customList.length} on-trip</div>
          </div>
          <div class="card budget-kpi-card">
            <span class="section-kicker">${remainingInr >= 0 ? "Remaining" : "Over Budget"}</span>
            <div class="budget-kpi-val ${remainingInr >= 0 ? "is-saved" : "is-warn"}">${formatInr(Math.abs(remainingInr) / div)}</div>
            <div class="budget-kpi-sub">${pctUsed}% of planned budget used</div>
          </div>
        </div>

        <!-- Overall Progress & Utilities -->
        <div class="card section-stack" style="gap:12px;">
          <div class="budget-progress-track" aria-label="Budget used ${pctUsed}%">
            <div class="budget-progress-fill ${progressClass}" style="width:${Math.min(100, Math.max(2, pctUsed))}%"></div>
          </div>
          <div class="budget-utils-bar">
            <div class="budget-utils-actions">
              <button class="filter-chip ${state.budgetShowPerPerson ? "active" : ""}" data-action="toggle-per-person">
                ${state.budgetShowPerPerson ? "✓ Per person (÷2)" : "Split ÷ 2 (Per person)"}
              </button>
              <button class="btn-primary" style="min-height:36px; padding:0 14px; font-size:13px;" data-action="toggle-add-expense">
                ${state.showAddExpenseForm ? "Close Form" : "+ Add On-Trip Expense"}
              </button>
            </div>
            <div class="budget-utils-actions">
              <button class="budget-mini-btn" data-action="export-budget-json" title="Download budget backup">Export JSON</button>
              <label class="budget-mini-btn" style="display:inline-flex; align-items:center; cursor:pointer;" title="Restore budget backup">
                Import JSON
                <input id="import-budget-file" type="file" accept=".json,application/json" style="display:none;" />
              </label>
            </div>
          </div>
        </div>

        <!-- Collapsible Add Expense Form -->
        ${
          state.showAddExpenseForm
            ? `
          <form id="add-expense-form" class="card section-stack" style="gap:12px; border-color:var(--accent-border);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h2 style="margin:0; font-family:var(--font-display); font-size:18px;">Log On-Trip Expense</h2>
              <span class="badge badge-neutral">Saved locally</span>
            </div>
            <div class="expense-form-grid">
              <div class="expense-field">
                <label for="exp-title">What did you spend on?</label>
                <input id="exp-title" type="text" required placeholder="e.g. Vegan ramen at T's TanTan" />
              </div>
              <div class="expense-field">
                <label for="exp-amount">Amount</label>
                <input id="exp-amount" type="number" inputmode="decimal" min="0" step="any" required placeholder="2400" />
              </div>
              <div class="expense-field">
                <label for="exp-currency">Currency</label>
                <select id="exp-currency">
                  <option value="JPY">¥ JPY</option>
                  <option value="INR">₹ INR</option>
                </select>
              </div>
            </div>
            <div class="expense-form-grid">
              <div class="expense-field">
                <label for="exp-cat">Budget Category</label>
                <select id="exp-cat">
                  ${catOptions.map((c) => `<option value="${esc(c)}" ${c === "Food (everyday meals)" ? "selected" : ""}>${esc(c)}</option>`).join("")}
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-day">Trip Day</label>
                <select id="exp-day">
                  ${dayOptions.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-method">Payment Method</label>
                <select id="exp-method">
                  <option value="Cash">Cash (¥)</option>
                  <option value="Card">Card</option>
                  <option value="ICOCA">ICOCA / Suica</option>
                </select>
              </div>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px;">
              <button type="button" class="btn-secondary" data-action="toggle-add-expense">Cancel</button>
              <button type="submit" class="btn-primary">Save Expense</button>
            </div>
          </form>
        `
            : ""
        }

        <!-- Bookings: Estimated vs Actual -->
        <section class="section-stack" style="gap:10px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:8px;">
            <div>
              <span class="section-kicker">Pre-Trip &amp; Key Bookings</span>
              <h2 class="section-title" style="font-size:21px;">Estimated vs. Actuals</h2>
            </div>
            <div style="font-size:13px; color:var(--ink-secondary); font-weight:600;">
              Est: <strong>${formatInr(filteredEstInr / div)}</strong> · Actual: <strong style="color:var(--accent);">${formatInr(filteredActInr / div)}</strong>
            </div>
          </div>

          <div class="chip-row">
            ${["All", "Flights & Stay", "Dining & Sights", "Transport", "Docs & Prep"]
              .map(
                (cat) => `
              <button class="filter-chip ${state.budgetFilterCat === cat ? "active" : ""}" data-action="set-budget-cat" data-val="${esc(cat)}">
                ${cat === "All" ? "All categories" : esc(cat)}
              </button>
            `
              )
              .join("")}
          </div>

          <div class="section-stack" style="gap:10px;">
            ${filteredBookings
              .map((b) => {
                const est = bookingAmounts(b);
                const act = state.bookingActuals[b.id];
                const hasAct = act && act.amount !== "" && act.amount !== null && act.amount !== undefined;
                const actCurr = (act && act.currency) || b.currency || "JPY";
                const actConv = hasAct ? toInrAndJpy(act.amount, actCurr) : null;
                const isBooked = !!state.bookedItems[b.id];

                let varianceHtml = `<span class="variance-pill is-even">No actual</span>`;
                if (hasAct && est) {
                  const diffInr = Math.round((actConv.inr - est.inr) / div);
                  if (Math.abs(diffInr) < 5) {
                    varianceHtml = `<span class="variance-pill is-even">On est.</span>`;
                  } else if (diffInr < 0) {
                    varianceHtml = `<span class="variance-pill is-saved">-${formatInr(Math.abs(diffInr))} saved</span>`;
                  } else {
                    varianceHtml = `<span class="variance-pill is-over">+${formatInr(diffInr)} over</span>`;
                  }
                } else if (hasAct && !est) {
                  varianceHtml = `<span class="variance-pill is-even">${formatInr(actConv.inr / div)}</span>`;
                }

                return `
                  <article class="card budget-booking-row ${isBooked ? "is-done" : ""}">
                    <div class="budget-booking-head">
                      <div>
                        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:4px;">
                          <span class="badge badge-neutral">#${b.num} · ${esc(b.category)}</span>
                          ${isBooked ? `<span class="badge booking-status-booked">Booked</span>` : ""}
                        </div>
                        <h3 class="budget-booking-title">${esc(b.item)}</h3>
                      </div>
                      <button class="stop-done-btn ${isBooked ? "checked" : ""}" data-action="toggle-booking" data-id="${esc(b.id)}" aria-label="Mark ${esc(b.item)} as booked">
                        ${ICONS.check}
                      </button>
                    </div>

                    <div class="budget-amounts-grid">
                      <div style="font-size:13px; color:var(--ink-secondary);">
                        <strong>Est:</strong> ${est ? `${esc(est.primary)} <span style="color:var(--ink-muted);">(${esc(est.secondary)})</span>` : "TBD"}
                      </div>
                      <div class="budget-actual-controls">
                        <button class="budget-mini-btn" data-action="toggle-actual-currency" data-id="${esc(b.id)}" title="Switch currency">${actCurr === "INR" ? "₹" : "¥"}</button>
                        <input
                          class="budget-actual-input"
                          type="number"
                          inputmode="decimal"
                          min="0"
                          step="any"
                          placeholder="Actual"
                          value="${hasAct ? esc(act.amount) : ""}"
                          data-action="update-booking-actual"
                          data-id="${esc(b.id)}"
                          aria-label="Actual expense for ${esc(b.item)}"
                        />
                        ${
                          est
                            ? `<button class="budget-mini-btn" data-action="match-booking-est" data-id="${esc(b.id)}" title="Copy estimate">= Est</button>`
                            : ""
                        }
                        ${
                          hasAct
                            ? `<button class="budget-mini-btn" data-action="clear-booking-actual" data-id="${esc(b.id)}" title="Clear actual">✕</button>`
                            : ""
                        }
                      </div>
                      <div style="justify-self:end;">${varianceHtml}</div>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- Category-by-Category Planned vs Actual -->
        <section class="card">
          <span class="section-kicker">10-Category Rollup</span>
          <h2 class="section-title" style="font-size:20px;">Planned vs. Actual by Category</h2>
          <div class="budget-list" style="margin-top:12px;">
            ${Object.values(catTotals)
              .map((c) => {
                const pct = c.plannedInr > 0 ? Math.round((c.actualInr / c.plannedInr) * 100) : 0;
                const barCls = pct > 100 ? "is-over" : pct >= 85 ? "is-warn" : "";
                return `
                  <div class="budget-row">
                    <div class="budget-row-top">
                      <span class="budget-cat">${esc(c.name)}</span>
                      <span class="budget-amt">
                        <strong style="color:${pct > 100 ? "var(--accent)" : "var(--ink)"};">${formatInr(c.actualInr / div)}</strong>
                        <span style="color:var(--ink-muted);"> / ${formatInr(c.plannedInr / div)}</span>
                      </span>
                    </div>
                    <div class="budget-progress-track" style="height:8px;">
                      <div class="budget-progress-fill ${barCls}" style="width:${c.actualInr > 0 ? Math.min(100, Math.max(3, pct)) : 0}%"></div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- On-Trip Custom Expenses & Payment Split -->
        <section class="card section-stack" style="gap:12px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <span class="section-kicker">On-Trip Ledger</span>
              <h2 class="section-title" style="font-size:20px;">Custom Expenses (${customList.length})</h2>
            </div>
            <div class="payment-split-bar">
              <span><strong>Cash:</strong> ${formatJpy(cashSpentJpy / div)}</span>
              <span><strong>Card:</strong> ${formatJpy(cardSpentJpy / div)}</span>
              <span><strong>ICOCA:</strong> ${formatJpy(icocaSpentJpy / div)}</span>
            </div>
          </div>

          ${
            customList.length === 0
              ? `<p style="margin:0; font-size:13.5px; color:var(--ink-muted);">No custom on-trip expenses logged yet. Tap <strong>+ Add On-Trip Expense</strong> above to record meals, konbini snacks, or transit.</p>`
              : `
            <div class="section-stack" style="gap:8px;">
              ${customList
                .slice()
                .reverse()
                .map((ex) => {
                  const conv = toInrAndJpy(ex.amount, ex.currency || "JPY");
                  return `
                    <div class="expense-item-row">
                      <div>
                        <div style="font-weight:700; font-size:14.5px; color:var(--ink);">${esc(ex.title)}</div>
                        <div style="font-size:12px; color:var(--ink-muted);">
                          ${esc(ex.day)} · ${esc(ex.category)} · <strong>${esc(ex.method)}</strong>
                        </div>
                      </div>
                      <div style="display:flex; align-items:center; gap:10px;">
                        <div style="text-align:right;">
                          <div style="font-weight:700; color:var(--accent); font-size:14px;">${ex.currency === "INR" ? formatInr(ex.amount / div) : formatJpy(ex.amount / div)}</div>
                          <div style="font-size:11.5px; color:var(--ink-muted);">~${ex.currency === "INR" ? formatJpy(conv.jpy / div) : formatInr(conv.inr / div)}</div>
                        </div>
                        <button class="budget-mini-btn" data-action="delete-custom-expense" data-id="${esc(ex.id)}" aria-label="Delete ${esc(ex.title)}">✕</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
          }
        </section>
      </div>
    `;
  }

  function renderBookings() {
    const items = DATA.bookings || [];
    const subTabBar = `
      <div class="section-stack" style="gap:14px;">
        <div class="section-header">
          <span class="section-kicker">Finances &amp; Reservations</span>
          <h1 class="section-title">Budget &amp; Bookings</h1>
          <p class="section-desc">Compare estimated vs. actual booking costs, log on-trip expenses, and manage reservation deadlines.</p>
        </div>

        <div class="subtabs-wrap" role="tablist">
          <button class="subtab-btn ${state.bookingsSubTab === "budget" ? "active" : ""}" data-action="set-bookings-subtab" data-val="budget">Budget Tracker</button>
          <button class="subtab-btn ${state.bookingsSubTab === "bookings" ? "active" : ""}" data-action="set-bookings-subtab" data-val="bookings">Bookings (${items.length})</button>
        </div>
      </div>
    `;

    if (state.bookingsSubTab === "budget") {
      return `
        <div class="section-stack">
          ${subTabBar}
          ${renderBudgetTracker()}
        </div>
      `;
    }
    const coreItems = items.filter((b) => b.defaultStatus !== "Optional");
    const bookedCoreCount = coreItems.filter((b) => !!state.bookedItems[b.id]).length;

    let coreTotalInr = 0;
    let coreTotalJpy = 0;
    let bookedInr = 0;

    coreItems.forEach((b) => {
      const amt = bookingAmounts(b);
      if (!amt) return;
      coreTotalInr += amt.inr;
      coreTotalJpy += amt.jpy;
      if (state.bookedItems[b.id]) bookedInr += amt.inr;
    });

    const filtered = items.filter((b) => {
      const isBooked = !!state.bookedItems[b.id];
      const status = isBooked ? "Booked" : b.defaultStatus;
      if (state.bookingsStatusFilter !== "All" && status !== state.bookingsStatusFilter) return false;
      if (state.bookingsCategoryFilter !== "All" && bookingGroup(b.category) !== state.bookingsCategoryFilter) return false;
      return true;
    });

    const statusCounts = {
      All: items.length,
      "To book": items.filter((b) => !state.bookedItems[b.id] && b.defaultStatus === "To book").length,
      Booked: items.filter((b) => !!state.bookedItems[b.id]).length,
      Optional: items.filter((b) => !state.bookedItems[b.id] && b.defaultStatus === "Optional").length
    };

    return `
      <div class="section-stack">
        ${subTabBar}

        <div class="card progress-summary-card">
          <div>
            <span class="section-kicker">Core Plan Total (excl. Optional)</span>
            <div style="font-weight:700; font-size:17px;">${formatInr(coreTotalInr)} <span style="color:var(--ink-muted); font-weight:600; font-size:14px;">(~${formatJpy(coreTotalJpy)})</span></div>
            <div style="font-size:12.5px; color:var(--ink-secondary); margin-top:2px;">Booked so far: <strong>${formatInr(bookedInr)}</strong> · Remaining: <strong>${formatInr(Math.max(0, coreTotalInr - bookedInr))}</strong></div>
          </div>
          <div class="progress-stats">
            <div class="stat-item" style="text-align:right;">
              <span class="stat-val">${bookedCoreCount}/${coreItems.length}</span>
              <span class="stat-lbl">Core booked</span>
            </div>
          </div>
        </div>

        <div class="section-stack" style="gap:8px;">
          <div class="chip-row">
            ${["All", "To book", "Booked", "Optional"]
              .map(
                (st) => `
              <button class="filter-chip ${state.bookingsStatusFilter === st ? "active" : ""}" data-action="set-bookings-status" data-val="${esc(st)}">
                ${esc(st)} (${statusCounts[st]})
              </button>
            `
              )
              .join("")}
          </div>

          <div class="chip-row">
            ${["All", "Flights & Stay", "Dining & Sights", "Transport", "Docs & Prep"]
              .map(
                (cat) => `
              <button class="filter-chip ${state.bookingsCategoryFilter === cat ? "active" : ""}" data-action="set-bookings-cat" data-val="${esc(cat)}">
                ${cat === "All" ? "All categories" : esc(cat)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        ${
          filtered.length === 0
            ? `
          <div class="empty-state card">
            <strong>No bookings match these filters</strong>
            <p style="margin:6px 0 12px; font-size:13.5px; color:var(--ink-secondary);">Try switching the status or category filter above.</p>
            <button class="btn-secondary" data-action="reset-bookings-filters">Reset filters</button>
          </div>
        `
            : `
          <div class="grid-2">
            ${filtered
              .map((b) => {
                const isBooked = !!state.bookedItems[b.id];
                const statusLabel = isBooked ? "Booked" : b.defaultStatus;
                const amt = bookingAmounts(b);
                const bookBy = formatBookBy(b.bookBy);
                const hasConflict = b.notes && b.notes.includes("CONFLICT:");
                return `
                  <article class="card booking-card ${isBooked ? "is-done" : ""}">
                    <div class="booking-card-top">
                      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                        <span class="badge badge-neutral">#${b.num} · ${esc(b.category)}</span>
                        <span class="badge ${isBooked ? "booking-status-booked" : b.defaultStatus === "Optional" ? "booking-status-optional" : "booking-status-pending"}">${esc(statusLabel)}</span>
                        ${
                          !isBooked && bookBy.urgency !== "normal"
                            ? `<span class="badge ${bookBy.urgency === "overdue" ? "badge-caution" : "prio-must"}">${esc(bookBy.hint)}</span>`
                            : ""
                        }
                      </div>
                      <button class="stop-done-btn ${isBooked ? "checked" : ""}" data-action="toggle-booking" data-id="${esc(b.id)}" aria-label="Mark ${esc(b.item)} as booked" title="${isBooked ? "Mark as to book" : "Mark as booked"}">
                        ${ICONS.check}
                      </button>
                    </div>

                    <h2 class="booking-title">${esc(b.item)}</h2>

                    <div class="booking-meta-row">
                      <span><strong>For:</strong> ${esc(b.forDates)}</span>
                      <span><strong>Book by:</strong> ${esc(bookBy.label)}</span>
                    </div>

                    <div class="booking-cost-row">
                      ${
                        amt
                          ? `<span class="booking-cost-primary">${esc(amt.primary)}</span> <span class="booking-cost-sec">(~${esc(amt.secondary)})</span>`
                          : `<span class="booking-cost-sec">Price TBD (add when booking)</span>`
                      }
                    </div>

                    <p class="booking-details">${esc(b.details)}</p>

                    <div class="booking-where">
                      <strong>Where:</strong> ${esc(b.whereToBook)}
                    </div>

                    ${
                      b.notes
                        ? `<div class="booking-notes ${hasConflict ? "is-conflict" : ""}">${esc(b.notes)}</div>`
                        : ""
                    }

                    ${
                      b.link
                        ? `
                      <div class="booking-card-actions">
                        <a class="map-link-btn" href="${esc(b.link)}" target="_blank" rel="noopener noreferrer">${ICONS.external} Open Seller / Info</a>
                      </div>
                    `
                        : ""
                    }
                  </article>
                `;
              })
              .join("")}
          </div>
        `
        }
      </div>
    `;
  }

  /* ---------- Full-Screen Vegan Staff Modal ---------- */
  function renderVeganModalBody() {
    const body = document.getElementById("vegan-modal-body");
    if (!body) return;
    const core = DATA.veganCard.phrases.filter((p) => p.core);
    const questions = DATA.veganCard.phrases.filter((p) => !p.core);

    body.innerHTML = `
      <div class="staff-main-box">
        ${core
          .map(
            (p) => `
          <div style="margin-bottom:12px;">
            <div class="staff-jp-large">${esc(p.jp)}</div>
            <div class="staff-en-sub">${esc(p.en)}</div>
          </div>
        `
          )
          .join("")}
      </div>
      <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted);">
        Tap a question below to highlight it for staff:
      </div>
      ${questions
        .map(
          (q) => `
        <button class="staff-question-btn ${state.highlightedStaffQ === q.id ? "highlighted" : ""}" data-action="highlight-staff-q" data-id="${esc(q.id)}">
          <span class="staff-q-jp">${esc(q.jp)}</span>
          <span class="staff-q-en">${esc(q.en)} · <em>${esc(q.romaji)}</em></span>
        </button>
      `
        )
        .join("")}
    `;
  }

  function openModalEl(el) {
    if (!el) return;
    el.classList.remove("hidden", "is-closing");
    requestAnimationFrame(() => {
      el.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeModalEl(el) {
    if (!el || el.classList.contains("hidden")) return;
    el.classList.remove("is-open");
    el.classList.add("is-closing");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (el.classList.contains("is-closing")) {
        el.classList.add("hidden");
        el.classList.remove("is-closing");
      }
    }, 170);
  }

  function openVeganModal() {
    renderVeganModalBody();
    openModalEl(document.getElementById("vegan-modal"));
  }

  function closeVeganModal() {
    closeModalEl(document.getElementById("vegan-modal"));
  }

  /* ---------- Currency Converter Modal ---------- */
  function openConverterModal() {
    const rateInput = document.getElementById("conv-rate");
    const jpyInput = document.getElementById("conv-jpy");
    const inrInput = document.getElementById("conv-inr");
    rateInput.value = Number(state.exchangeRate).toFixed(2);
    const yen = parseFloat(jpyInput.value) || 1000;
    inrInput.value = Math.round(yen * state.exchangeRate);
    openModalEl(document.getElementById("converter-modal"));
  }

  function closeConverterModal() {
    closeModalEl(document.getElementById("converter-modal"));
  }

  function triggerToggleAnim(action, id) {
    if (!id) return;
    const selector = `[data-action="${CSS.escape(action)}"][data-id="${CSS.escape(id)}"]`;
    const btn = document.querySelector(selector);
    if (!btn) return;
    btn.classList.add("just-toggled");
    setTimeout(() => btn.classList.remove("just-toggled"), 320);
  }

  /* ---------- Main Render ---------- */
  function render(options) {
    const animate = Boolean(options && options.animate);
    syncNavUI();
    const mount = document.getElementById("main-content");
    if (!mount) return;

    mount.classList.remove("view-animate");
    if (animate) {
      void mount.offsetWidth;
      mount.classList.add("view-animate");
    }

    if (state.activeTab === "overview") mount.innerHTML = renderOverview();
    else if (state.activeTab === "itinerary") mount.innerHTML = renderItinerary();
    else if (state.activeTab === "vegan") mount.innerHTML = renderVegan();
    else if (state.activeTab === "stays") mount.innerHTML = renderStays();
    else if (state.activeTab === "fuji") mount.innerHTML = renderFujiCrowdsShop();
    else if (state.activeTab === "bookings") mount.innerHTML = renderBookings();

    // Center active day pill in mobile horizontal strip
    const activeDayPill = document.querySelector(".day-pill.active");
    if (activeDayPill && activeDayPill.scrollIntoView) {
      try {
        activeDayPill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      } catch {}
    }

    // Re-attach live search input listener without losing focus when typing
    const searchEl = document.getElementById("itinerary-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart;
        state.searchQuery = val;
        saveState();
        render();
        const fresh = document.getElementById("itinerary-search");
        if (fresh) {
          fresh.focus();
          try {
            fresh.setSelectionRange(pos, pos);
          } catch {}
        }
      });
    }
  }

  /* ---------- Global Event Delegation ---------- */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      setTab(navBtn.getAttribute("data-nav"));
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;

    const action = actionEl.getAttribute("data-action");
    const val = actionEl.getAttribute("data-val");
    const id = actionEl.getAttribute("data-id");

    switch (action) {
      case "go-day": {
        state.selectedDay = parseInt(actionEl.getAttribute("data-day"), 10) || 1;
        setTab("itinerary");
        break;
      }
      case "select-day": {
        const nextDay = parseInt(actionEl.getAttribute("data-day"), 10) || 1;
        const changed = state.selectedDay !== nextDay;
        state.selectedDay = nextDay;
        saveState();
        render({ animate: changed });
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      }
      case "toggle-tired": {
        state.tiredMode = !state.tiredMode;
        saveState();
        render();
        break;
      }
      case "toggle-search-all": {
        state.searchAllDays = !state.searchAllDays;
        saveState();
        render();
        break;
      }
      case "clear-search": {
        state.searchQuery = "";
        saveState();
        render();
        break;
      }
      case "set-type-filter": {
        state.typeFilter = val;
        saveState();
        render();
        break;
      }
      case "reset-itinerary-filters": {
        state.tiredMode = false;
        state.typeFilter = "All";
        state.priorityFilter = "All";
        state.searchQuery = "";
        state.searchAllDays = false;
        saveState();
        render();
        break;
      }
      case "toggle-done": {
        if (state.doneStops[id]) delete state.doneStops[id];
        else state.doneStops[id] = true;
        saveState();
        render();
        triggerToggleAnim("toggle-done", id);
        break;
      }
      case "toggle-stamp": {
        if (state.goshuinStamps[id]) delete state.goshuinStamps[id];
        else state.goshuinStamps[id] = true;
        saveState();
        render();
        triggerToggleAnim("toggle-stamp", id);
        break;
      }
      case "toggle-shop": {
        if (state.boughtShopping[id]) delete state.boughtShopping[id];
        else state.boughtShopping[id] = true;
        saveState();
        render();
        triggerToggleAnim("toggle-shop", id);
        break;
      }
      case "set-vegan-sub": {
        const changed = state.veganSubTab !== val;
        state.veganSubTab = val;
        saveState();
        render({ animate: changed });
        break;
      }
      case "set-vegan-city": {
        state.veganCityFilter = val;
        saveState();
        render();
        break;
      }
      case "toggle-fully-vegan": {
        state.fullyVeganOnly = !state.fullyVeganOnly;
        saveState();
        render();
        break;
      }
      case "set-stays-sub": {
        const changed = state.staysSubTab !== val;
        state.staysSubTab = val;
        saveState();
        render({ animate: changed });
        break;
      }
      case "set-fuji-sub": {
        const changed = state.fujiSubTab !== val;
        state.fujiSubTab = val;
        saveState();
        render({ animate: changed });
        break;
      }
      case "set-crowd-city": {
        state.crowdCityFilter = val;
        saveState();
        render();
        break;
      }
      case "set-shop-city": {
        state.shopCityFilter = val;
        saveState();
        render();
        break;
      }
      case "toggle-booking": {
        if (state.bookedItems[id]) delete state.bookedItems[id];
        else state.bookedItems[id] = true;
        saveState();
        render();
        triggerToggleAnim("toggle-booking", id);
        break;
      }
      case "set-bookings-cat": {
        state.bookingsCategoryFilter = val;
        saveState();
        render();
        break;
      }
      case "set-bookings-status": {
        state.bookingsStatusFilter = val;
        saveState();
        render();
        break;
      }
      case "reset-bookings-filters": {
        state.bookingsCategoryFilter = "All";
        state.bookingsStatusFilter = "All";
        saveState();
        render();
        break;
      }
      case "set-bookings-subtab": {
        state.bookingsSubTab = val;
        saveState();
        render();
        break;
      }
      case "go-budget-tracker": {
        state.bookingsSubTab = "budget";
        setTab("bookings");
        break;
      }
      case "toggle-per-person": {
        state.budgetShowPerPerson = !state.budgetShowPerPerson;
        saveState();
        render();
        break;
      }
      case "toggle-add-expense": {
        state.showAddExpenseForm = !state.showAddExpenseForm;
        saveState();
        render();
        break;
      }
      case "set-budget-cat": {
        state.budgetFilterCat = val;
        saveState();
        render();
        break;
      }
      case "match-booking-est": {
        const b = (DATA.bookings || []).find((x) => x.id === id);
        if (b && b.estAmount !== null && b.estAmount !== undefined) {
          state.bookingActuals[id] = { amount: b.estAmount, currency: b.currency || "JPY" };
          state.bookedItems[id] = true;
          saveState();
          render();
        }
        break;
      }
      case "clear-booking-actual": {
        delete state.bookingActuals[id];
        saveState();
        render();
        break;
      }
      case "toggle-actual-currency": {
        const b = (DATA.bookings || []).find((x) => x.id === id);
        const cur = state.bookingActuals[id] || { amount: "", currency: (b && b.currency) || "JPY" };
        cur.currency = cur.currency === "INR" ? "JPY" : "INR";
        state.bookingActuals[id] = cur;
        saveState();
        render();
        break;
      }
      case "delete-custom-expense": {
        state.customExpenses = (state.customExpenses || []).filter((x) => x.id !== id);
        saveState();
        render();
        break;
      }
      case "export-budget-json": {
        const payload = {
          exportedAt: new Date().toISOString(),
          exchangeRate: state.exchangeRate,
          bookedItems: state.bookedItems,
          bookingActuals: state.bookingActuals,
          customExpenses: state.customExpenses
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "japan-2027-budget-backup.json";
        a.click();
        URL.revokeObjectURL(url);
        break;
      }
      case "open-vegan-modal": {
        openVeganModal();
        break;
      }
      case "highlight-staff-q": {
        state.highlightedStaffQ = state.highlightedStaffQ === id ? null : id;
        saveState();
        renderVeganModalBody();
        break;
      }
      case "copy-text": {
        const text = actionEl.getAttribute("data-text") || "";
        actionEl.classList.add("copied");
        setTimeout(() => actionEl.classList.remove("copied"), 1100);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("Copied Japanese phrase"));
        } else {
          showToast("Phrase ready to show");
        }
        break;
      }
    }
  });

  /* ---------- Modal & Converter Listeners ---------- */
  document.getElementById("theme-toggle-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    btn.classList.remove("just-toggled");
    void btn.offsetWidth;
    btn.classList.add("just-toggled");
    setTimeout(() => btn.classList.remove("just-toggled"), 300);
  });

  // Subtle sticky header elevation on scroll (passive, zero layout thrash)
  const topHeaderEl = document.querySelector(".top-header");
  if (topHeaderEl) {
    let lastScrolled = false;
    window.addEventListener(
      "scroll",
      () => {
        const isScrolled = window.scrollY > 8;
        if (isScrolled !== lastScrolled) {
          lastScrolled = isScrolled;
          topHeaderEl.classList.toggle("is-scrolled", isScrolled);
        }
      },
      { passive: true }
    );
  }

  document.getElementById("open-vegan-card-btn").addEventListener("click", openVeganModal);
  document.getElementById("close-vegan-modal").addEventListener("click", closeVeganModal);
  document.getElementById("vegan-modal").addEventListener("click", (e) => {
    if (e.target.id === "vegan-modal") closeVeganModal();
  });

  document.getElementById("open-converter-btn").addEventListener("click", openConverterModal);
  document.getElementById("close-converter-modal").addEventListener("click", closeConverterModal);
  document.getElementById("converter-modal").addEventListener("click", (e) => {
    if (e.target.id === "converter-modal") closeConverterModal();
  });

  const convJpy = document.getElementById("conv-jpy");
  const convInr = document.getElementById("conv-inr");
  const convRate = document.getElementById("conv-rate");

  convJpy.addEventListener("input", () => {
    const yen = parseFloat(convJpy.value);
    if (!isNaN(yen)) convInr.value = Math.round(yen * state.exchangeRate);
    else convInr.value = "";
  });

  convInr.addEventListener("input", () => {
    const inr = parseFloat(convInr.value);
    if (!isNaN(inr) && state.exchangeRate > 0) convJpy.value = Math.round(inr / state.exchangeRate);
    else convJpy.value = "";
  });

  convRate.addEventListener("input", () => {
    const r = parseFloat(convRate.value);
    if (!isNaN(r) && r > 0 && r <= 10) {
      state.exchangeRate = r;
      saveState();
      const yen = parseFloat(convJpy.value);
      if (!isNaN(yen)) convInr.value = Math.round(yen * r);
      render();
    }
  });

  document.getElementById("reset-rate-btn").addEventListener("click", () => {
    state.exchangeRate = DATA.meta.defaultExchangeRate;
    convRate.value = Number(state.exchangeRate).toFixed(2);
    const yen = parseFloat(convJpy.value) || 1000;
    convInr.value = Math.round(yen * state.exchangeRate);
    saveState();
    render();
  });

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const yen = parseFloat(chip.getAttribute("data-yen"));
      convJpy.value = yen;
      convInr.value = Math.round(yen * state.exchangeRate);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVeganModal();
      closeConverterModal();
    }
  });

  document.addEventListener("change", (e) => {
    const target = e.target;
    if (target && target.matches && target.matches('[data-action="update-booking-actual"]')) {
      const id = target.getAttribute("data-id");
      const raw = target.value.trim();
      if (raw === "") {
        delete state.bookingActuals[id];
      } else {
        const num = parseFloat(raw);
        if (Number.isFinite(num) && num >= 0) {
          const b = (DATA.bookings || []).find((x) => x.id === id);
          const prev = state.bookingActuals[id];
          state.bookingActuals[id] = {
            amount: num,
            currency: (prev && prev.currency) || (b && b.currency) || "JPY"
          };
          state.bookedItems[id] = true;
        }
      }
      saveState();
      render();
    } else if (target && target.id === "import-budget-file" && target.files && target.files[0]) {
      const file = target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (parsed.bookingActuals && typeof parsed.bookingActuals === "object") {
            state.bookingActuals = parsed.bookingActuals;
          }
          if (Array.isArray(parsed.customExpenses)) {
            state.customExpenses = parsed.customExpenses;
          }
          if (parsed.bookedItems && typeof parsed.bookedItems === "object") {
            state.bookedItems = Object.assign({}, state.bookedItems, parsed.bookedItems);
          }
          saveState();
          render();
        } catch {
          alert("Could not import JSON: invalid budget backup file.");
        }
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "add-expense-form") {
      e.preventDefault();
      const title = document.getElementById("exp-title").value.trim();
      const amount = parseFloat(document.getElementById("exp-amount").value);
      const currency = document.getElementById("exp-currency").value || "JPY";
      const category = document.getElementById("exp-cat").value;
      const day = document.getElementById("exp-day").value;
      const method = document.getElementById("exp-method").value || "Cash";
      if (!title || !Number.isFinite(amount) || amount < 0) return;

      state.customExpenses = state.customExpenses || [];
      state.customExpenses.push({
        id: "exp-" + Date.now(),
        title,
        amount,
        currency,
        category,
        day,
        method
      });
      state.showAddExpenseForm = false;
      saveState();
      render();
    }
  });

  // Initial render
  render({ animate: true });
})();
