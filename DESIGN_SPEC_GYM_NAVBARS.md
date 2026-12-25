# Pixel-Exact Design Specification — `Navigation bar GymThemed.png`

> **Purpose:** Complete, measured, line-by-line specification of [Navigation bar GymThemed.png](file:///c:/Users/Anirban/Web-Assets/NAVIGATION%20BARS/NAVIGATION%20_%20BAR-GYM%20_%20THEMED/Navigation%20bar%20GymThemed.png) engineered so any image-generation model, designer, or frontend engineer can recreate the image pixel by pixel.

---

## 1. Global Canvas & Grid Geometry (Measured)

| Property | Exact Measured Value |
| --- | --- |
| **Dimensions** | `1320 × 2348 px` (`32-bit RGBA`, aspect ratio `0.5622` / ~`9:16` portrait) |
| **Outer Canvas Background** | Matte dark blue-charcoal slate: `#12161A` (top-left) / `#131518` (mid-gap) / `#13161B` (bottom-right) |
| **Layout** | Strict `2 columns × 6 rows` grid (`12` rounded rectangular specimen cards) |
| **Left Column Cards** (`01, 03, 05, 07, 09, 11`) | `x = 30..636` (`width = 607 px`, left outer margin `30 px`) |
| **Center Horizontal Gutter** | `x = 637..676` (`40 px` gap) |
| **Right Column Cards** (`02, 04, 06, 08, 10, 12`) | `x = 677..1282` (`width = 606 px`, right outer margin `37 px`) |
| **Row 1 (`01, 02`)** | `y = 15..347` (`height = 333 px`, top margin `15 px`) |
| **Row Gap 1→2** | `56 px` (`y = 348..403`) |
| **Row 2 (`03, 04`)** | `y = 404..741` (`height = 338 px`) |
| **Row Gap 2→3** | `56 px` (`y = 742..797`) |
| **Row 3 (`05, 06`)** | `y = 798..1134` (`height = 337 px`) |
| **Row Gap 3→4** | `58 px` (`y = 1135..1192`) |
| **Row 4 (`07, 08`)** | `y = 1193..1530` (`height = 338 px`) |
| **Row Gap 4→5** | `56 px` (`y = 1531..1586`) |
| **Row 5 (`09, 10`)** | `y = 1587..1925` (`height = 339 px`) |
| **Row Gap 5→6** | `56 px` (`y = 1926..1981`) |
| **Row 6 (`11, 12`)** | `y = 1982..2313` (`height = 332 px`, bottom shadow reaches `y = 2347`) |

---

## 2. Shared Card Chrome, Typography & Navigation Content

- **Card Frame:** Rounded rectangle (`border-radius ≈ 24 px`).
  - Interior fill: `#15191C` / `#161B1D` (flat matte near-black charcoal).
  - Outer border stroke: `~2–3 px` subtle beveled hairline — outer edge `#262B30`, brightest top/side specular highlight `#3F444A`.
  - Soft bottom drop shadow beneath each card: `#0E0E13`.
- **Card Title Header:**
  - Position: Top-left inside each card, inset `~28 px` from left border and `~36 px` from top border.
  - Typeface: Bold clean geometric sans-serif (all caps, tight neutral tracking, ~`26–28 px` tall).
  - Index color: Warm amber-gold `#E3B886`.
  - Title color: Pure white `#FFFFFF`.
  - **CRITICAL SEPARATOR DETAIL:** Cards `01`–`10` use a period followed by a space (`01.` through `10.`). Cards `11` and `12` switch to a **vertical amber pipe** surrounded by spaces (`11 |` and `12 |`).
- **Lighting Direction:** Studio soft overhead-front lighting (slight top-left specular key light, grounded dark contact shadow directly underneath every physical object).
- **Navigation Labels (Left → Right, All 12 Cards):**
  `HOME` · `PROGRAMS` · `TRAINERS` · `PLANS` · `GALLERY` · `CONTACT`
- **Active State Convention:** `HOME` is **always** the active item across all 12 cards, rendered in warm amber/gold (`#E3B13D`–`#FCD46C`) or bright glow.
- **Standard 6-Icon Family (where icons are used):**
  1. `HOME`: Solid pitched-roof house silhouette with dark centered door cutout.
  2. `PROGRAMS`: Calendar sheet with top spiral rings & dot grid (`03, 04, 07, 08, 09`) **OR** horizontal barbell/dumbbell (`05, 06`).
  3. `TRAINERS`: Two overlapping person busts (larger front-left, smaller tucked behind-right).
  4. `PLANS`: Clipboard with top clip and horizontal bullet/check lines.
  5. `GALLERY`: Two overlapping stacked landscape frames with mountain peaks and sky/sun cutout.
  6. `CONTACT`: Closed envelope with crisp triangular V-flap.

---

## 3. Card-by-Card Pixel Specification

### `01. DIGITAL GYM TIMER / HIIT CLOCK` (Row 1, Left — `x:30..636, y:15..347`)

- **Title text:** `01.` (`#E3B886`) + `DIGITAL GYM TIMER / HIIT CLOCK` (`#FFFFFF`).
- **Object:** Photorealistic wall-mounted matte-black aluminum HIIT gym interval clock centered horizontally and vertically in the lower two-thirds of the card.
  - **Mounting brackets:** Two trapezoidal matte-black top mounting tabs (positioned ~20% from left edge and ~20% from right edge of the clock body), each with one centered recessed silver-grey socket screw.
  - **Bezel & hardware:** Beveled matte-black frame with thicker reinforced L-shaped corner protector brackets (each secured by small dark-silver hex screws on top/bottom/side corners). Tiny cylindrical BNC/power jack knob protruding horizontally from the lower-right side wall.
  - **Display glass:** Recessed glossy jet-black acrylic lens with a subtle diagonal specular glare plane sweeping from upper-center-left down-left across the middle digits.
- **LED Digits:** Three groups of 4 seven-segment LED digits (`MM:SS  MM:SS  MM:SS`) separated by gaps:
  - Ghosted unlit background segments visible dimly in dark red-brown (`#2A0B08`–`#380E0A`).
  - Lit LED segments glow bright red-orange (`#EE5C48` core, `#A01C11` soft red bloom):
    - Group 1 (left): dim left pair (`88`/`00`), lit colon `:`, partially bright right pair (`80`/`00`).
    - Group 2 (center): dim `8` on far left, bright `0:00` across the remaining three digits.
    - Group 3 (right): dim `88` on left, bright `:00` on right.
- **Navigation Row (inside the lower glass bezel directly beneath the digits):**
  - Left pair under Group 1: `[solid amber house icon]` **`HOME`** (`#F8D074` with warm glow) and **`PROGRAMS`** (red `#8D3731`–`#C44B3B`).
  - Center pair under Group 2: **`TRAINERS`** and **`PLANS`** (red).
  - Right pair under Group 3: **`GALLERY`** and **`CONTACT`** (red).
  - **Icons:** Only `HOME` displays an icon; items 2–6 are text-only.

---

### `02. CHALK BLOCK` (Row 1, Right — `x:677..1282, y:15..347`)

- **Title text:** `02.` (`#E3B886`) + `CHALK BLOCK` (`#FFFFFF`).
- **Object:** Horizontal row of **6 contiguous rectangular pressed magnesium-carbonate gym chalk blocks** pressed tightly side by side, spanning nearly the full card width.
  - **Material & edges:** Rough, dry, matte powdery off-white (`#FEFEFE` highlight to `#D8D9D5` shaded bevel), rounded outer bar corners, chipped edges, fine hairline fracture cracks, micro-pitted chalk grain, and deep sculpted V-groove dividing seams (`#5B5C59`) between blocks.
  - **Chalk dust burst:** Photorealistic powdery white dust splatter and smoke-like wisps exploding outward behind the left end (`HOME`, radiating up-left and down-left) plus smaller specks/wisps above the right end (`GALLERY`/`CONTACT`) and underneath the bottom edge.
- **Navigation Items (NO icons anywhere — pure typography):**
  - Block 1 (`HOME`): Inset recessed **metallic gold/brass beveled double-border plaque** (`#EDCA74` highlight, deep ochre shadow inner bevel) framing dark charcoal condensed uppercase **`HOME`** (`#393835`).
  - Blocks 2–6: Tall narrow condensed uppercase charcoal-grey text (`#393835`) stamped directly onto the chalk face: `PROGRAMS`, `TRAINERS`, `PLANS`, `GALLERY`, `CONTACT`.

---

### `03. DIGITAL TREADMILL CONSOLE` (Row 2, Left — `x:30..636, y:404..741`)

- **Title text:** `03.` (`#E3B886`) + `DIGITAL TREADMILL CONSOLE` (`#FFFFFF`).
- **Object:** Curved-top trapezoidal matte dark-charcoal molded plastic treadmill control console (`#12161B` deep inner face to `#3B3F44` brushed rubberized bevel rim), floating with soft dark cast shadow below.
- **Left physical button strip (3 stacked matte rounded keys curving with the left edge):**
  - Top: up chevron `^`
  - Middle: three horizontal bars `≡`
  - Bottom: down chevron `v`
- **Right physical button:** Tall vertical curved matte-gloss **green `START` key** (`#35A04B` midtone gradient to darker green bottom/edges) containing a solid white right-pointing play triangle `▶` above bold white uppercase **`START`**.
- **Upper Screen Strip (dark recessed glossy LCD/LED bar):**
  - Left-to-right white status icons: house icon, incline-slope / wave graphic, running stick-figure athlete.
  - Center: dim unlit 7-segment **`88:88`** clock (`#2B2D2D`) with one bright pale-grey vertical lower segment lit immediately left of the colon.
  - Right of clock: stacked white `+` / `-`, dim 3×3 square dot-matrix grid, white stopwatch icon.
- **Lower Button Row (6 tactile rounded-square dark membrane buttons, icon above label):**
  1. `HOME`: glowing amber-gold house icon + amber label (`#FCD46C`). *(Pixel-faithful artifact note: source renders `HOME` slightly as **`NOME`** — use `HOME` for clean production, `NOME` for literal 1:1 reproduction.)*
  2. `PROGRAMS`: white calendar icon + label. *(Pixel-faithful artifact note: source reads **`PROOAMS`/`PRODRAMS`**.)*
  3. `TRAINERS`: two-person silhouette icon + `TRAINERS`
  4. `PLANS`: clipboard icon + `PLANS`
  5. `GALLERY`: double photo frame icon + `GALLERY`
  6. `CONTACT`: envelope icon + `CONTACT`

---

### `04. LIFTING BELT & LEVER BUCKLE` (Row 2, Right — `x:677..1282, y:404..741`)

- **Title text:** `04.` (`#E3B886`) + `LIFTING BELT & LEVER BUCKLE` (`#FFFFFF`).
- **Object:** Horizontal 3/4 cylindrical ring perspective of a **thick black full-grain leather powerlifting belt** (`#09080C` deep matte-sheen leather with natural creases along front face, dark concave interior band visible across top).
  - Double-row pale tan/grey topstitching along both top and bottom outer perimeters.
  - Circular belt sizing holes visible curving away on the far-left tail behind the buckle.
- **Lever Buckle (front-left third):** Heavy **brushed satin-steel latch lever buckle** (`#FDFDF9` bright metallic highlight to `#686B6E` steel face) with vertical steel fork loop protruding slightly past the top and bottom leather edges and horizontal interlocking latch bar closing toward the right.
- **Navigation Items:**
  1. `HOME` (active): Laser-engraved/debossed dark charcoal **house icon + `HOME`** directly onto the left flat face of the brushed-steel lever plate.
  2. `PROGRAMS`, `TRAINERS`, `PLANS`, `GALLERY`, `CONTACT`: **Metallic gold/brass foil heat-stamped (`#C59358`)** icons above uppercase labels curved subtly around the right front face of the leather belt. *(Pixel-faithful artifact note: far-right `CONTACT` compresses slightly as **`CONTAET`** on the belt curve.)*

---

### `05. WEIGHT STACK PIN SELECTOR` (Row 3, Left — `x:30..636, y:798..1134`)

- **Title text:** `05.` (`#E3B886`) + `WEIGHT STACK PIN SELECTOR` (`#FFFFFF`).
- **Object:** Horizontal side-mounted **stack of 6 matte cast-iron rectangular gym weight plates** (`#3A3D40` speckled cast iron with subtle vertical bevel seams), suspended between two heavy black flanged steel end-brackets with silver corner bolts.
  - Two bright **horizontal cylindrical chrome guide rods** (`#808283` to polished silver highlight) running left-to-right across upper and lower axes.
  - Thin horizontal braided **steel tension cable** running into a small pulley hub inside the right end-bracket.
  - Subtle **horizontal dashed amber-gold centerline** linking the circular pin holes across all 6 weight blocks.
- **Navigation Items (top half of each iron block):**
  1. `HOME`: glowing warm yellow-white solid house icon + **`HOME`** (`#FAF1A1`).
  2. `PROGRAMS`: **horizontal barbell/dumbbell icon** + label. *(Literal artifact: `PRODRAMS`.)*
  3. `TRAINERS`: two-person icon + `TRAINERS`
  4. `PLANS`: clipboard icon + `PLANS`
  5. `GALLERY`: double photo frame icon + `GALLERY`
  6. `CONTACT`: envelope icon + `CONTACT`
- **Selector Pin & Holes (lower center of each block):**
  - Blocks 2–6 display dark circular recessed pin holes with faint warm metallic center reflections.
  - Block 1 (`HOME`) contains an inserted **bright yellow round-headed selector pin (`#F4C028`)**, tethered by a thin drooping braided-steel wire lanyard looping down to the left bracket ring.
- **Technical Callout Overlay (crisp thin white leader lines + small uppercase labels):**
  - Top callout pointing to Block 2 pin hole: `SELECTOR PIN HOLES` / `(CENTEPED FLONG PULLEY ANS)` *(clean intent: `(CENTERED ALONG PULLEY AXIS)`)*
  - Bottom-left callout pointing to yellow pin: `SELECTOR PIN` / `(INSEPITED IHTO NOMG)` *(clean intent: `(INSERTED INTO HOME)`)*
  - Bottom-right callout pointing to right pulley assembly: `CENTRAL PULLEY ASSEMBLY` / `(CENTERED NNS)` *(clean intent: `(CENTERED AXIS)`)*

---

### `06. OLYMPIC BARBELL` (Row 3, Right — `x:677..1282, y:798..1134`)

- **Title text:** `06.` (`#E3B886`) + `OLYMPIC BARBELL` (`#FFFFFF`).
- **Object:** Full-width symmetrical front-elevated 3D render of a **loaded chrome Olympic barbell** (`#FEFEFE` bright top cylindrical reflection, dark gunmetal underside reflection, diamond knurling visible in shaft gaps between sleeves).
  - Left & right ends: **2 stacked matte-black iron/rubber weight plates** (`#141517` body, `#888784` rim sheen) secured by polished steel sleeves and **classic chrome spring-wire pinch collars** with looped handles angled downward beneath the outer sleeves.
- **Navigation Sleeves (6 thick cylindrical collar rings slid onto the barbell shaft, centered icon on each ring + uppercase text floated directly below the bar):**
  1. `HOME`: **glowing warm gold sleeve ring (`#FBC951`)** with golden house icon, upward amber bloom halo, and gold `HOME` text below.
  2. `PROGRAMS`: brushed chrome ring + **horizontal barbell icon** + label *(literal artifact: `PROORAMS`)* below.
  3. `TRAINERS`: chrome ring + two-person icon + `TRAINERS`
  4. `PLANS`: chrome ring + clipboard icon + `PLANS`
  5. `GALLERY`: chrome ring + double photo frames icon + `GALLERY`
  6. `CONTACT`: chrome ring + envelope icon + `CONTACT`

---

### `07. BUMPER PLATE EDGE` (Row 4, Left — `x:30..636, y:1193..1530`)

- **Title text:** `07.` (`#E3B886`) + `BUMPER PLATE EDGE` (`#FFFFFF`).
- **Object:** Low-angle perspective render of a **single thick black rubber Olympic bumper plate lying flat horizontally** (`#3D4043` matte-grain rubber top lip sheen, `#161719` dark sidewall, grounded soft black shadow beneath).
  - Top face shows centered brushed-steel hub insert ring and heavily foreshortened raised black-on-black embossed rubber text (resembling `20` and `CALERS` style gym molding).
- **Navigation Row (wrapped across the front curved vertical rubber sidewall):**
  1. `HOME`: bright glowing amber-gold house icon + `HOME` (`#FDCD62`).
  2. `PROGRAMS`: flat light-silver calendar icon + `PROGRAMS`.
  3. `TRAINERS`: two-person icon + `TRAINERS`.
  4. `PLANS`: clipboard icon + `PLANS`.
  5. `GALLERY`: double photo frame icon + `GALLERY`.
  6. `CONTACT`: envelope icon + `CONTACT`.

---

### `08. TACTICAL GYM CAGE / RIG` (Row 4, Right — `x:677..1282, y:1193..1530`)

- **Title text:** `08.` (`#E3B886`) + `TACTICAL GYM CAGE / RIG` (`#FFFFFF`).
- **Object:** Symmetrical front elevation of a **heavy matte-black powder-coated steel power-rack crossmember beam** (`#353534` top sheen to `#151618` face) bolted between **two vertical square steel upright posts** extending past the bottom card edge and cropped cleanly near the top.
  - Each upright has a vertical column of **laser-cut circular rig holes** along the front face and **2 heavy silver hex-bolt + washer + locknut assemblies (`#FBFCFC` specular)** clamping vertical gusset flanges at top and bottom of the crossmember ends.
- **Navigation Row (centered cleanly along the horizontal steel crossmember face, icon above label):**
  1. `HOME`: glowing amber-gold house icon + `HOME` (`#F8C062`).
  2. `PROGRAMS`: pale silver calendar icon + label *(literal subtle artifact: **`PRCGЯAMS`** / intended `PROGRAMS`)*.
  3. `TRAINERS`: two-person icon + `TRAINERS`.
  4. `PLANS`: clipboard icon + `PLANS`.
  5. `GALLERY`: double photo frame icon + `GALLERY`.
  6. `CONTACT`: envelope icon + `CONTACT`.

---

### `09. GYM LOCKER PANEL` (Row 5, Left — `x:30..636, y:1587..1925`)

- **Title text:** `09.` (`#E3B886`) + `GYM LOCKER PANEL` (`#FFFFFF`).
- **Object:** Flat front-facing **weathered industrial olive-charcoal steel locker panel** (`#2F3A3C` base with subtle green-rust patina smudges, micro-scratches, outer steel border frame with **4 silver corner round rivets**, and vertical barrel hinges on the far-right inner door seam).
  - **Above the nav slot:** Two brushed-pewter blank nameplate plaques (left & right, each fastened by 2 tiny rivets) flanking one centered horizontal stamped louver vent.
  - **Below the nav slot:** Three evenly spaced horizontal stamped louver vents.
  - **Left hardware:** Vertical brushed-steel hasp staple loop holding a classic **black-dial combination padlock** with bright chrome shackle (`#FFFFFE`) and white dial tick marks.
- **Navigation Slot (centered dark recessed horizontal bay with 6 tight beveled slate-grey key buttons):**
  1. `HOME`: recessed darker active bay with **amber-gold house icon + `HOME` (`#ECB665`)**.
  2. `PROGRAMS`: raised slate key, silver-white calendar icon + `PROGRAMS`.
  3. `TRAINERS`: raised slate key, two-person icon + `TRAINERS`.
  4. `PLANS`: raised slate key, clipboard icon + `PLANS`.
  5. `GALLERY`: raised slate key, double photo frame icon + `GALLERY`.
  6. `CONTACT`: raised slate key, envelope icon + `CONTACT`.

---

### `10. CABLE PULLEY TRACK` (Row 5, Right — `x:677..1282, y:1587..1925`)

- **Title text:** `10.` (`#E3B886`) + `CABLE PULLEY TRACK` (`#FFFFFF`).
- **Object:** Horizontal brushed dark-charcoal steel mounting backplate (`#19191C`) fastened by **4 silver corner bolts** (top-left, bottom-left, top-right, bottom-right).
  - Left & right ends: **two large machined silver-aluminum 5-spoke pulley wheels** (`#EFF1F0` outer flange, dark groove channel, raised center axle hub) wrapped continuously by a **braided steel gym cable** spanning taut across top and bottom.
- **Navigation Tags (6 cross/plus-shaped industrial metal dog-tag charms hung vertically from the upper cable via small brushed-steel shackle clips; NO icons — pure engraved text):**
  - Tag silhouette: wide horizontal pill arms holding uppercase label, narrower rounded top neck with clip ring hole, narrower rounded bottom neck with circular cutout hole.
  1. `HOME`: **anodized yellow-gold metal tag (`#E3B13D`)** with dark engraved `HOME`, PLUS a **silver teardrop spring-gate carabiner clip** dangling downward from its bottom cutout hole.
  2. `PROGRAMS`–`CONTACT`: brushed satin-silver metal tags with dark engraved uppercase text (`PROGRAMS`, `TRAINERS`, `PLANS`, `GALLERY`, `CONTACT`).

---

### `11 | KETTLEBELL HANDLE ARCH` (Row 6, Left — `x:30..636, y:1982..2313`)

- **Title text:** `11 |` (`#E3B886` — **vertical pipe, NOT a period**) + `KETTLEBELL HANDLE ARCH` (`#FFFFFF`).
- **Object:** Symmetrical front 3D render of a **thick arched matte-black powder-coated cast-iron kettlebell handle** (`#343433` top curved sheen down to deep charcoal underside) anchored cleanly into two circular flared bell base sockets at left & right bottom ends.
  - **Competition color bands:** Thin recessed painted ring around the left handle base in **crimson red (`#B23C37`)**; matching ring around the right handle base in **deep emerald green (`#116328`)**.
- **Navigation Buttons (6 curved pill-shaped matte-black tactile bezel inserts set flush along the handle arc, tangent to the curve; NO icons — pure text):**
  1. `HOME`: warm amber-yellow text (`#F8E393`–`#E3B13D`) + a **glowing bright horizontal amber-white LED slit bar (`#F8E393`)** directly beneath the `HOME` button.
  2. `PROGRAMS`, `TRAINERS`, `PLANS`, `GALLERY`, `CONTACT`: crisp pale-grey uppercase labels rotated smoothly along the arch.

---

### `12 | HEART-RATE / EKG PULSE LINE` (Row 6, Right — `x:677..1282, y:1982..2313`)

- **Title text:** `12 |` (`#E3B886` — **vertical pipe, NOT a period**) + `HEART-RATE / EKG PULSE LINE` (`#FFFFFF`).
- **Object:** Minimalist horizontal **smoked obsidian glass capsule/rectangle** (`#111214` dark interior, `~12–14 px` rounded corners, crisp thin metallic bevel rim with subtle top highlight).
  - **Glass reflection:** Prominent sharp **diagonal specular glass sheen** slicing from upper-center (~55% width) down toward lower-center-left (~45% width), catching light up to `#BCBCBE` near the top edge.
- **Navigation Text Row (centered horizontally across upper-middle third; NO icons):**
  - `HOME` in glowing warm amber-gold (`#FDD49A`–`#F8C062`).
  - `PROGRAMS`, `TRAINERS`, `PLANS`, `GALLERY`, `CONTACT` in crisp pale silver-grey uppercase.
- **EKG / Heart-Rate Pulse Trace (lower third, spanning full capsule width edge to edge):**
  - Line palette: white-hot peak core (`#FAD9A5`), warm glowing amber-orange body (`#F9A97A`), soft ambient orange bloom cast downward onto the lower smoked glass border.
  - Waveform shape (left → right): short dim flat baseline from left border → small upward P-wave bump → minor Q dip → **sharp tall R-wave spike aligned directly beneath `HOME`** → sharp deep S dip → rounded medium T-wave bump → tapering smoothly into a **straight glowing horizontal laser baseline** that gently dims in intensity toward the far-right glass edge.

---

## 4. Prompt-Ready Negative / Fidelity Notes for AI Reproduction

- **To reproduce literally 1:1:** Preserve the `1320 × 2348` 2×6 card layout, exact separator switch (`01.`–`10.` vs `11 |`–`12 |`), all 6 labels (`HOME, PROGRAMS, TRAINERS, PLANS, GALLERY, CONTACT`), studio top-left key lighting, `#12161A` canvas, `#15191C` card fills, `#262B30`/`#3F444A` hairline bevel borders, and the micro-artifact spellings noted under cards `03`, `04`, `05`, `06`, and `08`.
- **To regenerate cleanly for production UI:** Replace the AI text artifacts (`NOME`→`HOME`, `PROOAMS`/`PRODRAMS`/`PROORAMS`/`PRCGЯAMS`→`PROGRAMS`, `CONTAET`→`CONTACT`, and Card 05 callout typos `(CENTEPED FLONG PULLEY ANS)`→`(CENTERED ALONG PULLEY AXIS)`, `(INSEPITED IHTO NOMG)`→`(INSERTED INTO HOME)`, `(CENTERED NNS)`→`(CENTERED AXIS)`), and standardize separators to either periods or pipes across all 12 titles.
