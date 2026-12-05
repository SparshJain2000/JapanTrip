# AGENTS.md — Japan Trip Guide 2027

This document is the technical reference and onboarding guide for AI coding agents working on this repository. All details below are derived directly from the repository files.

---

## 1. Project Overview

### Purpose
**Japan Guide 2027** (`Japan Guide 2027 · Osaka, Kyoto & Tokyo`) is a mobile-first, offline-friendly static web application built as an on-the-ground travel companion for **two strictly vegan travellers** visiting Japan from **20–29 March 2027** (outbound from Delhi on 19 March 2027).

It transforms the static reference sheets of a trip-planning spreadsheet into an interactive guide, while intentionally omitting personal/mutable spreadsheet tracker tabs (live booking confirmations, personal spend logs, pre-trip task checklists, and manual verification lists).

### Primary Features
- **Overview (`overview` tab)**: Route arc (`DEL → Osaka 2n → Kyoto 3n → Tokyo 4n → NRT → DEL`), city basecamp jump cards, live on-trip progress counters (stops completed, Goshuin temple stamps collected, vegan spots), a live-converted planned budget breakdown (`₹4,21,216` for two at `₹0.60/¥1`), Takkyubin luggage-forwarding instructions, and essential mobile apps/cash prep.
- **10-Day Stop-by-Stop Itinerary (`itinerary` tab)**: 97 stops across Days 1–10 with sticky day pills, route-order summaries, category badges (`Transport`, `Stay`, `Food`, `Sight`, `Shop`), priority badges (`Essential`, `Must-see`, `Nice to have`, `Skip first`), **Tired Mode** (hides `Skip first` stops), type filters, single-day or **All days** search, **Done** and **Goshuin stamp** checkboxes, and Google Maps search links.
- **Vegan Companion (`vegan` tab + `#open-vegan-card-btn`)**:
  - **Full-Screen Staff Card Modal (`#vegan-modal`)**: High-contrast Japanese declaration (`私は完全菜食（ビーガン）です。`) with tappable follow-up questions to highlight for restaurant staff.
  - **Phrase Card**: 9 Japanese/rōmaji/English phrases with one-tap clipboard copy.
  - **Label Watchlist**: 11 non-vegan Japanese ingredients/terms (`だし`, `かつお節`, `いりこ`, `エキス`, etc.) for reading konbini and supermarket labels.
  - **Restaurants**: 16 curated vegan/vegan-friendly spots across Osaka, Kyoto, and Tokyo, filterable by city and a **Fully vegan only** toggle.
- **Stays & Flights (`stays` tab)**: Hotel area guides (`Namba/Shinsaibashi`, `Shijo-Kawaramachi`, `Ueno`, and `Shinjuku` alternative) plus outbound/return flight legs (`BR368`/`BR178`, `VJ823`/`VJ895`), 8 pre-flight checks, and Tokyo → Delhi return alternatives.
- **Mt. Fuji, Crowds & Shopping (`fuji` tab)**: 4 Mt. Fuji day-trip options (including the Friday/Saturday weather-swap plan), 12 crowd-timing tips, a `¥20,000` shopping plan across 9 stops with check-off toggles, optional budget stores, and post-Nov 2026 Japan tax-free departure rules.
- **Global Utilities (Persistent Header)**:
  - **Dark Theme Toggle (`#theme-toggle-btn`)**: Light (`Sakura & Sumi`) and Dark (`Yozakura`) themes persisted in `localStorage`.
  - **Live `¥ ⇄ ₹` Converter (`#converter-modal`)**: Bidirectional JPY/INR converter with editable exchange rate (default `0.60`) that dynamically updates all `₹` estimates across the entire site.

### Tech Stack & Dependencies
- **Languages**: Vanilla HTML5, CSS3 (custom properties, Flexbox, Grid), and ES6+ JavaScript (classic scripts, no transpilation).
- **Runtime / Build Dependencies**: **None** (`package.json`, `node_modules`, bundlers, and frameworks are intentionally absent).
- **External Network Resources**:
  - Google Fonts (`Fraunces`, `Noto Sans JP`, `Plus Jakarta Sans`) loaded via `<link>` in `index.html` with local system-font fallbacks in `styles.css`.
  - Outbound links to Google Maps Search (`https://www.google.com/maps/search/?api=1&query=...`) and external reference sites (e.g. Kyoto congestion forecast) open in new tabs (`target="_blank" rel="noopener noreferrer"`).

---

## 2. Architecture & Codebase Structure

