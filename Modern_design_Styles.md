# Modern Design Styles — 3-Page Gym Hero Website Specifications (`/swarm` Ready)

> **Purpose:** Complete, parallel-execution-ready specification for building **5 distinct 3-page gym websites** — one per modern design style — in pure HTML, CSS, and Vanilla JS (zero build steps, zero external framework dependencies, offline-safe system fonts or crisp fallbacks). Designed so multiple `/swarm` agents can each own one style directory with zero file conflicts.

---

## 0. Global `/swarm` Execution Contract

### Parallel Worker Allocation (Zero File Conflicts)

Each agent owns exactly **one isolated subdirectory** containing **3 linked HTML pages** plus shared local `style.css` and `script.js`:

| Worker Slot | Style | Output Folder | Pages (`3` per style) |
| --- | --- | --- | --- |
| `worker-editorial` | 1. Editorial ("Living Magazine") | `styles/01-editorial/` | `index.html`, `programs.html`, `visit.html` |
| `worker-brutalist` | 2. Brutalist / Neo-Brutalist ("Tactile & Honest") | `styles/02-brutalist/` | `index.html`, `programs.html`, `visit.html` |
| `worker-kinetic` | 3. Kinetic Typography | `styles/03-kinetic-type/` | `index.html`, `programs.html`, `visit.html` |
| `worker-minimal` | 4. Modern Minimalism ("Invisible Architecture") | `styles/04-modern-minimalism/` | `index.html`, `programs.html`, `visit.html` |
| `worker-fusion` | 5. Trend Mixing (Editorial + Brutalist + Kinetic in Minimal) | `styles/05-trend-mixing/` | `index.html`, `programs.html`, `visit.html` |

### Shared Constraints for Every Worker

- **Do NOT modify:** root `index.html`, `gym-hero-minimalist/`, `gym-hero-kinetic-forms/`, `gym-nav-*`, `01-`–`06-*`, `shared/`, or `design-specs/`.
- **Tech Stack:** Pure HTML5, CSS3 (3-layer tokens: `--prim-*` → semantic `--color-*` / `--space-*` → component tokens), and Vanilla ES6 JS. Zero frameworks, zero build tools, zero broken external asset URLs.
- **Navigation Integrity:** All 3 pages in each style share a persistent `<header>` and `<footer>` linking to `index.html`, `programs.html`, and `visit.html` with `aria-current="page"` on the active route and an accessible mobile menu drawer (`Escape` closes and restores focus).
- **Quality Floor (Required on All 15 Pages):**
  - Zero console errors, zero uncaught page errors, zero horizontal overflow (`scrollWidth <= innerWidth`) at `1440×900`, `1024×768`, `768×1024`, and `375×812`.
  - WCAG AA contrast (`≥4.5:1` body text, `≥3:1` large display text), visible `:focus-visible` outlines, `44×44px` minimum touch targets, skip-to-content link.
  - `@media (hover: hover) and (pointer: fine)` guards on hover transforms; `@media (prefers-reduced-motion: reduce)` respected on all animations.
  - Touch-friendly CSS (`touch-action: manipulation`, `:active` press feedback under `160ms`).

---

## 1. Editorial ("Living Magazine")

**Folder:** `styles/01-editorial/`
**Brand Concept:** **Mercer Athletic Club** — an architectural strength & recovery journal/club.
**Core Vibe:** Asymmetrical/broken print grids, high-contrast serif display paired with calm neutral sans, crisp editorial whitespace, `1px` hairline rules, and subtle SVG noise paper grain.

### 1.1 Color System (60-30-10)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Canvas** | `--prim-paper` | `#F6F4EF` | Warm newsprint/linen page canvas |
| **30% Secondary** | `--prim-ink` / `--prim-rule` | `#161614` / `#C9C4B8` | Primary typography, `1px` hairline rules, dark footer band |
| **10% Accent** | `--prim-oxblood` | `#7A231D` | Active nav underline, issue badge dot, primary CTA fill |

### 1.2 Typography & Surface Details

- **Display / Headlines:** `Georgia, "Iowan Old Style", "Times New Roman", serif` (tight `-0.025em` tracking, crisp contrast, italic accents used sparingly for issue metadata).
- **UI / Body:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (`16px` base, `1.6` line height, max `65ch`).
- **Paper Grain Overlay:** Lightweight inline SVG `feTurbulence` data-URI noise at `opacity: 0.035` (`pointer-events: none`) across the page canvas. Zero soft SaaS shadows; depth via `1px` horizontal/vertical rules and negative space.

### 1.3 Three-Page Specification

