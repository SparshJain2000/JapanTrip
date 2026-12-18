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
    konbiniStatusFilter: "all",
    konbiniCategoryFilter: "all",
    konbiniStoreFilter: "All",
    konbiniSearchQuery: "",
    snackAreaFilter: "All",
    veganCityFilter: "All",
    veganCategoryFilter: "All",
    veganPriceFilter: "All",
    fullyVeganOnly: false,
    veganFavOnly: false,
    favouriteRestaurants: {},
    staysSubTab: "hotels",
    fujiSubTab: "mtfuji",
    crowdCityFilter: "All",
    shopCityFilter: "All",
    itineraryView: "timeline",
    expandedStops: {},
    travelMode: false,
    travelModeDay: null,
    bookingsCategoryFilter: "All",
    bookingsStatusFilter: "All",
    bookingsSubTab: "budget",
    bookingMeta: {},
    budgetShowPerPerson: false,
    budgetFilterCat: "All",
    budgetFilterCity: "All",
    budgetFilterPayer: "All",
    editingExpenseId: null,
    bookingActuals: {},
    customExpenses: [],
    showAddExpenseForm: false,
    prepDone: {},
    customPrepTasks: [],
    packingDone: {},
    customPackingItems: [],
    toolkitSubTab: "phrases",
    phraseCategoryFilter: "All",
    exchangeRate: DATA.meta.defaultExchangeRate,
    theme: "light",
    doneStops: {},
    goshuinStamps: {},
    boughtShopping: {},
    bookedItems: {},
    highlightedStaffQ: null
  };

  function loadState() {
    let loaded;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      loaded = Object.assign({}, defaultState, saved);
    } catch {
      loaded = Object.assign({}, defaultState);
    }
    loaded.bookedItems = isPlainObject(loaded.bookedItems) ? loaded.bookedItems : {};
    loaded.bookingMeta = isPlainObject(loaded.bookingMeta) ? loaded.bookingMeta : {};
    loaded.bookingActuals = isPlainObject(loaded.bookingActuals) ? loaded.bookingActuals : {};
    (DATA.bookings || []).forEach((b) => {
      if (b.defaultStatus === "Booked") {
        const meta = loaded.bookingMeta[b.id] || {};
        const userSetNotBooked =
          meta.status === "Not started" || meta.status === "Pending" || meta.status === "Cancelled";
        if (!userSetNotBooked && loaded.bookedItems[b.id] === undefined) {
          loaded.bookedItems[b.id] = true;
        }
        if (b.defaultActual && !loaded.bookingActuals[b.id]) {
          loaded.bookingActuals[b.id] = Object.assign({}, b.defaultActual);
        }
        if (b.defaultMeta) {
          loaded.bookingMeta[b.id] = Object.assign({}, b.defaultMeta, meta);
        }
      }
    });
    return loaded;
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors in private mode
    }
  }

  function isPlainObject(val) {
    return !!val && typeof val === "object" && !Array.isArray(val);
  }

  function buildBackupPayload() {
    const bookingsSnapshot = (DATA.bookings || []).map((b) => {
      const meta = (state.bookingMeta && state.bookingMeta[b.id]) || {};
      const isBooked = !!state.bookedItems[b.id];
      const status = meta.status || (isBooked ? "Booked" : b.defaultStatus === "Optional" ? "Optional" : "Pending");
      const actual = state.bookingActuals && state.bookingActuals[b.id] ? state.bookingActuals[b.id] : null;
      return {
        id: b.id,
        num: b.num,
        category: b.category,
        item: b.item,
        forDates: b.forDates,
        bookBy: b.bookBy,
        booked: isBooked,
        status,
        ref: meta.ref || "",
        cancelBy: meta.cancelBy || "",
        notes: meta.notes || "",
        actual
      };
    });

    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      exchangeRate: state.exchangeRate,
      theme: state.theme,
      budgetShowPerPerson: state.budgetShowPerPerson,
      bookedItems: state.bookedItems || {},
      bookingMeta: state.bookingMeta || {},
      bookingActuals: state.bookingActuals || {},
      customExpenses: state.customExpenses || [],
      bookingsSnapshot,
      prepDone: state.prepDone || {},
      customPrepTasks: state.customPrepTasks || [],
      packingDone: state.packingDone || {},
      customPackingItems: state.customPackingItems || [],
      doneStops: state.doneStops || {},
      goshuinStamps: state.goshuinStamps || {},
      boughtShopping: state.boughtShopping || {},
      favouriteRestaurants: state.favouriteRestaurants || {}
    };
  }

  function restoreBackupPayload(parsed) {
    if (!isPlainObject(parsed)) {
      throw new Error("Invalid backup payload");
    }

    if (typeof parsed.exchangeRate === "number" && Number.isFinite(parsed.exchangeRate) && parsed.exchangeRate > 0 && parsed.exchangeRate <= 10) {
      state.exchangeRate = parsed.exchangeRate;
    }
    if (parsed.theme === "light" || parsed.theme === "dark") {
      state.theme = parsed.theme;
      applyTheme();
    }
    if (typeof parsed.budgetShowPerPerson === "boolean") {
      state.budgetShowPerPerson = parsed.budgetShowPerPerson;
    }

    const objectFields = [
      "bookedItems",
      "bookingMeta",
      "bookingActuals",
      "prepDone",
      "packingDone",
      "doneStops",
      "goshuinStamps",
      "boughtShopping",
      "favouriteRestaurants"
    ];
    objectFields.forEach((key) => {
      if (isPlainObject(parsed[key])) {
        state[key] = Object.assign({}, parsed[key]);
      }
    });

    const arrayFields = ["customExpenses", "customPrepTasks", "customPackingItems"];
    arrayFields.forEach((key) => {
      if (Array.isArray(parsed[key])) {
        state[key] = parsed[key].slice();
      }
    });

    if (!isPlainObject(parsed.bookingMeta) && Array.isArray(parsed.bookingsSnapshot)) {
      const rebuiltMeta = {};
      const rebuiltBooked = isPlainObject(parsed.bookedItems) ? Object.assign({}, parsed.bookedItems) : {};
      const rebuiltActuals = isPlainObject(parsed.bookingActuals) ? Object.assign({}, parsed.bookingActuals) : {};
      parsed.bookingsSnapshot.forEach((snap) => {
        if (!isPlainObject(snap) || !snap.id) return;
        const entry = {};
        if (snap.status) entry.status = snap.status;
        if (snap.ref) entry.ref = snap.ref;
        if (snap.cancelBy) entry.cancelBy = snap.cancelBy;
        if (snap.notes) entry.notes = snap.notes;
        if (Object.keys(entry).length > 0) rebuiltMeta[snap.id] = entry;
        if (snap.booked) rebuiltBooked[snap.id] = true;
        if (isPlainObject(snap.actual)) rebuiltActuals[snap.id] = snap.actual;
      });
      state.bookingMeta = rebuiltMeta;
      state.bookedItems = rebuiltBooked;
      state.bookingActuals = rebuiltActuals;
    }

    saveState();
    render();
    showToast("Restored backup from JSON");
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
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>`,
    chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  };

  function getTripCountdown() {
    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const start = new Date("2027-03-20T00:00:00+09:00");
    const end = new Date("2027-03-30T23:59:59+09:00");
    if (now < start) {
      const diffDays = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
      return { status: "before", label: `${diffDays} days to Japan`, dayNum: 1 };
    }
    if (now <= end) {
      const dayIdx = Math.min(11, Math.max(1, Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1));
      return { status: "during", label: `In Japan · Day ${dayIdx} (${todayIso})`, dayNum: dayIdx };
    }
    return { status: "after", label: "Trip completed · Mar 2027", dayNum: 1 };
  }

  function getPrepSummary() {
    const bookings = DATA.bookings || [];
    const prepList = [...(DATA.prepChecklist || []), ...(state.customPrepTasks || [])];
    const isBooked = (b) => {
      const meta = state.bookingMeta && state.bookingMeta[b.id];
      if (meta && meta.status) return meta.status === "Booked" || meta.status === "Paid";
      return !!state.bookedItems[b.id];
    };
    const isCancelled = (b) => {
      const meta = state.bookingMeta && state.bookingMeta[b.id];
      return meta && meta.status === "Cancelled";
    };

    const byCat = (catMatch) => {
      const list = bookings.filter((b) => catMatch(b.category) && b.defaultStatus !== "Optional" && !isCancelled(b));
      const done = list.filter(isBooked).length;
      return { done, total: list.length };
    };

    const visa = byCat((c) => c === "Visa");
    const flights = byCat((c) => c === "Flights");
    const hotels = byCat((c) => c === "Hotels");
    const attractions = byCat((c) => c === "Dining" || c === "Attraction");
    const prepDoneCount = prepList.filter((p) => !!state.prepDone[p.id]).length;
    const totalTasks = visa.total + flights.total + hotels.total + attractions.total + prepList.length;
    const doneTasks = visa.done + flights.done + hotels.done + attractions.done + prepDoneCount;
    const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    return {
      pct,
      doneTasks,
      totalTasks,
      pillars: [
        { label: "Visa", done: visa.done, total: visa.total },
        { label: "Flights", done: flights.done, total: flights.total },
        { label: "Accommodation", done: hotels.done, total: hotels.total },
        { label: "Attractions", done: attractions.done, total: attractions.total },
        { label: "Essentials", done: prepDoneCount, total: prepList.length }
      ]
    };
  }

  function getUpcomingTasks(limit) {
    const today = new Date().toISOString().slice(0, 10);
    const items = [];
    (DATA.bookings || []).forEach((b) => {
      const meta = (state.bookingMeta && state.bookingMeta[b.id]) || {};
      const booked = meta.status ? (meta.status === "Booked" || meta.status === "Paid" || meta.status === "Cancelled") : !!state.bookedItems[b.id];
      if (booked || b.defaultStatus === "Optional") return;
      const due = b.bookBy || "2027-03-20";
      const daysLeft = Math.ceil((new Date(due + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
      items.push({
        id: b.id,
        title: b.item,
        due,
        daysLeft,
        kind: "booking",
        category: b.category
      });
    });
    (DATA.prepChecklist || []).forEach((p) => {
      if (state.prepDone[p.id]) return;
      const due = p.dueDate || "2027-03-18";
      const daysLeft = Math.ceil((new Date(due + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
      items.push({
        id: p.id,
        title: p.title,
        due,
        daysLeft,
        kind: "prep",
        category: p.category
      });
    });
    items.sort((a, b) => a.daysLeft - b.daysLeft);
    return items.slice(0, limit || 4);
  }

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
    const changed = state.activeTab !== tab || state.travelMode;
    state.travelMode = false;
    state.activeTab = tab;
    saveState();
    render({ animate: changed });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncNavUI() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const target = btn.getAttribute("data-nav");
      if (btn.classList.contains("nav-link") || btn.classList.contains("bottom-nav-item")) {
        btn.classList.toggle("active", !state.travelMode && target === state.activeTab);
      }
    });
    const tmBtn = document.getElementById("travel-mode-btn");
    const tmLbl = document.getElementById("travel-mode-label");
    if (tmBtn) {
      tmBtn.classList.toggle("is-active", !!state.travelMode);
      tmBtn.setAttribute("aria-pressed", String(!!state.travelMode));
      tmBtn.setAttribute("title", state.travelMode ? "Exit Travel Mode to Plan Mode" : "Switch to Travel Mode");
    }
    if (tmLbl) {
      tmLbl.textContent = state.travelMode ? "Plan Mode" : "Travel";
    }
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
    const countdown = getTripCountdown();
    const prep = getPrepSummary();
    const upcoming = getUpcomingTasks(4);
    const cityKanji = { osaka: "大阪", kyoto: "京都", tokyo: "東京" };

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
            <span class="hero-pill">20–30 March 2027 · 11 Days</span>
            <span class="hero-pill">${esc(countdown.label)}</span>
            <span class="hero-pill">2 Travellers · 10 Nights</span>
            <span class="hero-pill hero-pill-vegan">${ICONS.leaf} Strictly Vegan</span>
          </div>
          <h1 class="hero-title">Japan 2027 · Osaka, Kyoto &amp; Tokyo</h1>
          <p class="hero-subtitle">A mobile-first cherry-blossom &amp; food guide built for two — complete with step-by-step transit, crowd-beating early starts, and a tap-to-show Japanese vegan card.</p>

          <div class="hero-route-ribbon" aria-label="Trip Route">
            <span class="ribbon-stop">DEL</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Osaka</strong> (2n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Kyoto</strong> (3n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop"><strong>Tokyo</strong> (5n)</span>
            <span class="ribbon-arrow">→</span>
            <span class="ribbon-stop">NRT → DEL</span>
          </div>

          <div class="hero-cta-row">
            <button class="hero-btn-light" data-action="go-day" data-day="${countdown.dayNum}">
              Open Day ${countdown.dayNum} Itinerary →
            </button>
            <button class="hero-btn-ghost" data-action="toggle-travel-mode">
              Switch to Travel Mode
            </button>
            <button class="hero-btn-ghost" data-action="open-vegan-modal">
              ${ICONS.leaf} Vegan Staff Card
            </button>
          </div>
        </section>

        <!-- Quick Access Shortcuts -->
        <section class="quick-access-grid" aria-label="Quick access">
          <button class="quick-access-btn" data-nav="itinerary"><span>📅</span><strong>Itinerary</strong></button>
          <button class="quick-access-btn" data-nav="vegan"><span>🌱</span><strong>Food Guide</strong></button>
          <button class="quick-access-btn" data-nav="stays"><span>🏨</span><strong>Stays &amp; Air</strong></button>
          <button class="quick-access-btn" data-action="go-budget-tracker"><span>💴</span><strong>Budget</strong></button>
          <button class="quick-access-btn" data-action="go-bookings-list"><span>🎫</span><strong>Bookings</strong></button>
          <button class="quick-access-btn" data-nav="toolkit"><span>🧰</span><strong>Toolkit</strong></button>
          <button class="quick-access-btn" data-action="open-converter-modal"><span>⇄</span><strong>¥ ⇄ ₹</strong></button>
          <button class="quick-access-btn" data-action="toggle-travel-mode"><span>🧭</span><strong>Travel Mode</strong></button>
        </section>

        <!-- Preparation Progress & Upcoming Tasks -->
        <section class="grid-2">
          <article class="card section-stack" style="gap:10px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
              <div>
                <span class="section-kicker">Preparation Progress</span>
                <h2 class="section-title" style="font-size:19px;">${prep.doneTasks}/${prep.totalTasks} tasks &amp; bookings ready</h2>
              </div>
              <span class="badge badge-vegan" style="font-size:13px;">${prep.pct}%</span>
            </div>
            <div class="budget-progress-track" style="height:8px;" aria-label="Preparation progress ${prep.pct}%">
              <div class="budget-progress-fill" style="width:${Math.max(2, prep.pct)}%"></div>
            </div>
            <div class="prep-pillars-grid">
              ${prep.pillars
                .map(
                  (p) => `
                <div class="prep-pillar-pill ${p.total > 0 && p.done === p.total ? "is-complete" : ""}">
                  <span>${esc(p.label)}</span>
                  <strong>${p.done}/${p.total}</strong>
                </div>
              `
                )
                .join("")}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:2px;">
              <button class="btn-secondary" style="min-height:36px; font-size:12.5px;" data-action="go-prep-checklist">Open Prep Checklist →</button>
              <button class="btn-secondary" style="min-height:36px; font-size:12.5px;" data-action="go-bookings-list">Manage Bookings →</button>
            </div>
          </article>

          <article class="card section-stack" style="gap:10px;">
            <div>
              <span class="section-kicker">Next Up</span>
              <h2 class="section-title" style="font-size:19px;">Upcoming Deadlines</h2>
            </div>
            ${
              upcoming.length === 0
                ? `<p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">All core bookings and prep tasks are complete!</p>`
                : `<div class="upcoming-list">
                    ${upcoming
                      .map((u) => {
                        const urgLabel =
                          u.daysLeft < 0
                            ? `${Math.abs(u.daysLeft)}d overdue`
                            : u.daysLeft === 0
                            ? "Due today"
                            : u.daysLeft <= 21
                            ? `In ${u.daysLeft}d`
                            : u.due;
                        const urgCls = u.daysLeft < 0 ? "badge-caution" : u.daysLeft <= 21 ? "prio-must" : "badge-neutral";
                        return `
                          <button class="upcoming-row" data-action="${u.kind === "prep" ? "go-prep-checklist" : "go-bookings-list"}">
                            <div class="upcoming-row-main">
                              <span class="upcoming-row-title">${esc(u.title)}</span>
                              <span class="upcoming-row-sub">${esc(u.category)} · Due ${esc(u.due)}</span>
                            </div>
                            <span class="badge ${urgCls}">${esc(urgLabel)}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>`
            }
          </article>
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
              <span class="stat-val">${DATA.veganRestaurants.length}</span>
              <span class="stat-lbl">Vegan spots</span>
            </div>
          </div>
        </section>

        <!-- Three Cities Grid -->
        <section>
          <div class="section-header" style="margin-bottom:12px;">
            <span class="section-kicker">The 10-Night Arc</span>
            <h2 class="section-title">Basecamps &amp; Jump-In</h2>
          </div>
          <div class="grid-3">
            ${DATA.meta.cities
              .map(
                (city) => `
              <article class="card city-card" data-action="go-day" data-day="${city.days[0]}">
                <div class="city-card-top">
                  <div>
                    <div style="display:flex; align-items:center; gap:8px;">
                      <span class="city-kanji-badge" aria-hidden="true">${cityKanji[city.id] || "日本"}</span>
                      <h3 class="city-name">${esc(city.name)}</h3>
                    </div>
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
    const isExpanded = !!state.expandedStops[stop.id];

    let costHtml = "";
    if (stop.cost) {
      const inrPart = stop.costYen ? ` <span class="stop-cost-inr">(~${formatInr(jpyToInr(stop.costYen))})</span>` : "";
      costHtml = `<span class="stop-cost">${esc(stop.cost)}${inrPart}</span>`;
    }

    return `
      <article class="stop-card ${isSkip ? "is-skip" : ""} ${isDone ? "is-done" : ""} ${isExpanded ? "is-expanded" : ""}" data-stop-id="${esc(stop.id)}">
        <div class="stop-top">
          <div class="stop-badges">
            <span class="stop-time">${esc(stop.time)}</span>
            ${dayInfo ? `<span class="badge badge-neutral">Day ${dayInfo.day} · ${esc(dayInfo.shortCity)}</span>` : ""}
            <span class="badge ${typeBadgeClass(stop.type)}">${esc(stop.type)}</span>
            <span class="badge ${priorityBadgeClass(stop.priority)}">${esc(stop.priority)}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button class="stop-expand-btn ${isExpanded ? "is-open" : ""}" data-action="toggle-stop-expand" data-id="${esc(stop.id)}" aria-expanded="${isExpanded}" aria-label="${isExpanded ? "Collapse details" : "Expand details"}" title="${isExpanded ? "Collapse details" : "Expand details"}">
              ${ICONS.chevron}
            </button>
            <button class="stop-done-btn ${isDone ? "checked" : ""}" data-action="toggle-done" data-id="${esc(stop.id)}" aria-label="Mark stop done" title="Mark as visited">
              ${ICONS.check}
            </button>
          </div>
        </div>

        <h3 class="stop-title" data-action="toggle-stop-expand" data-id="${esc(stop.id)}" style="cursor:pointer;">${esc(stop.stop)}</h3>

        ${
          !isExpanded
            ? `
          <p class="stop-desc stop-desc-compact">${esc(stop.whatToDo)}</p>
          <div class="stop-footer">
            <div>${costHtml || `<span class="stop-cost-inr">${stop.gettingThere ? "Tap to view transit & details" : ""}</span>`}</div>
            <div style="display:flex; align-items:center; gap:8px;">
              <button class="text-btn" style="font-size:12px;" data-action="toggle-stop-expand" data-id="${esc(stop.id)}">Details ▾</button>
              <a class="map-link-btn" href="${mapUrl(stop.mapQuery)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.mapPin} Maps
              </a>
            </div>
          </div>
        `
            : `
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
            <div style="display:flex; align-items:center; gap:8px;">
              <a class="map-link-btn" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(stop.mapQuery)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.mapPin} Directions
              </a>
            </div>
          </div>
        `
        }
      </article>
    `;
  }

  function renderStopListItem(stop, dayInfo) {
    const isDone = !!state.doneStops[stop.id];
    const isSkip = stop.priority === "Skip first";
    return `
      <div class="stop-list-row ${isDone ? "is-done" : ""} ${isSkip ? "is-skip" : ""}">
        <button class="stop-done-btn ${isDone ? "checked" : ""}" data-action="toggle-done" data-id="${esc(stop.id)}" aria-label="Mark ${esc(stop.stop)} done">
          ${ICONS.check}
        </button>
        <div class="stop-list-main">
          <div class="stop-list-meta">
            <span class="stop-time">${esc(stop.time)}</span>
            ${dayInfo ? `<span class="badge badge-neutral">Day ${dayInfo.day}</span>` : ""}
            <span class="badge ${typeBadgeClass(stop.type)}">${esc(stop.type)}</span>
            ${stop.cost ? `<span class="stop-cost-inr">${esc(stop.cost)}</span>` : ""}
          </div>
          <div class="stop-list-title">${esc(stop.stop)}</div>
        </div>
        <a class="map-link-btn" style="padding:6px 10px; font-size:12px;" href="${mapUrl(stop.mapQuery)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.mapPin}
        </a>
      </div>
    `;
  }

  function renderItineraryMapView(entries, currentDay) {
    const stops = entries.map((e) => e.stop);
    const dirStops = stops.slice(0, 9);
    let multiRouteUrl = "";
    if (dirStops.length >= 2) {
      const origin = encodeURIComponent(dirStops[0].mapQuery);
      const dest = encodeURIComponent(dirStops[dirStops.length - 1].mapQuery);
      const waypoints = dirStops
        .slice(1, -1)
        .map((s) => encodeURIComponent(s.mapQuery))
        .join("|");
      multiRouteUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}${waypoints ? "&waypoints=" + waypoints : ""}&travelmode=transit`;
    }
    return `
      <div class="card section-stack" style="gap:12px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
          <div>
            <span class="section-kicker">Route &amp; Locations</span>
            <h2 class="section-title" style="font-size:19px;">Day ${currentDay.day} Map Stops (${stops.length})</h2>
          </div>
          ${
            multiRouteUrl
              ? `<a class="btn-primary" style="min-height:38px; padding:0 14px; font-size:13px; text-decoration:none; display:inline-flex; align-items:center; gap:6px;" href="${multiRouteUrl}" target="_blank" rel="noopener noreferrer">
                  ${ICONS.mapPin} Open Full Day Route
                </a>`
              : ""
          }
        </div>
        <div class="map-stop-list">
          ${entries
            .map(
              ({ stop }, idx) => `
            <div class="map-stop-row">
              <span class="map-stop-num">${idx + 1}</span>
              <div style="flex:1; min-width:0;">
                <div style="font-weight:700; font-size:14px; color:var(--ink);">${esc(stop.stop)}</div>
                <div style="font-size:12px; color:var(--ink-muted);">${esc(stop.time)} · ${esc(stop.type)}${stop.gettingThere ? " · " + esc(stop.gettingThere) : ""}</div>
              </div>
              <a class="map-link-btn" href="${mapUrl(stop.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Map</a>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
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
    const dayDoneCount = currentDay.stops.filter((s) => state.doneStops[s.id]).length;
    const dayDonePct = currentDay.stops.length > 0 ? Math.round((dayDoneCount / currentDay.stops.length) * 100) : 0;
    const types = ["All", "Sight", "Food", "Transport", "Shop", "Stay"];
    const viewMode = state.itineraryView || "timeline";
    const allExpanded = visibleEntries.length > 0 && visibleEntries.every((e) => !!state.expandedStops[e.stop.id]);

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
              <span class="badge ${dayDoneCount === currentDay.stops.length ? "badge-vegan" : "badge-neutral"}">${dayDoneCount}/${currentDay.stops.length} done (${dayDonePct}%)</span>
            </div>
            <h1 class="day-hero-title">${esc(currentDay.title)}</h1>
            <div class="budget-progress-track" style="height:6px; margin:8px 0 10px;" aria-label="Day completion ${dayDonePct}%">
              <div class="budget-progress-fill" style="width:${dayDonePct}%"></div>
            </div>
            <div class="day-note-box">${esc(currentDay.summary)}</div>
            <div class="route-flow"><strong>Route order:</strong> ${esc(currentDay.route)}</div>
          </section>
        `
            : `
          <section class="day-hero-card">
            <span class="section-kicker">All 11 Days Search</span>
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
            <button class="filter-chip ${state.searchAllDays ? "active" : ""}" data-action="toggle-search-all" title="Search across all 11 days">
              All days
            </button>
          </div>

          <div class="chip-row" style="justify-content:space-between; align-items:center;">
            <div class="itinerary-view-tabs" role="tablist" aria-label="Itinerary view">
              <button class="filter-chip ${viewMode === "timeline" ? "active" : ""}" data-action="set-itinerary-view" data-val="timeline">Timeline</button>
              <button class="filter-chip ${viewMode === "list" ? "active" : ""}" data-action="set-itinerary-view" data-val="list">List</button>
              <button class="filter-chip ${viewMode === "map" ? "active" : ""}" data-action="set-itinerary-view" data-val="map">Map</button>
            </div>
            ${
              viewMode === "timeline" && visibleEntries.length > 0
                ? `<button class="text-btn" style="font-size:12px;" data-action="toggle-expand-all-stops" data-val="${allExpanded ? "collapse" : "expand"}">
                    ${allExpanded ? "Collapse all" : "Expand all"}
                  </button>`
                : ""
            }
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

        <!-- Itinerary Content by View -->
        ${
          visibleEntries.length === 0
            ? `<div class="empty-state">
                <p style="margin:0 0 10px; font-weight:700;">No stops match your current filters.</p>
                <button class="btn-secondary" data-action="reset-itinerary-filters">Reset filters</button>
              </div>`
            : viewMode === "map"
            ? renderItineraryMapView(visibleEntries, currentDay)
            : viewMode === "list"
            ? `<section class="card stop-list-wrap">${visibleEntries.map((entry) => renderStopListItem(entry.stop, entry.dayInfo)).join("")}</section>`
            : `<section class="timeline-list">${visibleEntries.map((entry) => renderStopCard(entry.stop, entry.dayInfo)).join("")}</section>`
        }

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
  function foodTagBadge(tag) {
    const map = {
      V: { cls: "food-tag-v", label: "V · Vegan" },
      "V?": { cls: "food-tag-v-maybe", label: "V? · Ask / label" },
      Dairy: { cls: "food-tag-dairy", label: "Dairy · Not vegan" },
      Unverified: { cls: "food-tag-unverified", label: "Unverified" },
      Skip: { cls: "food-tag-skip", label: "Skip" }
    };
    const info = map[tag] || { cls: "food-tag-unverified", label: tag };
    return `<span class="food-tag ${info.cls}">${esc(info.label)}</span>`;
  }

  function formatKonbiniSlug(slug) {
    return String(slug || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function konbiniStatusBadge(status) {
    if (status === "veg_safe") {
      return `<span class="badge status-badge status-badge--veg-safe">VEG SAFE</span>`;
    }
    if (status === "avoid") {
      return `<span class="badge status-badge status-badge--avoid">AVOID</span>`;
    }
    return `<span class="badge status-badge status-badge--check">CHECK</span>`;
  }

  function matchesKonbiniFilter(item, catId, filterKey) {
    const tags = item.tags || [];
    switch (filterKey) {
      case "veg_safe":
        return item.status === "veg_safe";
      case "check":
        return item.status === "check_ingredients";
      case "bakery":
        return catId === "bakery";
      case "japanese_desserts":
        return catId === "japanese_sweets";
      case "savoury_meals":
        return ["rice_and_onigiri", "tofu_and_protein", "salads_and_vegetables", "potato_and_hot_food", "noodles_and_ready_meals"].includes(catId);
      case "snacks":
        return (
          catId === "chips_and_snacks" ||
          catId === "whole_fruits" ||
          tags.some((t) => ["snack", "healthy_snack", "hot_snack", "japanese_snack", "fruit_snack"].includes(t))
        );
      case "drinks":
        return catId === "drinks";
      case "ice_cream":
        return catId === "ice_cream";
      case "high_protein":
        return tags.includes("protein") || tags.includes("high_protein");
      case "vegan_candidates":
        return tags.includes("vegan") || tags.includes("vegan_candidate");
      case "all":
      default:
        return true;
    }
  }

  function matchesKonbiniStore(item, catId, storeName, storeGuidanceList) {
    if (!storeName || storeName === "All") return true;
    const storeObj = (storeGuidanceList || []).find((s) => s.store === storeName);
    if (!storeObj) return true;
    const lookFor = storeObj.look_for || [];
    const tags = item.tags || [];
    const id = item.id || "";
    return lookFor.some((key) => {
      switch (key) {
        case "onigiri":
          return catId === "rice_and_onigiri";
        case "bakery":
          return catId === "bakery";
        case "desserts":
          return catId === "western_desserts" || catId === "japanese_sweets";
        case "potato_snacks":
          return catId === "potato_and_hot_food" || id === "salted_chips" || id === "thick_cut_chips" || id === "dried_sweet_potato";
        case "salads":
          return catId === "salads_and_vegetables";
        case "drinks":
          return catId === "drinks";
        case "ice_cream":
          return catId === "ice_cream";
        case "roll_cakes":
          return id === "roll_cake";
        case "cream_puffs":
          return id === "cream_puff" || id === "eclair";
        case "snacks":
          return catId === "chips_and_snacks" || catId === "whole_fruits";
        case "plant_based_snacks":
          return tags.includes("vegan_candidate") || tags.includes("vegan");
        case "soy_products":
          return catId === "tofu_and_protein" || id.includes("soy") || id === "edamame_chips";
        case "nuts":
          return id === "mixed_nuts" || id === "almonds" || id === "chocolate_almonds";
        case "health_food":
          return tags.includes("healthy") || tags.includes("healthy_snack") || tags.includes("protein") || catId === "whole_fruits";
        case "tofu_products":
          return catId === "tofu_and_protein";
        default:
          return false;
      }
    });
  }

  function renderKonbiniFoodCard(item, categoryMeta) {
    const showCheckFor = item.status !== "veg_safe" && Array.isArray(item.check_for) && item.check_for.length > 0;
    const tags = Array.isArray(item.tags) ? item.tags : [];
    const catLabel = categoryMeta ? `${categoryMeta.icon ? categoryMeta.icon + " " : ""}${categoryMeta.name}` : "";
    return `
      <article class="konbini-card konbini-card--${esc(item.status)}">
        <div class="konbini-card-head">
          <div class="konbini-card-titles">
            <h4 class="konbini-en-name">${esc(item.name)}</h4>
            <div class="konbini-jp-name" lang="ja">${esc(item.name_ja)}</div>
          </div>
          ${konbiniStatusBadge(item.status)}
        </div>
        <div class="konbini-meta-row">
          ${catLabel ? `<span class="konbini-category-pill">${esc(catLabel)}</span>` : ""}
        </div>
        ${
          tags.length
            ? `<div class="konbini-tag-row">
                ${tags.map((t) => `<span class="konbini-tag-chip">${esc(formatKonbiniSlug(t))}</span>`).join("")}
              </div>`
            : ""
        }
        ${
          showCheckFor
            ? `<div class="konbini-check-row" aria-label="Ingredients to check">
                ${item.check_for.map((c) => `<span class="konbini-check-chip">Check for ${esc(formatKonbiniSlug(c))}</span>`).join("")}
              </div>`
            : ""
        }
        ${item.notes ? `<p class="konbini-card-note">${esc(item.notes)}</p>` : ""}
      </article>
    `;
  }

  function renderKonbiniGuide() {
    const kg = DATA.konbiniFoodGuide;
    if (!kg) return "";
    const ds = kg.dataset;
    const allItems = [];
    const itemById = {};
    (kg.categories || []).forEach((cat) => {
      (cat.items || []).forEach((item) => {
        const entry = { item, cat };
        allItems.push(entry);
        itemById[item.id] = item;
      });
    });

    const filterOptions = [
      { id: "all", label: "All foods" },
      { id: "veg_safe", label: "Veg safe only" },
      { id: "check", label: "Needs checking" },
      { id: "bakery", label: "Bakery" },
      { id: "japanese_desserts", label: "Japanese desserts" },
      { id: "savoury_meals", label: "Savoury meals" },
      { id: "snacks", label: "Snacks" },
      { id: "drinks", label: "Drinks" },
      { id: "ice_cream", label: "Ice cream" },
      { id: "high_protein", label: "High protein" },
      { id: "vegan_candidates", label: "Vegan candidates" }
    ];

    const stores = ["All", ...(ds.target_stores || [])];
    const query = (state.konbiniSearchQuery || "").trim().toLowerCase();

    const filteredItems = allItems.filter(({ item, cat }) => {
      if (state.konbiniStatusFilter === "veg_safe" && item.status !== "veg_safe") return false;
      if (state.konbiniStatusFilter === "check" && item.status !== "check_ingredients") return false;
      if (!matchesKonbiniFilter(item, cat.id, state.konbiniCategoryFilter)) return false;
      if (!matchesKonbiniStore(item, cat.id, state.konbiniStoreFilter, kg.store_guidance)) return false;
      if (query) {
        const hay = `${item.name} ${item.name_ja} ${cat.name} ${(item.tags || []).join(" ")} ${(item.check_for || []).join(" ")} ${item.notes || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const vegSafeCount = allItems.filter((e) => e.item.status === "veg_safe").length;
    const checkCount = allItems.filter((e) => e.item.status === "check_ingredients").length;
    const activeStoreGuidance = state.konbiniStoreFilter !== "All"
      ? (kg.store_guidance || []).find((s) => s.store === state.konbiniStoreFilter)
      : null;

    return `
      <div class="section-stack" style="gap:14px;">
        <!-- Intro & Verification Policy -->
        <article class="card konbini-intro-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
            <div>
              <span class="section-kicker">Convenience Store &amp; Supermarket Guide</span>
              <h3 style="margin:2px 0 4px; font-size:19px;">${esc(ds.title)}</h3>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <span class="badge status-badge status-badge--veg-safe">${vegSafeCount} VEG SAFE</span>
              <span class="badge status-badge status-badge--check">${checkCount} CHECK</span>
            </div>
          </div>
          <p class="konbini-policy-note">${esc(ds.verification_policy.important)}</p>
          <div class="konbini-legend-grid">
            <div class="konbini-legend-item">
              ${konbiniStatusBadge("veg_safe")}
              <span>${esc(ds.status_labels.veg_safe.description)}</span>
            </div>
            <div class="konbini-legend-item">
              ${konbiniStatusBadge("check_ingredients")}
              <span>${esc(ds.status_labels.check_ingredients.description)}</span>
            </div>
            <div class="konbini-legend-item">
              ${konbiniStatusBadge("avoid")}
              <span>${esc(ds.status_labels.avoid.description)}</span>
            </div>
          </div>
          <div class="konbini-disclaimer">
            <strong>Dietary profile &amp; shelf note:</strong> Dairy, butter, cheese &amp; cooked egg are marked as acceptable candidates in this guide; meat, fish, dashi/bonito, extracts, gelatin, lard &amp; raw/soft-boiled egg are excluded. Store guidance is for <strong>discovery only</strong>, not confirmed branch inventory.
          </div>
        </article>

        <!-- March Seasonal Highlights -->
        <section class="card konbini-seasonal-section" aria-labelledby="march-seasonal-heading">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <div>
              <span class="section-kicker" style="color:var(--sakura-text);">March 2027 · Cherry Blossom Season</span>
              <h3 id="march-seasonal-heading" style="margin:2px 0 0; font-size:18px;">🌸 March Seasonal Picks</h3>
            </div>
            <span class="badge badge-sakura">${(kg.seasonal_march_recommendations || []).length} seasonal items</span>
          </div>
          <div class="konbini-grid">
            ${(kg.seasonal_march_recommendations || [])
              .map((s) =>
                renderKonbiniFoodCard(
                  {
                    ...s,
                    notes: "Limited-time March sakura & strawberry shelf pick. Check package ingredients before eating."
                  },
                  { icon: "🌸", name: "March Seasonal" }
                )
              )
              .join("")}
          </div>
        </section>

        <!-- Status + Store + Food Category Filters + Search -->
        <article class="card" style="display:flex; flex-direction:column; gap:12px;">
          <div>
            <div class="konbini-filter-label">Dietary status</div>
            <div class="chip-row" style="margin-top:6px;">
              <button class="filter-chip ${state.konbiniStatusFilter === "all" ? "active" : ""}" data-action="set-konbini-status" data-val="all">All statuses (${allItems.length})</button>
              <button class="filter-chip ${state.konbiniStatusFilter === "veg_safe" ? "active" : ""}" data-action="set-konbini-status" data-val="veg_safe">✓ VEG SAFE only (${vegSafeCount})</button>
              <button class="filter-chip ${state.konbiniStatusFilter === "check" ? "active" : ""}" data-action="set-konbini-status" data-val="check">⚠ Needs checking (${checkCount})</button>
            </div>
          </div>

          <div>
            <div class="konbini-filter-label">Filter by store (discovery only — stock varies by branch)</div>
            <div class="chip-row" style="margin-top:6px;">
              ${stores
                .map(
                  (st) => `
                <button class="filter-chip ${state.konbiniStoreFilter === st ? "active" : ""}" data-action="set-konbini-store" data-val="${esc(st)}">
                  ${st === "All" ? "All stores" : esc(st)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          ${
            activeStoreGuidance
              ? `<div class="konbini-store-banner">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                    <strong>${esc(activeStoreGuidance.store)} · Discovery Guide</strong>
                    <span class="badge badge-neutral">Priority: ${esc(formatKonbiniSlug(activeStoreGuidance.priority))}</span>
                  </div>
                  <div class="konbini-tag-row" style="margin-top:6px;">
                    ${(activeStoreGuidance.look_for || []).map((lf) => `<span class="konbini-tag-chip">Look for: ${esc(formatKonbiniSlug(lf))}</span>`).join("")}
                  </div>
                  ${activeStoreGuidance.notes ? `<p style="margin:6px 0 0; font-size:12.5px; color:var(--ink-secondary);">${esc(activeStoreGuidance.notes)}</p>` : ""}
                  <p style="margin:4px 0 0; font-size:12px; color:var(--ink-muted);">Availability varies by branch; store guidance is for discovery, not confirmed inventory.</p>
                </div>`
              : ""
          }

          <div>
            <div class="konbini-filter-label">Filter by food type or dietary tag</div>
            <div class="chip-row" style="margin-top:6px;">
              ${filterOptions
                .map(
                  (f) => `
                <button class="filter-chip ${state.konbiniCategoryFilter === f.id ? "active" : ""}" data-action="set-konbini-filter" data-val="${esc(f.id)}">
                  ${esc(f.label)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="konbini-search-bar">
            <input id="konbini-search" class="search-input" type="search" placeholder="Search English or Japanese name (e.g. 塩むすび, Melon Pan, Tofu)..." value="${esc(state.konbiniSearchQuery || "")}" aria-label="Search convenience store foods" />
            <span class="konbini-count-pill">Showing ${filteredItems.length} of ${allItems.length}</span>
            ${
              state.konbiniStatusFilter !== "all" || state.konbiniCategoryFilter !== "all" || state.konbiniStoreFilter !== "All" || query
                ? `<button class="btn-ghost btn-sm" data-action="reset-konbini-filters">Reset</button>`
                : ""
            }
          </div>
        </article>

        <!-- Food Cards Grid -->
        ${
          filteredItems.length
            ? `<div class="konbini-grid">
                ${filteredItems.map(({ item, cat }) => renderKonbiniFoodCard(item, cat)).join("")}
              </div>`
            : `<div class="empty-state">
                <p>No convenience store items match your current filters.</p>
                <button class="btn-primary" style="margin-top:10px;" data-action="reset-konbini-filters">Reset Filters</button>
              </div>`
        }

        <!-- Suggested Meal Combinations -->
        <section class="card" style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <span class="section-kicker">Quick Shelf Combos</span>
            <h3 style="margin:2px 0 0; font-size:18px;">Suggested Meal Combinations</h3>
          </div>
          <div class="grid-2" style="gap:10px;">
            ${(kg.suggested_meal_combinations || [])
              .map(
                (combo) => `
              <div class="snack-item-row">
                <div class="snack-item-head">
                  <span class="snack-item-name">${esc(combo.name)}</span>
                </div>
                <div class="konbini-tag-row" style="margin-top:4px;">
                  ${(combo.items || [])
                    .map((itemId) => {
                      const found = itemById[itemId];
                      return `<span class="konbini-tag-chip">${esc(found ? `${found.name} (${found.name_ja})` : formatKonbiniSlug(itemId))}</span>`;
                    })
                    .join("")}
                </div>
                ${combo.notes ? `<p class="snack-item-note" style="margin-top:4px;">${esc(combo.notes)}</p>` : ""}
              </div>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Ingredient Dictionary Quick-Check -->
        <section class="card" style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <span class="section-kicker">Shelf Label Decoder</span>
            <h3 style="margin:2px 0 0; font-size:18px;">Japanese Ingredients to Watch For</h3>
          </div>
          <div class="grid-3" style="gap:10px;">
            ${["meat", "fish", "other"]
              .map((groupKey) => {
                const group = (ds.ingredient_dictionary || {})[groupKey] || {};
                const title = groupKey === "meat" ? "Meat & Extracts" : groupKey === "fish" ? "Fish & Seafood" : "Stock, Fats & Other";
                return `
                  <div class="snack-item-row">
                    <div class="snack-item-head">
                      <span class="snack-item-name">${esc(title)}</span>
                    </div>
                    <div class="konbini-dict-list">
                      ${Object.entries(group)
                        .map(
                          ([jp, en]) => `
                        <div class="konbini-dict-row">
                          <span class="konbini-dict-jp" lang="ja">${esc(jp)}</span>
                          <span class="konbini-dict-en">${esc(en)}</span>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderVegan() {
    const sub = state.veganSubTab;
    const fg = DATA.foodGuide;
    const snackAreas = [
      { id: "All", label: "All areas" },
      { id: "asakusa", label: "Asakusa (Day 8)" },
      { id: "osaka", label: "Osaka (Days 1–2)" },
      { id: "kyoto", label: "Kyoto (Days 3–6)" },
      { id: "fuji", label: "Mt. Fuji (Day 7)" }
    ];
    const filteredSnackAreas = fg.snacksByPlace.filter(
      (a) => state.snackAreaFilter === "All" || a.areaId === state.snackAreaFilter
    );
    const categories = ["All", ...Array.from(new Set(DATA.veganRestaurants.map((r) => r.category).filter(Boolean)))];
    const prices = ["All", "¥", "¥¥", "¥¥¥"];
    const filteredRestaurants = DATA.veganRestaurants.filter((r) => {
      if (state.veganCityFilter !== "All" && r.city !== state.veganCityFilter) return false;
      if (state.veganCategoryFilter && state.veganCategoryFilter !== "All" && r.category !== state.veganCategoryFilter) return false;
      if (state.veganPriceFilter && state.veganPriceFilter !== "All" && r.priceRange !== state.veganPriceFilter) return false;
      if (state.fullyVeganOnly && r.status !== "Fully vegan") return false;
      if (state.veganFavOnly && !(state.favouriteRestaurants && state.favouriteRestaurants[r.id || r.place])) return false;
      return true;
    });

    const konbiniTotal = DATA.konbiniFoodGuide
      ? DATA.konbiniFoodGuide.categories.reduce((sum, c) => sum + c.items.length, 0)
      : 0;

    return `
      <div class="section-stack">
        <div class="vegan-hero-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
            <div>
              <span class="hero-pill hero-pill-vegan" style="margin-bottom:8px;">Strictly Vegan Food Guide</span>
              <h2>Food, Snacks &amp; Dining</h2>
              <p style="margin-top:4px;">Curated vegan restaurants, convenience store food guide, street food by area, &amp; your Japanese staff card.</p>
            </div>
            <button class="hero-btn-light" data-action="open-vegan-modal">
              ${ICONS.leaf} Launch Full-Screen Staff Card
            </button>
          </div>
        </div>

        <div class="subtabs-wrap subtabs-wrap--scroll" role="tablist">
          <button class="subtab-btn ${sub === "restaurants" ? "active" : ""}" role="tab" aria-selected="${sub === "restaurants"}" data-action="set-vegan-sub" data-val="restaurants">Places (${DATA.veganRestaurants.length})</button>
          <button class="subtab-btn ${sub === "konbini" ? "active" : ""}" role="tab" aria-selected="${sub === "konbini"}" data-action="set-vegan-sub" data-val="konbini">Konbini (${konbiniTotal})</button>
          <button class="subtab-btn ${sub === "snacks" ? "active" : ""}" role="tab" aria-selected="${sub === "snacks"}" data-action="set-vegan-sub" data-val="snacks">Snacks</button>
          <button class="subtab-btn ${sub === "rules" ? "active" : ""}" role="tab" aria-selected="${sub === "rules"}" data-action="set-vegan-sub" data-val="rules">Rules</button>
          <button class="subtab-btn ${sub === "card" ? "active" : ""}" role="tab" aria-selected="${sub === "card"}" data-action="set-vegan-sub" data-val="card">Phrases (${DATA.veganCard.phrases.length})</button>
          <button class="subtab-btn ${sub === "labels" ? "active" : ""}" role="tab" aria-selected="${sub === "labels"}" data-action="set-vegan-sub" data-val="labels">Labels (${DATA.veganCard.labelWatchlist.length})</button>
        </div>

        ${sub === "konbini" ? renderKonbiniGuide() : ""}

        ${
          sub === "snacks"
            ? `
          <div class="section-stack" style="gap:12px;">
            <div class="food-tag-legend">
              ${fg.tags
                .map(
                  (t) => `
                <span class="food-tag-legend-item">
                  ${foodTagBadge(t.code)}
                  <span>${esc(t.desc)}</span>
                </span>
              `
                )
                .join("")}
            </div>

            <div class="chip-row">
              ${snackAreas
                .map(
                  (a) => `
                <button class="filter-chip ${state.snackAreaFilter === a.id ? "active" : ""}" data-action="set-snack-area" data-val="${a.id}">
                  ${esc(a.label)}
                </button>
              `
                )
                .join("")}
            </div>

            ${filteredSnackAreas
              .map(
                (area) => `
              <article class="card" style="display:flex; flex-direction:column; gap:10px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
                  <div>
                    <span class="section-kicker">${esc(area.city)}</span>
                    <h3 style="margin:2px 0 0; font-size:18px;">${esc(area.title)}</h3>
                  </div>
                  <span class="badge ${area.areaId === "asakusa" ? "badge-vegan" : "badge-neutral"}">${esc(area.timing)}</span>
                </div>
                <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">${esc(area.summary)}</p>
                <div class="snack-list">
                  ${area.items
                    .map(
                      (item) => `
                    <div class="snack-item-row">
                      <div class="snack-item-head">
                        <span class="snack-item-name">${esc(item.name)}</span>
                        ${foodTagBadge(item.tag)}
                      </div>
                      ${item.meta ? `<div class="snack-item-meta">${esc(item.meta)}</div>` : ""}
                      <p class="snack-item-note">${esc(item.note)}</p>
                      ${
                        item.mapQuery
                          ? `<div style="display:flex; justify-content:flex-end; margin-top:2px;">
                              <a class="map-link-btn" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>
                            </div>`
                          : ""
                      }
                    </div>
                  `
                    )
                    .join("")}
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
          sub === "rules"
            ? `
          <div class="section-stack" style="gap:12px;">
            <article class="card" style="display:flex; flex-direction:column; gap:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <div>
                  <span class="section-kicker">Convenience Stores · 7-Eleven, Lawson, FamilyMart</span>
                  <h3 style="margin:2px 0 0; font-size:18px;">Konbini Anywhere</h3>
                </div>
                <span class="badge badge-vegan">Open 24h</span>
              </div>
              <div class="grid-2" style="gap:12px;">
                <div class="snack-item-row">
                  <div class="snack-item-head">
                    <span class="snack-item-name">Safe / Likely OK</span>
                    ${foodTagBadge("V")}
                  </div>
                  <ul class="food-rule-list">
                    ${fg.konbiniGuide.safeItems.map((s) => `<li>${esc(s)}</li>`).join("")}
                  </ul>
                </div>
                <div class="snack-item-row">
                  <div class="snack-item-head">
                    <span class="snack-item-name">Avoid</span>
                    ${foodTagBadge("Skip")}
                  </div>
                  <ul class="food-rule-list">
                    ${fg.konbiniGuide.avoidItems.map((s) => `<li>${esc(s)}</li>`).join("")}
                  </ul>
                </div>
              </div>
              <div class="stop-vegan-note is-warn" style="align-self:flex-start;">
                ${ICONS.leaf} <strong>Allergen box check:</strong> ${esc(fg.konbiniGuide.allergenCheck)}
              </div>
            </article>

            <div class="grid-2">
              <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:17px;">Hidden Egg (卵)</h3>
                  ${foodTagBadge("Skip")}
                </div>
                <ul class="food-rule-list">
                  ${fg.hiddenIngredients.egg.map((e) => `<li>${esc(e)}</li>`).join("")}
                </ul>
              </article>
              <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:17px;">Hidden Dashi &amp; Fish (だし)</h3>
                  ${foodTagBadge("Skip")}
                </div>
                <ul class="food-rule-list">
                  ${fg.hiddenIngredients.dashiAndFish.map((d) => `<li>${esc(d)}</li>`).join("")}
                </ul>
              </article>
            </div>

            <div class="grid-2">
              <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:17px;">Skip (from Reel)</h3>
                  ${foodTagBadge("Skip")}
                </div>
                <div class="snack-list">
                  ${fg.reelNotes.skip
                    .map(
                      (s) => `
                    <div class="snack-item-row">
                      <span class="snack-item-name">${esc(s.name)}</span>
                      <p class="snack-item-note">${esc(s.reason)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </article>
              <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:17px;">Verify Before Adding</h3>
                  ${foodTagBadge("Unverified")}
                </div>
                <div class="snack-list">
                  ${fg.reelNotes.verifyBeforeAdding
                    .map(
                      (v) => `
                    <div class="snack-item-row">
                      <span class="snack-item-name">${esc(v.name)}</span>
                      <p class="snack-item-note">${esc(v.note)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </article>
            </div>
          </div>
        `
            : ""
        }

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
                  ${c === "All" ? `All cities (${DATA.veganRestaurants.length})` : esc(c)}
                </button>
              `
                )
                .join("")}
              <button class="filter-chip ${state.fullyVeganOnly ? "tired-active" : ""}" data-action="toggle-fully-vegan">
                ${ICONS.leaf} Verified vegan only
              </button>
              <button class="filter-chip ${state.veganFavOnly ? "active" : ""}" data-action="toggle-vegan-fav-only">
                ${ICONS.star} Favourites
              </button>
            </div>

            <div class="chip-row">
              ${categories
                .map(
                  (cat) => `
                <button class="filter-chip ${state.veganCategoryFilter === cat ? "active" : ""}" data-action="set-vegan-cat" data-val="${esc(cat)}">
                  ${cat === "All" ? "All cuisines" : esc(cat)}
                </button>
              `
                )
                .join("")}
              ${prices
                .map(
                  (pr) => `
                <button class="filter-chip ${state.veganPriceFilter === pr ? "active" : ""}" data-action="set-vegan-price" data-val="${esc(pr)}">
                  ${pr === "All" ? "Any price" : esc(pr)}
                </button>
              `
                )
                .join("")}
            </div>

            ${
              filteredRestaurants.length === 0
                ? `<div class="empty-state card">
                    <p style="margin:0 0 10px; font-weight:700;">No restaurants match these filters.</p>
                    <button class="btn-secondary" data-action="reset-vegan-filters">Reset filters</button>
                  </div>`
                : `<div class="grid-2">
                    ${filteredRestaurants
                      .map((r) => {
                        const rid = r.id || r.place;
                        const isFav = !!(state.favouriteRestaurants && state.favouriteRestaurants[rid]);
                        const isVerified = r.status === "Fully vegan";
                        const checks = r.checks || {};
                        return `
                          <article class="card" style="display:flex; flex-direction:column; gap:8px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                              <span class="badge badge-neutral">${esc(r.city)} · ${esc(r.usedOn)}</span>
                              <div style="display:flex; align-items:center; gap:6px;">
                                ${r.priceRange ? `<span class="badge badge-neutral">${esc(r.priceRange)}</span>` : ""}
                                <span class="badge ${isVerified ? "badge-vegan" : "badge-caution"}">${isVerified ? "Verified vegan" : "Ingredients need confirmation"}</span>
                                <button class="fav-star-btn ${isFav ? "is-fav" : ""}" data-action="toggle-vegan-fav" data-id="${esc(rid)}" aria-label="Toggle favourite for ${esc(r.place)}" title="Save favourite">
                                  ${ICONS.star}
                                </button>
                              </div>
                            </div>
                            <h3 style="margin:2px 0 0; font-size:17px;">${esc(r.place)}</h3>
                            ${r.category ? `<div style="font-size:12px; font-weight:600; color:var(--ink-muted);">${esc(r.category)}${r.lastVerified ? " · Verified " + esc(r.lastVerified) : ""}</div>` : ""}
                            <p style="margin:0; font-size:13.5px; color:var(--ink-secondary); flex:1;">${esc(r.notes)}</p>
                            <div class="vegan-checks-row">
                              <span class="check-pill ${checks.meat && checks.fish ? "ok" : "warn"}">${checks.meat && checks.fish ? "✓ No meat/fish" : "? Confirm meat/fish"}</span>
                              <span class="check-pill ${checks.dashi ? "ok" : "warn"}">${checks.dashi ? "✓ No dashi/bonito" : "? Confirm dashi"}</span>
                              <span class="check-pill ${checks.egg && checks.dairy ? "ok" : "warn"}">${checks.egg && checks.dairy ? "✓ No egg/dairy" : "? Confirm egg/dairy"}</span>
                            </div>
                            <div style="display:flex; justify-content:flex-end; margin-top:4px;">
                              <a class="map-link-btn" href="${mapUrl(r.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open in Maps</a>
                            </div>
                          </article>
                        `;
                      })
                      .join("")}
                  </div>`
            }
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
                    <div style="font-size:13px; font-weight:700; color:var(--accent);">${h.bookedInr ? `Booked: ${formatInr(h.bookedInr)} (~${formatJpy(Math.round(h.bookedInr / (state.exchangeRate || 0.6)))})` : `${formatJpy(h.budgetJpy)} (~${formatInr(jpyToInr(h.budgetJpy))})`} · <span style="color:var(--ink-muted); font-weight:500;">${esc(h.budgetDetail)}</span></div>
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
          <button class="subtab-btn ${sub === "crowds" ? "active" : ""}" role="tab" aria-selected="${sub === "crowds"}" data-action="set-fuji-sub" data-val="crowds">Crowds (${DATA.crowdTips.length})</button>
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
                  ${c === "All" ? `All places (${DATA.crowdTips.length})` : esc(c)}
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
    if (category === "Hotels") return "Hotels & Tax (10 nights)";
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

    let plannedTotalInr = 0;
    const catTotals = {};
    DATA.budgetSnapshot.categories.forEach((c) => {
      const inr = c.currency === "INR" ? c.amount : jpyToInr(c.amount);
      plannedTotalInr += inr;
      catTotals[c.name] = { name: c.name, plannedInr: inr, actualInr: 0 };
    });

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

    let customTotalInr = 0;
    let sparshInr = 0;
    let ritikaInr = 0;
    const cityTotals = { Osaka: 0, Kyoto: 0, Tokyo: 0, "Pre-trip / Other": 0 };
    customList.forEach((ex) => {
      const conv = toInrAndJpy(ex.amount, ex.currency || "JPY");
      customTotalInr += conv.inr;
      if (catTotals[ex.category]) catTotals[ex.category].actualInr += conv.inr;
      if (ex.method === "Cash") cashSpentJpy += conv.jpy;
      else if (ex.method === "ICOCA") icocaSpentJpy += conv.jpy;
      else cardSpentJpy += conv.jpy;
      if (ex.paidBy === "Ritika") ritikaInr += conv.inr;
      else sparshInr += conv.inr;
      const cityKey = ex.city && cityTotals[ex.city] !== undefined ? ex.city : "Pre-trip / Other";
      cityTotals[cityKey] += conv.inr;
    });

    const filteredCustom = customList.filter((ex) => {
      if (state.budgetFilterCity && state.budgetFilterCity !== "All" && (ex.city || "Pre-trip / Other") !== state.budgetFilterCity) return false;
      if (state.budgetFilterPayer && state.budgetFilterPayer !== "All" && (ex.paidBy || "Sparsh") !== state.budgetFilterPayer) return false;
      return true;
    });
    const editingExp = state.editingExpenseId ? customList.find((x) => x.id === state.editingExpenseId) : null;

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
            <div class="budget-kpi-sub">~${formatJpy(Math.round((plannedTotalInr / div) / state.exchangeRate))} (Planning rate ₹${Number(state.exchangeRate).toFixed(2)}/¥1)</div>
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
              <button class="budget-mini-btn" data-action="export-budget-csv" title="Export expenses to CSV">Export CSV</button>
              <button class="budget-mini-btn" data-action="export-budget-json" title="Download full trip &amp; bookings backup">Export JSON</button>
              <label class="budget-mini-btn" style="display:inline-flex; align-items:center; cursor:pointer;" title="Restore trip &amp; bookings backup">
                Import JSON
                <input id="import-budget-file" data-action="import-budget-file" type="file" accept=".json,application/json" style="display:none;" />
              </label>
            </div>
          </div>
        </div>

        <!-- Collapsible Add / Edit Expense Form -->
        ${
          state.showAddExpenseForm
            ? `
          <form id="add-expense-form" class="card section-stack" style="gap:12px; border-color:var(--accent-border);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h2 style="margin:0; font-family:var(--font-display); font-size:18px;">${editingExp ? "Edit Expense" : "Log On-Trip Expense"}</h2>
              <span class="badge badge-neutral">Saved locally</span>
            </div>
            <div class="expense-form-grid">
              <div class="expense-field">
                <label for="exp-title">What did you spend on?</label>
                <input id="exp-title" type="text" required placeholder="e.g. Vegan ramen at T's TanTan" value="${editingExp ? esc(editingExp.title) : ""}" />
              </div>
              <div class="expense-field">
                <label for="exp-amount">Amount</label>
                <input id="exp-amount" type="number" inputmode="decimal" min="0" step="any" required placeholder="2400" value="${editingExp ? esc(editingExp.amount) : ""}" />
              </div>
              <div class="expense-field">
                <label for="exp-currency">Currency</label>
                <select id="exp-currency">
                  <option value="JPY" ${!editingExp || editingExp.currency === "JPY" ? "selected" : ""}>¥ JPY</option>
                  <option value="INR" ${editingExp && editingExp.currency === "INR" ? "selected" : ""}>₹ INR</option>
                </select>
              </div>
            </div>
            <div class="expense-form-grid">
              <div class="expense-field">
                <label for="exp-cat">Budget Category</label>
                <select id="exp-cat">
                  ${catOptions.map((c) => `<option value="${esc(c)}" ${(editingExp ? editingExp.category === c : c === "Food (everyday meals)") ? "selected" : ""}>${esc(c)}</option>`).join("")}
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-city">City</label>
                <select id="exp-city">
                  ${["Osaka", "Kyoto", "Tokyo", "Pre-trip / Other"].map((ct) => `<option value="${esc(ct)}" ${editingExp && editingExp.city === ct ? "selected" : ""}>${esc(ct)}</option>`).join("")}
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-day">Trip Day</label>
                <select id="exp-day">
                  ${dayOptions.map((d) => `<option value="${esc(d)}" ${editingExp && editingExp.day === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="expense-form-grid">
              <div class="expense-field">
                <label for="exp-method">Payment Method</label>
                <select id="exp-method">
                  <option value="Cash" ${!editingExp || editingExp.method === "Cash" ? "selected" : ""}>Cash (¥)</option>
                  <option value="Card" ${editingExp && editingExp.method === "Card" ? "selected" : ""}>Card</option>
                  <option value="ICOCA" ${editingExp && editingExp.method === "ICOCA" ? "selected" : ""}>ICOCA / Suica</option>
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-payer">Paid By</label>
                <select id="exp-payer">
                  <option value="Sparsh" ${!editingExp || editingExp.paidBy === "Sparsh" ? "selected" : ""}>Sparsh</option>
                  <option value="Ritika" ${editingExp && editingExp.paidBy === "Ritika" ? "selected" : ""}>Ritika</option>
                </select>
              </div>
              <div class="expense-field">
                <label for="exp-notes">Notes (optional)</label>
                <input id="exp-notes" type="text" placeholder="Optional note..." value="${editingExp && editingExp.notes ? esc(editingExp.notes) : ""}" />
              </div>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px;">
              <button type="button" class="btn-secondary" data-action="toggle-add-expense">Cancel</button>
              <button type="submit" class="btn-primary">${editingExp ? "Update Expense" : "Save Expense"}</button>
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

        <!-- On-Trip Custom Expenses, City & Traveller Split -->
        <section class="card section-stack" style="gap:12px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <span class="section-kicker">On-Trip Ledger</span>
              <h2 class="section-title" style="font-size:20px;">Custom Expenses (${filteredCustom.length}/${customList.length})</h2>
            </div>
            <div class="payment-split-bar">
              <span><strong>Sparsh:</strong> ${formatInr(sparshInr / div)}</span>
              <span><strong>Ritika:</strong> ${formatInr(ritikaInr / div)}</span>
              <span><strong>Cash:</strong> ${formatJpy(cashSpentJpy / div)}</span>
              <span><strong>Card:</strong> ${formatJpy(cardSpentJpy / div)}</span>
              <span><strong>ICOCA:</strong> ${formatJpy(icocaSpentJpy / div)}</span>
            </div>
          </div>

          <div class="payment-split-bar" style="justify-content:flex-start;">
            ${Object.entries(cityTotals)
              .map(([ct, amt]) => `<span><strong>${esc(ct)}:</strong> ${formatInr(amt / div)}</span>`)
              .join("")}
          </div>

          <div class="chip-row">
            ${["All", "Osaka", "Kyoto", "Tokyo", "Pre-trip / Other"]
              .map(
                (ct) => `
              <button class="filter-chip ${state.budgetFilterCity === ct ? "active" : ""}" data-action="set-budget-city" data-val="${esc(ct)}">
                ${ct === "All" ? "All cities" : esc(ct)}
              </button>
            `
              )
              .join("")}
            ${["All", "Sparsh", "Ritika"]
              .map(
                (p) => `
              <button class="filter-chip ${state.budgetFilterPayer === p ? "active" : ""}" data-action="set-budget-payer" data-val="${esc(p)}">
                ${p === "All" ? "Both travellers" : "Paid by " + esc(p)}
              </button>
            `
              )
              .join("")}
          </div>

          ${
            filteredCustom.length === 0
              ? `<p style="margin:0; font-size:13.5px; color:var(--ink-muted);">${customList.length === 0 ? "No custom on-trip expenses logged yet. Tap <strong>+ Add On-Trip Expense</strong> above to record meals, konbini snacks, or transit." : "No expenses match the selected city or traveller filter."}</p>`
              : `
            <div class="section-stack" style="gap:8px;">
              ${filteredCustom
                .slice()
                .reverse()
                .map((ex) => {
                  const conv = toInrAndJpy(ex.amount, ex.currency || "JPY");
                  return `
                    <div class="expense-item-row">
                      <div>
                        <div style="font-weight:700; font-size:14.5px; color:var(--ink);">${esc(ex.title)}</div>
                        <div style="font-size:12px; color:var(--ink-muted);">
                          ${esc(ex.day)} · ${esc(ex.city || "Pre-trip / Other")} · ${esc(ex.category)} · <strong>${esc(ex.method)}</strong> · Paid by <strong>${esc(ex.paidBy || "Sparsh")}</strong>
                        </div>
                        ${ex.notes ? `<div style="font-size:12px; color:var(--ink-secondary); margin-top:2px;">${esc(ex.notes)}</div>` : ""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <div style="text-align:right;">
                          <div style="font-weight:700; color:var(--accent); font-size:14px;">${ex.currency === "INR" ? formatInr(ex.amount / div) : formatJpy(ex.amount / div)}</div>
                          <div style="font-size:11.5px; color:var(--ink-muted);">~${ex.currency === "INR" ? formatJpy(conv.jpy / div) : formatInr(conv.inr / div)}</div>
                        </div>
                        <button class="budget-mini-btn" data-action="edit-custom-expense" data-id="${esc(ex.id)}" aria-label="Edit ${esc(ex.title)}">Edit</button>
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
          <button class="subtab-btn ${state.bookingsSubTab === "prep" ? "active" : ""}" data-action="set-bookings-subtab" data-val="prep">Prep Checklist</button>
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
    if (state.bookingsSubTab === "prep") {
      return `
        <div class="section-stack">
          ${subTabBar}
          ${renderPrepChecklist()}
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
          <div class="progress-stats" style="gap:10px; align-items:center;">
            <div class="stat-item" style="text-align:right;">
              <span class="stat-val">${bookedCoreCount}/${coreItems.length}</span>
              <span class="stat-lbl">Core booked</span>
            </div>
            <div class="budget-utils-actions">
              <button class="budget-mini-btn" data-action="export-budget-json" title="Download full trip &amp; bookings backup">Export JSON</button>
              <label class="budget-mini-btn" style="display:inline-flex; align-items:center; cursor:pointer;" title="Restore trip &amp; bookings backup">
                Import JSON
                <input data-action="import-budget-file" type="file" accept=".json,application/json" style="display:none;" />
              </label>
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
                const meta = (state.bookingMeta && state.bookingMeta[b.id]) || {};
                const customStatus = meta.status || (isBooked ? "Booked" : b.defaultStatus === "Optional" ? "Optional" : "Pending");
                const amt = bookingAmounts(b);
                const bookBy = formatBookBy(b.bookBy);
                const hasConflict = b.notes && b.notes.includes("CONFLICT:");
                return `
                  <article class="card booking-card ${isBooked ? "is-done" : ""}">
                    <div class="booking-card-top">
                      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                        <span class="badge badge-neutral">#${b.num} · ${esc(b.category)}</span>
                        <span class="badge ${customStatus === "Booked" || customStatus === "Paid" ? "booking-status-booked" : customStatus === "Cancelled" ? "badge-caution" : b.defaultStatus === "Optional" ? "booking-status-optional" : "booking-status-pending"}">${esc(customStatus)}</span>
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
                      ${meta.ref ? `<span><strong>Ref:</strong> ${esc(meta.ref)}</span>` : ""}
                      ${meta.cancelBy ? `<span><strong>Free cancel by:</strong> ${esc(meta.cancelBy)}</span>` : ""}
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
                      meta.notes
                        ? `<div class="booking-notes"><strong>Saved note:</strong> ${esc(meta.notes)}</div>`
                        : ""
                    }

                    <details class="booking-edit-details">
                      <summary>Edit status, ref #, deadline &amp; notes</summary>
                      <div class="booking-edit-grid">
                        <label>
                          <span>Status</span>
                          <select data-action="update-booking-meta" data-id="${esc(b.id)}" data-field="status">
                            ${["Not started", "Pending", "Booked", "Paid", "Cancelled"]
                              .map((st) => `<option value="${st}" ${customStatus === st ? "selected" : ""}>${st}</option>`)
                              .join("")}
                          </select>
                        </label>
                        <label>
                          <span>Confirmation / Ref #</span>
                          <input type="text" placeholder="e.g. ABC123" value="${esc(meta.ref || "")}" data-action="update-booking-meta" data-id="${esc(b.id)}" data-field="ref" />
                        </label>
                        <label>
                          <span>Cancellation deadline</span>
                          <input type="date" value="${esc(meta.cancelBy || "")}" data-action="update-booking-meta" data-id="${esc(b.id)}" data-field="cancelBy" />
                        </label>
                        <label>
                          <span>Notes / Hotel name</span>
                          <input type="text" placeholder="e.g. Hotel name, check-in info" value="${esc(meta.notes || "")}" data-action="update-booking-meta" data-id="${esc(b.id)}" data-field="notes" />
                        </label>
                      </div>
                    </details>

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

  /* ---------- Render Preparation Checklist ---------- */
  function renderPrepChecklist() {
    const allTasks = [...(DATA.prepChecklist || []), ...(state.customPrepTasks || [])];
    const doneCount = allTasks.filter((t) => !!state.prepDone[t.id]).length;
    const pct = allTasks.length > 0 ? Math.round((doneCount / allTasks.length) * 100) : 0;

    return `
      <div class="section-stack">
        <section class="card section-stack" style="gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:8px;">
            <div>
              <span class="section-kicker">Pre-Trip Readiness</span>
              <h2 class="section-title" style="font-size:20px;">${doneCount}/${allTasks.length} preparation tasks done</h2>
            </div>
            <span class="badge badge-vegan">${pct}%</span>
          </div>
          <div class="budget-progress-track" style="height:8px;">
            <div class="budget-progress-fill" style="width:${Math.max(2, pct)}%"></div>
          </div>
        </section>

        <form id="add-prep-form" class="card section-stack" style="gap:10px;">
          <div style="font-weight:700; font-size:14.5px;">Add Custom Prep Task</div>
          <div class="expense-form-grid">
            <div class="expense-field">
              <label for="prep-title">Task</label>
              <input id="prep-title" type="text" required placeholder="e.g. Print Narita Express timetable" />
            </div>
            <div class="expense-field">
              <label for="prep-cat">Category</label>
              <select id="prep-cat">
                ${["Visa documents", "Flights", "Hotels", "Travel insurance", "SIM/eSIM", "IC cards", "Currency", "Attraction reservations", "Packing", "Important documents"]
                  .map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="expense-field">
              <label for="prep-due">Due date (optional)</label>
              <input id="prep-due" type="date" />
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="submit" class="btn-primary" style="min-height:36px; padding:0 14px; font-size:13px;">+ Add Task</button>
          </div>
        </form>

        <div class="section-stack" style="gap:8px;">
          ${allTasks
            .map((t) => {
              const isDone = !!state.prepDone[t.id];
              const isCustom = String(t.id).startsWith("cprep-");
              return `
                <article class="card checklist-row ${isDone ? "is-done" : ""}">
                  <button class="stop-done-btn ${isDone ? "checked" : ""}" data-action="toggle-prep-task" data-id="${esc(t.id)}" aria-label="Toggle ${esc(t.title)}">
                    ${ICONS.check}
                  </button>
                  <div style="flex:1; min-width:0;">
                    <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:2px;">
                      <span class="badge badge-neutral">${esc(t.category)}</span>
                      ${t.dueDate ? `<span style="font-size:11.5px; color:var(--ink-muted);">Due ${esc(t.dueDate)}</span>` : ""}
                    </div>
                    <div class="checklist-title">${esc(t.title)}</div>
                  </div>
                  ${
                    isCustom
                      ? `<button class="budget-mini-btn" data-action="delete-prep-task" data-id="${esc(t.id)}" aria-label="Delete task">✕</button>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  /* ---------- Render Travel Mode (On-the-Ground Mobile Experience) ---------- */
  function renderTravelMode() {
    const countdown = getTripCountdown();
    const activeDayNum = state.travelModeDay || countdown.dayNum || 1;
    const dayObj = DATA.itineraryDays.find((d) => d.day === activeDayNum) || DATA.itineraryDays[0];
    const nextStop = dayObj.stops.find((s) => !state.doneStops[s.id]) || dayObj.stops[dayObj.stops.length - 1];
    const doneCount = dayObj.stops.filter((s) => state.doneStops[s.id]).length;
    const cityMatch = DATA.meta.cities.find((c) => dayObj.shortCity && c.name.toLowerCase().includes(dayObj.shortCity.toLowerCase())) || DATA.meta.cities[0];
    const hotelArea = DATA.hotelAreas.find((h) => h.city.toLowerCase().includes(cityMatch.name.toLowerCase())) || DATA.hotelAreas[0];
    const nearbyVegan = DATA.veganRestaurants.filter((r) => r.city.toLowerCase() === cityMatch.name.toLowerCase());

    return `
      <div class="section-stack">
        <section class="travel-mode-banner">
          <div>
            <span class="hero-pill hero-pill-vegan">Travel Mode · Day ${dayObj.day} of 10</span>
            <h1 style="margin:6px 0 2px; font-family:var(--font-display); font-size:24px;">${esc(dayObj.dateLabel)} · ${esc(dayObj.city)}</h1>
            <p style="margin:0; font-size:13px; color:var(--ink-secondary);">${esc(dayObj.title)} (${doneCount}/${dayObj.stops.length} done)</p>
          </div>
          <button class="btn-secondary" data-action="toggle-travel-mode">Exit to Plan Mode</button>
        </section>

        <!-- Manual Day Selector -->
        <div class="day-pills-scroll" role="tablist" aria-label="Travel Mode day selector">
          ${DATA.itineraryDays
            .map(
              (d) => `
            <button class="day-pill ${d.day === dayObj.day ? "active" : ""}" data-action="set-travel-day" data-day="${d.day}">
              <span class="day-pill-num">Day ${d.day}</span>
              <span class="day-pill-date">${esc(d.dateLabel)}</span>
              <span class="day-pill-city">${esc(d.shortCity)}</span>
            </button>
          `
            )
            .join("")}
        </div>

        <!-- Quick On-Trip Actions -->
        <div class="travel-quick-actions">
          <button class="btn-primary" style="min-height:44px;" data-action="open-vegan-modal">${ICONS.leaf} Vegan Staff Card</button>
          <button class="btn-secondary" style="min-height:44px;" data-action="travel-quick-expense">💴 + Quick Expense</button>
          <button class="btn-secondary" style="min-height:44px;" data-action="open-converter-modal">⇄ ¥⇄₹</button>
          <button class="btn-secondary" style="min-height:44px;" data-nav="toolkit">🆘 Phrases &amp; SOS</button>
        </div>

        <!-- Next Activity Spotlight -->
        ${
          nextStop
            ? `
          <section class="card next-stop-spotlight">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="section-kicker">${state.doneStops[nextStop.id] ? "All Stops Completed Today" : "Next Up"} · ${esc(nextStop.time)}</span>
              <span class="badge ${typeBadgeClass(nextStop.type)}">${esc(nextStop.type)}</span>
            </div>
            <h2 style="margin:4px 0 6px; font-family:var(--font-display); font-size:21px;">${esc(nextStop.stop)}</h2>
            <p style="margin:0 0 8px; font-size:14px; color:var(--ink-secondary);">${esc(nextStop.whatToDo)}</p>
            ${nextStop.gettingThere ? `<div class="stop-transit" style="margin-bottom:10px;">${ICONS.transit}<span>${esc(nextStop.gettingThere)}</span></div>` : ""}
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a class="btn-primary" style="min-height:44px; text-decoration:none; display:inline-flex; align-items:center; gap:6px; flex:1; justify-content:center;" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(nextStop.mapQuery)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.mapPin} Navigate Now
              </a>
              <button class="btn-secondary" style="min-height:44px;" data-action="toggle-done" data-id="${esc(nextStop.id)}">
                ${state.doneStops[nextStop.id] ? "✓ Completed (Undo)" : "✓ Mark Done"}
              </button>
            </div>
          </section>
        `
            : ""
        }

        <!-- Today's Compact Schedule -->
        <section class="card section-stack" style="gap:8px;">
          <span class="section-kicker">Today's Stops (${doneCount}/${dayObj.stops.length})</span>
          <div class="stop-list-wrap">
            ${dayObj.stops.map((s) => renderStopListItem(s, null)).join("")}
          </div>
        </section>

        <!-- Hotel Base & Nearby Vegan Spots -->
        <section class="grid-2">
          <article class="card section-stack" style="gap:8px;">
            <span class="section-kicker">Basecamp · ${esc(hotelArea.city)}</span>
            <h3 style="margin:0; font-size:17px;">${esc(hotelArea.area)}</h3>
            <p style="margin:0; font-size:13px; color:var(--ink-secondary);">${esc(hotelArea.closeTo)}</p>
            <div>
              <a class="map-link-btn" href="${mapUrl(hotelArea.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin} Open Base Area in Maps</a>
            </div>
          </article>

          <article class="card section-stack" style="gap:8px;">
            <span class="section-kicker">Vegan Spots in ${esc(cityMatch.name)} (${nearbyVegan.length})</span>
            <div class="section-stack" style="gap:6px;">
              ${nearbyVegan
                .slice(0, 4)
                .map(
                  (r) => `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px;">
                  <div>
                    <strong>${esc(r.place)}</strong>
                    <div style="font-size:11.5px; color:var(--ink-muted);">${esc(r.status)} · ${esc(r.usedOn)}</div>
                  </div>
                  <a class="map-link-btn" style="padding:5px 9px; font-size:11.5px;" href="${mapUrl(r.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.mapPin}</a>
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

  /* ---------- Render Travel Toolkit ---------- */
  function renderToolkit() {
    const sub = state.toolkitSubTab || "phrases";
    const phrases = (DATA.phrasebook || []).filter(
      (p) => !state.phraseCategoryFilter || state.phraseCategoryFilter === "All" || p.category === state.phraseCategoryFilter
    );
    const phraseCats = ["All", ...Array.from(new Set((DATA.phrasebook || []).map((p) => p.category)))];
    const packList = [...(DATA.packingChecklist || []), ...(state.customPackingItems || [])];
    const packDoneCount = packList.filter((p) => !!state.packingDone[p.id]).length;
    const packPct = packList.length > 0 ? Math.round((packDoneCount / packList.length) * 100) : 0;
    const isOfflineReady = "serviceWorker" in navigator && location.protocol !== "file:";

    return `
      <div class="section-stack">
        <div class="section-header">
          <span class="section-kicker">On-The-Ground Utilities</span>
          <h1 class="section-title">Travel Toolkit</h1>
          <p class="section-desc">Japanese phrasebook, packing checklist, verified emergency numbers, and offline readiness.</p>
        </div>

        <div class="subtabs-wrap" role="tablist">
          <button class="subtab-btn ${sub === "phrases" ? "active" : ""}" data-action="set-toolkit-sub" data-val="phrases">Phrasebook</button>
          <button class="subtab-btn ${sub === "packing" ? "active" : ""}" data-action="set-toolkit-sub" data-val="packing">Packing (${packDoneCount}/${packList.length})</button>
          <button class="subtab-btn ${sub === "emergency" ? "active" : ""}" data-action="set-toolkit-sub" data-val="emergency">Emergency &amp; Offline</button>
        </div>

        ${
          sub === "phrases"
            ? `
          <div class="section-stack" style="gap:12px;">
            <div class="chip-row">
              ${phraseCats
                .map(
                  (c) => `
                <button class="filter-chip ${state.phraseCategoryFilter === c ? "active" : ""}" data-action="set-phrase-cat" data-val="${esc(c)}">${esc(c)}</button>
              `
                )
                .join("")}
            </div>
            <div class="grid-2">
              ${phrases
                .map(
                  (p) => `
                <article class="card phrase-card">
                  <span class="badge badge-neutral" style="align-self:flex-start;">${esc(p.category)}</span>
                  <div class="phrase-jp">${esc(p.jp)}</div>
                  <div class="phrase-romaji">${esc(p.romaji)}</div>
                  <div class="phrase-en">${esc(p.en)}</div>
                  <div class="phrase-actions">
                    <span></span>
                    <button class="btn-secondary" style="min-height:36px; padding:6px 12px; font-size:12px;" data-action="copy-text" data-text="${esc(p.jp)}">
                      ${ICONS.copy} Copy
                    </button>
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
          sub === "packing"
            ? `
          <div class="section-stack" style="gap:12px;">
            <section class="card section-stack" style="gap:10px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                <div>
                  <span class="section-kicker">Packing Progress</span>
                  <h2 class="section-title" style="font-size:19px;">${packDoneCount}/${packList.length} packed</h2>
                </div>
                <span class="badge badge-vegan">${packPct}%</span>
              </div>
              <div class="budget-progress-track" style="height:8px;">
                <div class="budget-progress-fill" style="width:${Math.max(2, packPct)}%"></div>
              </div>
            </section>

            <form id="add-packing-form" class="card section-stack" style="gap:10px;">
              <div style="font-weight:700; font-size:14.5px;">Add Custom Packing Item</div>
              <div class="expense-form-grid">
                <div class="expense-field">
                  <label for="pack-title">Item</label>
                  <input id="pack-title" type="text" required placeholder="e.g. Sunglasses & lip balm" />
                </div>
                <div class="expense-field">
                  <label for="pack-cat">Category</label>
                  <select id="pack-cat">
                    ${["Documents", "Clothing", "Electronics", "Toiletries", "Medicines & essentials", "Travel accessories"]
                      .map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)
                      .join("")}
                  </select>
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end;">
                <button type="submit" class="btn-primary" style="min-height:36px; padding:0 14px; font-size:13px;">+ Add Item</button>
              </div>
            </form>

            <div class="section-stack" style="gap:8px;">
              ${packList
                .map((p) => {
                  const isDone = !!state.packingDone[p.id];
                  const isCustom = String(p.id).startsWith("cpack-");
                  return `
                    <article class="card checklist-row ${isDone ? "is-done" : ""}">
                      <button class="stop-done-btn ${isDone ? "checked" : ""}" data-action="toggle-pack-item" data-id="${esc(p.id)}" aria-label="Toggle ${esc(p.title)}">
                        ${ICONS.check}
                      </button>
                      <div style="flex:1; min-width:0;">
                        <span class="badge badge-neutral">${esc(p.category)}</span>
                        <div class="checklist-title">${esc(p.title)}</div>
                      </div>
                      ${
                        isCustom
                          ? `<button class="budget-mini-btn" data-action="delete-pack-item" data-id="${esc(p.id)}" aria-label="Delete item">✕</button>`
                          : ""
                      }
                    </article>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          sub === "emergency"
            ? `
          <div class="section-stack" style="gap:12px;">
            <div class="grid-2">
              ${(DATA.emergencyInfo.numbers || [])
                .map(
                  (n) => `
                <article class="card section-stack" style="gap:6px;">
                  <span class="section-kicker">${esc(n.label)}</span>
                  <div style="font-family:var(--font-display); font-size:26px; font-weight:700; color:var(--accent);">${esc(n.number)}</div>
                  <p style="margin:0; font-size:13px; color:var(--ink-secondary);">${esc(n.note)}</p>
                </article>
              `
                )
                .join("")}
            </div>
            <article class="card section-stack" style="gap:6px;">
              <span class="section-kicker">Embassy Contact</span>
              <h3 style="margin:0; font-size:18px;">${esc(DATA.emergencyInfo.embassy.name)}</h3>
              <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">${esc(DATA.emergencyInfo.embassy.address)}</p>
              <div style="font-weight:700; font-size:14px;">Phone: ${esc(DATA.emergencyInfo.embassy.phone)}</div>
              <p style="margin:0; font-size:12.5px; color:var(--ink-muted);">${esc(DATA.emergencyInfo.embassy.note)}</p>
            </article>
            <article class="card section-stack" style="gap:6px;">
              <span class="section-kicker">Offline PWA Status</span>
              <div style="font-weight:700; font-size:14.5px;">${isOfflineReady ? "✓ Offline caching enabled (Service Worker)" : "Local / file mode active"}</div>
              <p style="margin:0; font-size:13px; color:var(--ink-secondary);">Itinerary, hotel areas, bookings, Japanese phrases, vegan card, and emergency info are stored locally and work without internet.</p>
            </article>
          </div>
        `
            : ""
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

    if (state.travelMode) {
      mount.innerHTML = renderTravelMode();
    } else if (state.activeTab === "overview") mount.innerHTML = renderOverview();
    else if (state.activeTab === "itinerary") mount.innerHTML = renderItinerary();
    else if (state.activeTab === "vegan") mount.innerHTML = renderVegan();
    else if (state.activeTab === "stays") mount.innerHTML = renderStays();
    else if (state.activeTab === "fuji") mount.innerHTML = renderFujiCrowdsShop();
    else if (state.activeTab === "bookings") mount.innerHTML = renderBookings();
    else if (state.activeTab === "toolkit") mount.innerHTML = renderToolkit();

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

    const konbiniSearchEl = document.getElementById("konbini-search");
    if (konbiniSearchEl) {
      konbiniSearchEl.addEventListener("input", (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart;
        state.konbiniSearchQuery = val;
        saveState();
        render();
        const fresh = document.getElementById("konbini-search");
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
      case "set-konbini-status": {
        state.konbiniStatusFilter = val || "all";
        saveState();
        render();
        break;
      }
      case "set-konbini-filter": {
        state.konbiniCategoryFilter = val || "all";
        saveState();
        render();
        break;
      }
      case "set-konbini-store": {
        state.konbiniStoreFilter = val || "All";
        saveState();
        render();
        break;
      }
      case "reset-konbini-filters": {
        state.konbiniStatusFilter = "all";
        state.konbiniCategoryFilter = "all";
        state.konbiniStoreFilter = "All";
        state.konbiniSearchQuery = "";
        saveState();
        render();
        break;
      }
      case "set-snack-area": {
        state.snackAreaFilter = val;
        saveState();
        render();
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
        state.bookingMeta = state.bookingMeta || {};
        if (state.bookedItems[id]) {
          delete state.bookedItems[id];
          if (state.bookingMeta[id] && (state.bookingMeta[id].status === "Booked" || state.bookingMeta[id].status === "Paid")) {
            delete state.bookingMeta[id].status;
          }
        } else {
          state.bookedItems[id] = true;
          if (state.bookingMeta[id] && (state.bookingMeta[id].status === "Not started" || state.bookingMeta[id].status === "Pending" || state.bookingMeta[id].status === "Cancelled")) {
            state.bookingMeta[id].status = "Booked";
          }
        }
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
      case "go-bookings-list": {
        state.bookingsSubTab = "bookings";
        setTab("bookings");
        break;
      }
      case "go-prep-checklist": {
        state.bookingsSubTab = "prep";
        setTab("bookings");
        break;
      }
      case "toggle-travel-mode": {
        state.travelMode = !state.travelMode;
        saveState();
        render({ animate: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      }
      case "set-travel-day": {
        state.travelModeDay = parseInt(actionEl.getAttribute("data-day"), 10) || 1;
        saveState();
        render();
        break;
      }
      case "travel-quick-expense": {
        state.travelMode = false;
        state.bookingsSubTab = "budget";
        state.showAddExpenseForm = true;
        setTab("bookings");
        break;
      }
      case "open-converter-modal": {
        openConverterModal();
        break;
      }
      case "set-itinerary-view": {
        state.itineraryView = val || "timeline";
        saveState();
        render();
        break;
      }
      case "toggle-stop-expand": {
        state.expandedStops = state.expandedStops || {};
        if (state.expandedStops[id]) delete state.expandedStops[id];
        else state.expandedStops[id] = true;
        saveState();
        render();
        break;
      }
      case "toggle-expand-all-stops": {
        const currentDay = DATA.itineraryDays.find((d) => d.day === state.selectedDay) || DATA.itineraryDays[0];
        state.expandedStops = state.expandedStops || {};
        const expand = val === "expand";
        currentDay.stops.forEach((s) => {
          if (expand) state.expandedStops[s.id] = true;
          else delete state.expandedStops[s.id];
        });
        saveState();
        render();
        break;
      }
      case "set-vegan-cat": {
        state.veganCategoryFilter = val;
        saveState();
        render();
        break;
      }
      case "set-vegan-price": {
        state.veganPriceFilter = val;
        saveState();
        render();
        break;
      }
      case "toggle-vegan-fav-only": {
        state.veganFavOnly = !state.veganFavOnly;
        saveState();
        render();
        break;
      }
      case "toggle-vegan-fav": {
        state.favouriteRestaurants = state.favouriteRestaurants || {};
        if (state.favouriteRestaurants[id]) delete state.favouriteRestaurants[id];
        else state.favouriteRestaurants[id] = true;
        saveState();
        render();
        break;
      }
      case "reset-vegan-filters": {
        state.veganCityFilter = "All";
        state.veganCategoryFilter = "All";
        state.veganPriceFilter = "All";
        state.fullyVeganOnly = false;
        state.veganFavOnly = false;
        saveState();
        render();
        break;
      }
      case "toggle-prep-task": {
        state.prepDone = state.prepDone || {};
        if (state.prepDone[id]) delete state.prepDone[id];
        else state.prepDone[id] = true;
        saveState();
        render();
        break;
      }
      case "delete-prep-task": {
        state.customPrepTasks = (state.customPrepTasks || []).filter((t) => t.id !== id);
        delete state.prepDone[id];
        saveState();
        render();
        break;
      }
      case "set-toolkit-sub": {
        state.toolkitSubTab = val || "phrases";
        saveState();
        render({ animate: true });
        break;
      }
      case "set-phrase-cat": {
        state.phraseCategoryFilter = val || "All";
        saveState();
        render();
        break;
      }
      case "toggle-pack-item": {
        state.packingDone = state.packingDone || {};
        if (state.packingDone[id]) delete state.packingDone[id];
        else state.packingDone[id] = true;
        saveState();
        render();
        break;
      }
      case "delete-pack-item": {
        state.customPackingItems = (state.customPackingItems || []).filter((p) => p.id !== id);
        delete state.packingDone[id];
        saveState();
        render();
        break;
      }
      case "set-budget-city": {
        state.budgetFilterCity = val || "All";
        saveState();
        render();
        break;
      }
      case "set-budget-payer": {
        state.budgetFilterPayer = val || "All";
        saveState();
        render();
        break;
      }
      case "edit-custom-expense": {
        state.editingExpenseId = id;
        state.showAddExpenseForm = true;
        saveState();
        render();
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
        if (!state.showAddExpenseForm) state.editingExpenseId = null;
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
        if (!window.confirm("Delete this expense?")) break;
        state.customExpenses = (state.customExpenses || []).filter((x) => x.id !== id);
        if (state.editingExpenseId === id) state.editingExpenseId = null;
        saveState();
        render();
        break;
      }
      case "export-budget-csv": {
        const rows = [["Title", "Amount", "Currency", "INR Equivalent", "Category", "City", "Day", "Method", "Paid By", "Notes"]];
        (state.customExpenses || []).forEach((ex) => {
          const conv = toInrAndJpy(ex.amount, ex.currency || "JPY");
          rows.push([
            ex.title,
            ex.amount,
            ex.currency || "JPY",
            conv.inr,
            ex.category,
            ex.city || "Pre-trip / Other",
            ex.day,
            ex.method,
            ex.paidBy || "Sparsh",
            ex.notes || ""
          ]);
        });
        const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "japan-2027-expenses.csv";
        a.click();
        URL.revokeObjectURL(url);
        showToast("Exported expenses CSV");
        break;
      }
      case "export-budget-json": {
        const payload = buildBackupPayload();
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "japan-2027-backup.json";
        a.click();
        URL.revokeObjectURL(url);
        showToast("Exported backup JSON");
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

  document.addEventListener("input", (e) => {
    const target = e.target;
    if (target && target.matches && target.matches('[data-action="update-booking-meta"]')) {
      const id = target.getAttribute("data-id");
      const field = target.getAttribute("data-field");
      state.bookingMeta = state.bookingMeta || {};
      state.bookingMeta[id] = state.bookingMeta[id] || {};
      state.bookingMeta[id][field] = target.value;
      saveState();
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
    } else if (target && target.matches && target.matches('[data-action="update-booking-meta"]')) {
      const id = target.getAttribute("data-id");
      const field = target.getAttribute("data-field");
      state.bookingMeta = state.bookingMeta || {};
      state.bookingMeta[id] = state.bookingMeta[id] || {};
      state.bookingMeta[id][field] = target.value;
      if (field === "status") {
        if (target.value === "Booked" || target.value === "Paid") state.bookedItems[id] = true;
        else if (target.value === "Not started" || target.value === "Pending" || target.value === "Cancelled") delete state.bookedItems[id];
      }
      saveState();
      render();
    } else if (
      target &&
      (target.id === "import-budget-file" || (target.matches && target.matches('[data-action="import-budget-file"]'))) &&
      target.files &&
      target.files[0]
    ) {
      const file = target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          restoreBackupPayload(parsed);
        } catch {
          alert("Could not import JSON: invalid backup file.");
        }
        target.value = "";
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
      const city = document.getElementById("exp-city").value || "Pre-trip / Other";
      const day = document.getElementById("exp-day").value;
      const method = document.getElementById("exp-method").value || "Cash";
      const paidBy = document.getElementById("exp-payer").value || "Sparsh";
      const notes = (document.getElementById("exp-notes").value || "").trim();
      if (!title || !Number.isFinite(amount) || amount < 0) return;

      state.customExpenses = state.customExpenses || [];
      if (state.editingExpenseId) {
        const idx = state.customExpenses.findIndex((x) => x.id === state.editingExpenseId);
        if (idx !== -1) {
          state.customExpenses[idx] = Object.assign({}, state.customExpenses[idx], {
            title,
            amount,
            currency,
            category,
            city,
            day,
            method,
            paidBy,
            notes
          });
        }
        state.editingExpenseId = null;
      } else {
        state.customExpenses.push({
          id: "exp-" + Date.now(),
          title,
          amount,
          currency,
          category,
          city,
          day,
          method,
          paidBy,
          notes
        });
      }
      state.showAddExpenseForm = false;
      saveState();
      render();
    } else if (e.target && e.target.id === "add-prep-form") {
      e.preventDefault();
      const title = document.getElementById("prep-title").value.trim();
      const category = document.getElementById("prep-cat").value;
      const dueDate = document.getElementById("prep-due").value || "";
      if (!title) return;
      state.customPrepTasks = state.customPrepTasks || [];
      state.customPrepTasks.push({
        id: "cprep-" + Date.now(),
        category,
        title,
        dueDate
      });
      saveState();
      render();
    } else if (e.target && e.target.id === "add-packing-form") {
      e.preventDefault();
      const title = document.getElementById("pack-title").value.trim();
      const category = document.getElementById("pack-cat").value;
      if (!title) return;
      state.customPackingItems = state.customPackingItems || [];
      state.customPackingItems.push({
        id: "cpack-" + Date.now(),
        category,
        title
      });
      saveState();
      render();
    }
  });

  // Initial render
  render({ animate: true });
})();