### Directory Layout
```text
/Users/sparsh/Documents/Projects/JAPAN_TRIP/
├── index.html   (150 lines)   — App shell, sticky header, mobile bottom nav, modal containers
├── styles.css   (1,897 lines) — Light/dark CSS variables, editorial theme, responsive layouts
├── data.js      (1,881 lines) — Static trip dataset assigned to window.JAPAN_GUIDE_DATA
├── app.js       (1,294 lines) — State management, view renderers, event delegation, modals
└── AGENTS.md                  — Project documentation for AI coding agents
```

### Architectural Pattern
The application is a **single-page client-rendered vanilla JS app** using classic `<script>` tags (not `<script type="module">`) so it works both over HTTP (`python3 -m http.server`) and directly via `file://` in a browser without CORS errors:
1. `index.html` runs an inline `<head>` script to apply `data-theme` before first paint, renders the persistent shell (`.top-header`, `<main id="main-content">`, `.mobile-bottom-nav`, `#vegan-modal`, `#converter-modal`), and loads `data.js` followed by `app.js`.
2. `data.js` attaches the immutable static dataset to `window.JAPAN_GUIDE_DATA`.
3. `app.js` executes an IIFE (`(function () { ... })()`), hydrates `state` from `localStorage`, and calls `render()` to write HTML into `#main-content` based on `state.activeTab`.

### Execution & Data Flow
1. **Navigation**: Clicking any `[data-nav]` element (header brand, desktop `.nav-link`, or mobile `.bottom-nav-item`) triggers `setTab(tab)`, which updates `state.activeTab`, persists to `localStorage`, calls `render()`, and scrolls to top.
2. **State Updates & Re-rendering**: Clicking any `[data-action]` element is handled by a single global `document.addEventListener("click", ...)` delegator in `app.js`. Handlers mutate `state`, call `saveState()`, and invoke `render()` (or `renderVeganModalBody()` / `applyTheme()` for targeted updates).
3. **Live Currency Conversion**: Updating `#conv-rate` in `#converter-modal` mutates `state.exchangeRate`, saves to `localStorage`, and triggers `render()`, recalculating `jpyToInr()` across Overview budget bars, Itinerary cost estimates, Hotel area budgets, Mt. Fuji options, and Shopping cards.
4. **Live Itinerary Search**: `render()` re-attaches an `input` listener to `#itinerary-search` after each DOM replacement, updates `state.searchQuery`, re-renders, and restores focus and caret selection (`setSelectionRange`) on the new `#itinerary-search` element.

---

## 3. Technical Implementation

### Data Schema (`window.JAPAN_GUIDE_DATA` in `data.js`)
Top-level keys and counts:
- `meta`: Trip title, subtitle, `defaultExchangeRate` (`0.6`), `travellers` (`2`), `tripStart` (`"2027-03-19"`), and `cities` (3 city summary objects: Osaka, Kyoto, Tokyo).
- `budgetSnapshot`: `plannedTotalInr` (`421216`), `perPersonInr` (`210608`), `plannedTotalJpyEq` (`702026`), `optionalExtraShoppingJpy` (`30000`), `notes`, `categories` (10 items with `currency: "INR" | "JPY"` and `amount`), and `attractionsItemised` (10 entries).
- `logisticsEssentials`: `takkyubin` forwarding guide and `appsAndPrep` (7 items).
- `flights`: `outbound` (EVA Air `BR368` + `BR178`), `returnTrip` (VietJet `VJ823` + `VJ895`), `checks` (8 items), `alternatives` (3 items).
- `hotelAreas`: 4 area objects (`city`, `nights`, `area`, `budgetJpy`, `budgetDetail`, `whyFits`, `closeTo`, `avoid`, `mapQuery`).
- `itineraryDays`: Array of **10 days** (`day` 1–10) containing **97 stops** total. Each stop includes `id` (e.g., `"d4-1"`), `time`, `type` (`"Transport" | "Stay" | "Food" | "Sight" | "Shop"`), `priority` (`"Essential" | "Must-see" | "Nice to have" | "Skip first"`), `stop`, `whatToDo`, `gettingThere`, `cost`, optional `costYen` (number), `veganNote`, optional `veganWarn` (boolean), `goshuin`, and `mapQuery`.
- `veganCard`: `phrases` (9 objects with `id`, `jp`, `romaji`, `en`, optional `core: true`) and `labelWatchlist` (11 objects with `jp`, `romaji`, `meaning`).
- `veganRestaurants`: 16 objects (`city`, `place`, `status`: `"Fully vegan" | "Vegan options"`, `usedOn`, `notes`, `mapQuery`).
- `mtFuji`: `note` and `options` (4 objects: `A`, `B`, `C`, `D`).
- `crowdTips`: 12 objects (`place`, `city`, `day`, `bestTime`, `hours`, `note`, plus `mapQuery` or `link`).
- `shopping`: `plannedTotalJpy` (`20000`), `items` (9 objects with `id`, `day`, `date`, `city`, `shop`, `worthFor`, `why`, `plannedJpy`, `note`, `mapQuery`), `optionalExtras` (4 objects), and `taxFreeRules` (5 strings).