- **Page 1 — `index.html` (Hero / Issue Cover):**
  - *Header:* Minimal masthead (`Mercer` centered serif wordmark, left `Issue 04` metadata, right 3-route nav: `Home`, `Programs`, `Visit`).
  - *Hero Layout (Asymmetrical 12-col broken grid):*
    - Columns `1–7`: Oversized serif display headline (`Training treated as architecture.`), short 2-line editorial deck, primary oxblood rectangular CTA (`Book a visit`) + underlined secondary link (`Read programs`).
    - Columns `8–12`: Vertically offset editorial pull-quote box framed in `1px` hairline rules with a minimalist inline SVG cross-section diagram of lifting platforms and natural light wells.
  - *Below the Fold:* 3-column magazine index strip separated strictly by vertical `1px` rules (`Barbell`, `Conditioning`, `Thermal Recovery`), each linking directly to its anchor on `programs.html`.
- **Page 2 — `programs.html` (Programs / Training Anthology):**
  - *Hero Header:* Compact broken-grid chapter opener (`The training anthology.`) with hairline category filter tabs (`All`, `Strength`, `Engine`, `Recovery`).
  - *Main Content:* Magazine-style alternating 2-column editorial spreads (large serif numeral index + crisp discipline writeup + concise session table with duration, capacity, intensity).
  - *Footer CTA Band:* Horizontal `1px`-ruled invitation linking to `visit.html`.
- **Page 3 — `visit.html` (Visit / Membership & Hours):**
  - *Hero Header:* Editorial location title (`Visit Mercer.`).
  - *Split Layout:* Left column — clean hairline `<dl>` hours table, day-pass rate, and club address; Right column — accessible static inquiry/trial booking form (Name, Email, Preferred Discipline, Time Slot) with client-side inline validation and instant confirmation banner (`aria-live="polite"`).

### 1.4 Motion & Interaction

- Restraint-first: smooth hairline rule reveal (`scaleX`) on section entry, subtle `150ms ease` underline shifts on links, `scale(0.98)` on button press. No floating blobs or loud bounce.

---

## 2. Brutalist / Neo-Brutalist ("Tactile & Honest")

**Folder:** `styles/02-brutalist/`
**Brand Concept:** **BLOCK 24** — raw 24/7 powerlifting warehouse and strength cooperative.
**Core Vibe:** Exposed grid structure, thick `2px–3px` raw solid borders, heavy system/monospace typography, stark black/white surfaces punched with one sharp accent color, **zero soft SaaS shadows** (only hard offset `0` blur box shadows like `4px 4px 0 #000` where tactile depth is needed).

### 2.1 Color System (60-30-10)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Canvas** | `--prim-chalk` | `#FFFFFF` | Stark raw white primary grid canvas |
| **30% Secondary** | `--prim-black` / `--prim-concrete` | `#0A0A0A` / `#EFEFEF` | Heavy borders, inverted header/blocks, secondary cell fills |
| **10% Accent** | `--prim-acid` | `#D7FF00` | Primary CTA button, active nav block, status pill (paired with `#0A0A0A` ink for high contrast) |

### 2.2 Typography & Surface Details

- **Display / Headlines:** `Impact, "Arial Black", "Helvetica Neue", system-ui, sans-serif` (massive uppercase display, `0.92` line height, tight `-0.02em` tracking).
- **UI / Body / Data:** `ui-monospace, "Cascadia Mono", "Consolas", "Courier New", monospace` (`15px–16px` base, `tabular-nums`).
- **Borders & Geometry:** `border-radius: 0px` everywhere. Every section sits inside visible exposed `2px solid #0A0A0A` grid cells with zero gap (collapsed hairline borders). Buttons shift `translate(2px, 2px)` with hard shadow dropping from `4px 4px 0` to `2px 2px 0` on `:active`.

### 2.3 Three-Page Specification

- **Page 1 — `index.html` (Hero / Raw Grid Poster):**
  - *Header:* Exposed bordered bar split into rigid cells: `[BLOCK 24]` | `[HOME]` | `[PROGRAMS]` | `[VISIT]` | `[JOIN NOW]` (acid yellow cell).
  - *Hero Layout (Full-bleed 2-cell brutalist grid):*
    - Top Ticker Strip: Inverted `#0A0A0A` bar with white monospace status (`OPEN 24/7 — 18 RACKS — NO CONTRACT — DROP IN $20`).
    - Left Cell (70%): Giant uppercase stacked headline (`LIFT HEAVY. ZERO NOISE.`), crisp 2-line mono manifesto, hard-edged acid CTA (`BOOK DAY PASS`) + raw black-outline link (`VIEW PROGRAMS`).
    - Right Cell (30%): Live interactive **Plate Weight Calculator** mini-widget (select target `kg` → renders exact calibrated plate stack visually as crisp flat colored/bordered bars!).
  - *Bottom Strip:* 3 equal bordered stat cells (`18 / COMPETITION RACKS`, `24H / KEYCARD ACCESS`, `$65 / FLAT MONTHLY`).