### State Management & Persistence (`app.js`)
- **Storage Key**: `"japan_guide_2027_state_v1"` in `localStorage`.
- **State Shape (`defaultState`)**:
  - Navigation & Filters: `activeTab` (`"overview"`), `selectedDay` (`1`), `tiredMode` (`false`), `typeFilter` (`"All"`), `priorityFilter` (`"All"`), `searchQuery` (`""`), `searchAllDays` (`false`), `veganSubTab` (`"card"`), `veganCityFilter` (`"All"`), `fullyVeganOnly` (`false`), `staysSubTab` (`"hotels"`), `fujiSubTab` (`"mtfuji"`), `crowdCityFilter` (`"All"`), `shopCityFilter` (`"All"`).
  - Preferences & Progress: `exchangeRate` (`0.6`), `theme` (`"light" | "dark"`), `doneStops` (`{ [stopId]: true }`), `goshuinStamps` (`{ [stopId]: true }`), `boughtShopping` (`{ [shopId]: true }`), `highlightedStaffQ` (`string | null`).
- **Storage Resilience**: `loadState()` and `saveState()` wrap `localStorage` calls in `try/catch` blocks to fail gracefully in restricted/private browser contexts.

### Theme & Styling Architecture (`styles.css`)
- **Theme Tokens**: All colors are defined as CSS custom properties on `:root` (light theme) and overridden on `:root[data-theme="dark"]` (with `color-scheme: dark`).
- **Flash-Free Load**: An inline `<script>` in `index.html` reads `japan_guide_2027_state_v1` from `localStorage` and sets `data-theme` on `<html>` plus `#meta-theme-color` before stylesheets/body render.
- **Responsive Breakpoints**:
  - Default styles target mobile (`< 768px`), featuring `.mobile-bottom-nav` (fixed 5-column grid with `env(safe-area-inset-bottom)` padding) and `.day-picker-sticky` below `.top-header`.
  - `@media (max-width: 440px)`: Hides `.hide-xs` (`Vegan Card` text label, keeping the leaf icon) and tightens header padding/font sizes so Brand + Theme toggle + `¥⇄₹` + Vegan button fit on a single row (`360px–440px`).
  - `@media (min-width: 768px)`: Shows `.desktop-nav`, hides `.mobile-bottom-nav`, switches `.grid-2` and `.grid-3` to multi-column CSS Grid, and centers `.modal-backdrop` sheets as rounded dialogs.

---

## 4. Development Setup & Workflows

### Prerequisites
- Any modern web browser (to view `index.html`).
- **Python 3** (for local HTTP serving) and **Node.js** (for JS syntax validation). No `npm install` or build step is required.

### Running Locally
Serve the project directory with Python:
```bash
python3 -m http.server 8765 --directory /Users/sparsh/Documents/Projects/JAPAN_TRIP
```
Then open `http://localhost:8765/`. Alternatively, open `/Users/sparsh/Documents/Projects/JAPAN_TRIP/index.html` directly via `file://`.

### Verification Commands
Syntax-check both JavaScript files:
```bash
node --check /Users/sparsh/Documents/Projects/JAPAN_TRIP/data.js && node --check /Users/sparsh/Documents/Projects/JAPAN_TRIP/app.js
```
Validate `data.js` structure/counts in Node:
```bash
node -e 'const fs=require("fs"); const vm=require("vm"); const ctx={window:{}}; vm.runInNewContext(fs.readFileSync("/Users/sparsh/Documents/Projects/JAPAN_TRIP/data.js","utf8"), ctx); console.log(Object.keys(ctx.window.JAPAN_GUIDE_DATA));'
```
- **Build / Lint / Format / Automated Test Suite**: None configured in this repository.

---

## 5. Coding Conventions & Best Practices