- **Page 2 — `programs.html` (Programs / Raw Timetable):**
  - *Header:* Huge uppercase title cell (`PROGRAMS / TIMETABLE`).
  - *Interactive Filter Row:* Hard-bordered toggle buttons (`ALL`, `SQUAT`, `BENCH`, `DEADLIFT`, `SLED`).
  - *Grid Table:* Exposed spreadsheet-style HTML table (`TIME`, `BLOCK`, `COACH`, `RACKS`, `ACTION`) where clicking `RESERVE` toggles cell state to acid yellow `SELECTED` and updates a live bottom summary bar.
- **Page 3 — `visit.html` (Visit / Warehouse Access):**
  - *Split Grid:* Left — raw warehouse address, access code instructions, strict flat pricing tiers (`DAY PASS $20`, `MONTHLY $65`, `COACH ADD-ON +$120`); Right — high-contrast raw form with `2px` square inputs, thick focus state (`outline: 3px solid #D7FF00` on dark or `#0A0A0A` box shadow), and instant receipt-style mono confirmation output.

### 2.4 Motion & Interaction

- Crisp, instant, mechanical feel (`80ms–120ms` linear/ease-out transitions). No floaty blurs or springy bounces; buttons feel like heavy stamped toggle switches.

---

## 3. Kinetic Typography

**Folder:** `styles/03-kinetic-type/`
**Brand Concept:** **TEMPO** — high-velocity interval, sprint, and movement studio.
**Core Vibe:** Massive viewport-scaled typography where **words are the hero** and respond directly to cursor movement, hover weight/slant shifts, scroll progress, and tempo speed.

### 3.1 Color System (60-30-10)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Canvas** | `--prim-void` | `#0B0C0E` | Deep matte studio canvas letting giant type breathe |
| **30% Secondary** | `--prim-surface` / `--prim-bone` | `#16181D` / `#F2F1EC` | Subtle surface layers, primary monumental typography |
| **10% Accent** | `--prim-signal` | `#FF4D1C` | Active word highlight, cursor-reactive stroke accent, primary CTA |

### 3.2 Typography & Surface Details

- **Display / Hero Type:** `system-ui, "Segoe UI", "Helvetica Neue", Arial, sans-serif` scaled with `clamp(3.6rem, 13.5vw, 11.5rem)`, `font-weight: 800–900`, tight `0.88` line height. Alternate solid filled lines with crisp `-webkit-text-stroke: 2px var(--prim-bone)` hollow outline lines!
- **UI / Body:** Same clean sans-serif at `15px–16px` for calm contrast against giant headlines.
- **Zero Stock Photo Reliance:** Typography + CSS kinetic lines + subtle geometric tick marks carry the entire page.

### 3.3 Three-Page Specification

- **Page 1 — `index.html` (Hero / Living Type Stage):**
  - *Header:* Ultra-slim transparent bar (`TEMPO`, 3 links `Home`, `Programs`, `Visit`, compact pill CTA `Book class`).
  - *Hero Layout (Full-viewport kinetic word stage):*
    - Three monumental full-width stacked lines (`MOVE` / `FASTER` / `FURTHER`) that shift slightly horizontally in opposite directions on **pointer movement** (`transform: translate3d(...)`, smoothed via `requestAnimationFrame`) and react to **vertical scroll speed/offset**!
    - Interactive **BPM / Tempo Slider** tucked cleanly at bottom-left (`60–180 BPM`) adjusting the subtle CSS marquee/pulse rhythm of a thin bottom progress ticker.
    - Clean right-aligned summary sentence + single `#FF4D1C` CTA (`Start session`).
  - *Second Band:* Hover-expanding kinetic list of 3 core formats (`SPRINT`, `POWER`, `FLOW`) where hovering shifts letter-spacing and reveals a concise 1-line description.
- **Page 2 — `programs.html` (Programs / Kinetic Index):**
  - *Hero:* Giant outline-to-fill scroll headline (`BUILT FOR OUTPUT`).
  - *Interactive Accordion Index:* Massive typographic rows (`01 SPRINT LAB`, `02 POWER CYCLE`, `03 ENGINE 45`, `04 RESET FLOW`) that smoothly expand via CSS grid-template-rows to reveal intensity, duration, and target BPM zone, plus direct links to `visit.html`.