- **XSS-Safe HTML Templating**: Always escape dynamic strings interpolated into template literals using `esc(str)` in `app.js`.
- **Event Delegation**: Register tab/action interactions via `data-nav`, `data-action`, `data-val`, `data-id`, and `data-day` attributes handled in the global click listener rather than binding per-card listeners inside `render()`.
- **Theme-Safe Styling**: Never hardcode light-only or dark-only hex colors in `app.js` inline styles or `styles.css` component rules. Define semantic CSS variables in both `:root` and `:root[data-theme="dark"]` (e.g., `--active-pill-bg`, `--transit-text`, `--blossom-note` pattern).
- **Mobile Touch & Input Ergonomics**:
  - Keep interactive controls at `min-height: 36px–44px`.
  - Keep text/number `<input>` font sizes at `>= 16px` (`search-input`, `rate-adjuster input`, `converter-row input`) to prevent iOS Safari auto-zoom on focus.
- **Map Links**: Always build Google Maps links with `mapUrl(query)` (`https://www.google.com/maps/search/?api=1&query=...`) rather than raw unencoded strings.

---

## 6. Testing & Debugging

### Current Test Coverage
- There are **no automated unit or E2E test files** in the repository.
- Verification relies on `node --check` for JS syntax and manual/browser inspection across desktop (`1280×800`) and mobile (`390×844`) viewports.

### Browser Verification Checklist
When modifying UI, styles, or state logic, verify:
1. **Zero console/page errors** across all 5 tabs and both modals.
2. **Zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth`) on mobile (`390×844`), especially in `.header-inner`, `.subtabs-wrap`, and `.chip-row`.
3. **Both Themes**: Toggle `#theme-toggle-btn` and inspect all 5 views + `#vegan-modal` + `#converter-modal` in both light and dark modes, plus reload persistence.
4. **Interactive Flows**: Day switching (and centering active `.day-pill`), Tired Mode filtering, All-days search focus retention, Done/Goshuin/Shopping toggles, `Fully vegan only` filter, and `¥ ⇄ ₹` rate updates.

### Common Troubleshooting
- **Changes not visible after editing**: Hard-reload the browser (`Cmd+Shift+R`) or check if stale state in `localStorage` (`japan_guide_2027_state_v1`) is holding an old `activeTab` or filter; clear it in DevTools Console with `localStorage.removeItem("japan_guide_2027_state_v1")`.

---

## 7. Important Context & Gotchas

1. **Classic Script Loading (`file://` compatibility)**: `index.html` intentionally uses `<script src="data.js"></script>` and `<script src="app.js"></script>` without `type="module"`. Converting to ES modules will break opening `index.html` directly over `file://` due to browser CORS restrictions.
2. **Inline Pre-Paint Theme Script**: The `<head>` script in `index.html` duplicates the `"japan_guide_2027_state_v1"` `localStorage` key name from `app.js`. If `STORAGE_KEY` in `app.js` changes, update `index.html` to match.
3. **Search Input Focus Preservation**: `render()` replaces `mount.innerHTML` wholesale on every keystroke in `#itinerary-search`. If you add another live-filtering text input inside `#main-content`, you must replicate the focus/caret restoration pattern used for `#itinerary-search` in `app.js` (lines 1056–1072).
4. **Inner `subtabs-wrap` Width on `390px` Mobile**: Three-button `.subtabs-wrap` bars use `min-width: 0; white-space: nowrap; text-overflow: ellipsis;` at `12.5px` so all 3 tabs fit without clipping on `390px` screens. Keep sub-tab labels concise (`<= ~13` characters) when adding or renaming tabs.
5. **Currency Conversion Scope**: Only stops with a numeric `costYen` property in `data.js` display an automatic `(~₹...)` conversion next to `stop.cost`. Text-only `cost` strings without `costYen` are displayed verbatim.
6. **Persistent `id` Keys**: Stop `id`s (`d1-1`..`d10-11`) and shopping `id`s (`s1`..`s9`) in `data.js` are persisted in `localStorage` (`doneStops`, `goshuinStamps`, `boughtShopping`). Renaming existing `id`s will orphan saved user progress.

---

## 8. AI Agent Guidelines

- **Inspect Before Editing**:
  - Read `data.js` schema before adding itinerary stops, restaurants, or shopping items.
  - Check `:root` and `:root[data-theme="dark"]` in `styles.css` before introducing new UI colors or badges.
  - Check `defaultState`, `render()`, and the global `[data-action]` switch in `app.js` before adding interactive controls.
- **Avoid Unnecessary Tooling**: Do not introduce Vite, React, Tailwind, or `npm` dependencies unless explicitly requested; the zero-build static architecture is intentional for offline/mobile portability.
- **Maintain Static-Only Scope**: Do not re-add personal booking trackers, confirmation numbers, or unverified dynamic spreadsheet tabs unless the user explicitly asks for them.
- **Verify After Changes**: Always run `node --check data.js && node --check app.js` and test both light and dark modes on mobile (`390×844`) and desktop (`1280×800`) viewports after UI changes.