- **Page 3 — `visit.html` (Visit / Check-In):**
  - *Hero:* Bold kinetic title (`SHOW UP`).
  - *Clean Split Layout:* Oversized typographic studio hours (`06—22`), location coordinates, pass rates, and a streamlined booking form with floating focus states and instant confirmation message.

### 3.4 Motion & Interaction

- `requestAnimationFrame`-throttled cursor parallax & scroll skew/shift (`clamp`ed softly so text never leaves viewport or causes overflow).
- Full `@media (prefers-reduced-motion: reduce)` fallback: disables parallax, skew, and marquee, keeping crisp static high-contrast typography and instant hover color swaps.

---

## 4. Modern Minimalism ("Invisible Architecture")

**Folder:** `styles/04-modern-minimalism/`
**Brand Concept:** **Calmform** — serene athletic conditioning, Pilates, and longevity studio.
**Core Vibe:** Purposeful generous whitespace warmed with organic stone/linen tones, whisper-thin translucent glass surface layering, zero-bloat CSS, and frictionless 2-tap conversion paths.

### 4.1 Color System (60-30-10)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Canvas** | `--prim-linen` | `#F8F7F4` | Warm light organic canvas with generous breathing room |
| **30% Secondary** | `--prim-mist` / `--prim-charcoal` | `#ECE9E2` / `#1E2120` | Soft frosted cards, subtle `1px` dividers, primary slate ink |
| **10% Accent** | `--prim-forest` | `#244F40` | Calm organic deep-pine primary CTAs, active indicators, focus rings |

### 4.2 Typography & Surface Details

- **Display / Body (Single cohesive family):** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (Display: `600` weight, `-0.03em` tracking, `clamp(2.4rem, 5vw, 4.1rem)`; Body: `400` weight, `1.6` line height, max `60ch`).
- **Liquid Glass Layering:** Sticky header and floating booking summary use `background: rgba(248, 247, 244, 0.78); backdrop-filter: blur(14px); border: 1px solid rgba(30, 33, 32, 0.08);`. No heavy drop shadows or busy borders.

### 4.3 Three-Page Specification

- **Page 1 — `index.html` (Hero / Quiet Architecture):**
  - *Header:* Floating translucent glass bar (`Calmform` small geometric dot-ring SVG mark, 3 centered links `Home`, `Programs`, `Visit`, right pill CTA `Book trial`).
  - *Hero Layout (Centered calm whitespace + single subtle architectural card):*
    - Clean headline (`Quiet space for lasting strength.`), calm 1-line subtitle (`Small-group conditioning, reformer control, and guided recovery.`), primary `#244F40` pill CTA (`Book a trial`) + subtle text link (`View programs`).
    - Below: Wide serene frosted-stone surface preview featuring 3 calm minimalist metrics (`12 max / per class`, `50 min / sessions`, `06:00 / first class`) and a hairline inline SVG breathing/cadence arc.
  - *Frictionless Conversion Strip:* 2-tap quick selector (pick *Morning* / *Midday* / *Evening* → click `Continue to booking` linking straight to `visit.html?slot=...`).
- **Page 2 — `programs.html` (Programs / Practice Guide):**
  - *Header:* Spacious left-aligned heading (`Three calm disciplines.`).
  - *Layout:* Clean 3-card equal-height grid with whisper-light borders (`Strength Foundations`, `Reformer & Control`, `Breath & Mobility`), plus a quiet horizontal comparison table directly below and subtle filter chips (`All`, `Low Impact`, `Strength`, `Recovery`).
- **Page 3 — `visit.html` (Visit / Effortless Booking):**
  - *Layout:* Minimal 2-column surface — Left: calm studio address, daily hours, transparent pricing (`Single Class $30`, `Monthly $165`, `First Trial $18`); Right: ultra-clean booking form pre-selecting `?slot=` from URL query parameter if present, with gentle inline validation and confirmation state.

### 4.4 Motion & Interaction

- Ultra-gentle `180ms–240ms cubic-bezier(0.23, 1, 0.32, 1)` transitions on opacity/color/border; subtle `scale(0.985)` press response. Zero visual clutter or attention-seeking animations.

---

## 5. Trend Mixing (Editorial + Brutalist + Kinetic in Minimal)

**Folder:** `styles/05-trend-mixing/`
**Brand Concept:** **Form & Force** — modern athletic studio blending print authority, structural honesty, and kinetic energy.
**Core Vibe:** Proof of human authorship — intentionally fuses **Editorial serif typography**, **Brutalist `1px` exposed grid hairlines & zero-radius geometry**, and **Kinetic micro-motion** inside a **disciplined Minimalist 60-30-10 shell**.

### 5.1 Color System (60-30-10)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Canvas** | `--prim-bone` | `#F5F3EE` | Disciplined minimalist warm paper canvas |
| **30% Secondary** | `--prim-obsidian` / `--prim-stone` | `#111214` / `#E5E2D9` | Exposed `1px` structural grid lines, contrast strips, body ink |
| **10% Accent** | `--prim-vermilion` | `#D43B1C` | Kinetic hover sweep, active cell marker, single focal CTA |

### 5.2 Typography & Surface Details

- **Editorial Serif Display:** `Georgia, "Times New Roman", serif` for poetic contrast headlines & drop numerals.
- **Brutalist Monospace Labels:** `ui-monospace, "Cascadia Mono", "Consolas", monospace` for structural indices, hours, and grid headers.
- **Neutral Sans Body:** `system-ui, -apple-system, "Segoe UI", sans-serif` for effortless reading.
- **Fusion Rules:** Zero border-radius (`0px`) + exposed `1px` solid obsidian grid cells (Brutalist) + generous whitespace (Minimalist) + serif/sans contrast (Editorial) + smooth `clip-path`/cursor-reactive hover sweeps (Kinetic).

### 5.3 Three-Page Specification

- **Page 1 — `index.html` (Hero / Mixed-Discipline Poster):**
  - *Header:* Exposed `1px` horizontal grid rail with mono route labels (`HOME`, `PROGRAMS`, `VISIT`) and vermilion square CTA (`BOOK TRIAL`).
  - *Hero Layout (Asymmetrical 65/35 exposed hairline grid):*
    - Left Cell: Massive mixed-type hero pairing an oversized **Editorial serif** headline (`Form follows`) with a **Kinetic cursor-shifted hollow-to-solid** word (`force.`), crisp sans subtitle, and sharp vermilion CTA (`Start training`).
    - Right Cell: Interactive stacked **Kinetic Index Strip** (`01 STRENGTH`, `02 ENGINE`, `03 MOBILITY`) — hovering or tapping sweeps a vermilion `clip-path` background reveal and swaps a crisp concise preview note below.
  - *Bottom Hairline Grid:* 4 compact exposed cells (`14 PLATFORMS`, `25M TURF`, `6AM—10PM`, `$28 TRIAL`).
- **Page 2 — `programs.html` (Programs / Mixed Grid Catalog):**
  - *Hero:* Bold serif heading inside a raw `1px` bordered masthead strip with mono filter buttons (`ALL`, `STRENGTH`, `ENGINE`, `MOBILITY`).
  - *Content:* Alternating Editorial prose cells + Brutalist monospace spec cells (`DURATION`, `MAX GROUP`, `EQUIPMENT`, `LEVEL`) with kinetic hover slide indicator (`clip-path` left-to-right fill).
- **Page 3 — `visit.html` (Visit / Reserve & Access):**
  - *Split Exposed Grid:* Left cell — editorial welcome quote + mono hours/rates matrix + clean SVG minimal floor mark; Right cell — sharp-edged zero-radius booking form with vermilion focus outlines and instant mono receipt confirmation.

### 5.4 Motion & Interaction

- Kinetic `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` hover/active sweeps (`200ms cubic-bezier(0.23, 1, 0.32, 1)`) on key navigation cells.
- Subtle cursor X-offset parallax on the single kinetic hero word (`force.`), fully disabled under `prefers-reduced-motion: reduce`.

---

## 6. Acceptance Checklist (For Every `/swarm` Worker)

Each worker validates its own directory before reporting done:

- [ ] All 3 linked HTML files exist (`index.html`, `programs.html`, `visit.html`) plus local `style.css` and `script.js`.
- [ ] Relative navigation links work seamlessly across all 3 pages with `aria-current="page"` set on the active route.
- [ ] Exact 60-30-10 color tokens defined in `:root` with zero raw hex leaks outside `:root`.
- [ ] Zero console errors, zero uncaught page errors, zero broken asset requests, zero horizontal overflow at `1440×900`, `1024×768`, `768×1024`, and `375×812`.
- [ ] `node --check <folder>/script.js` passes cleanly.
- [ ] Mobile drawer opens/closes cleanly (`Escape` restores focus to toggle button).
- [ ] No files outside the worker's assigned `styles/0X-*/` directory were modified.
