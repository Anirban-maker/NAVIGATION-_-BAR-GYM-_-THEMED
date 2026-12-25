# 03. Digital Treadmill Console — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 2, Left (`x: 30..636, y: 404..741` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 404..741` (`607 × 338 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `03.` (`#E3B886`) + space + `DIGITAL TREADMILL CONSOLE` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `03.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Console Shell** | `#12161B`–`#3B3F44` | Molded matte-charcoal plastic body and curved rim highlight |
| **LCD Strip Backing** | `#0B0D10` | Recessed dark upper display bar |
| **Ghost 7-Segment Clock** | `#2B2D2D` | Dim unlit `88:88` segments |
| **START Button Green** | `#35A04B` → `#247A38` | Tall vertical right-edge membrane button gradient |
| **Active `HOME` Amber** | `#FCD46C` | Active amber house icon + label |
| **Inactive Button Icons/Text** | `#E8ECEF` / `#BFC5CC` | White/silver membrane legends |

## 3. Console Hardware Layout

- **Outer Silhouette:** Gently arched top edge tapering into a wide rounded-trapezoid molded plastic treadmill dashboard, hovering with a soft dark drop shadow underneath.
- **Outer Bezel Rim:** Smooth brushed dark-charcoal rubberized surround frame with bright top-edge specular contour highlight.
- **Left Control Cluster (3 vertically stacked curved matte buttons):**
  - Top key: upward chevron `^`
  - Middle key: three horizontal menu bars `≡`
  - Bottom key: downward chevron `v`
- **Right Action Button:** Tall vertical curved green membrane **`START`** button (`#35A04B`) with subtle top sheen, bold solid white right-pointing play triangle `▶` centered above bold white uppercase **`START`**.
- **Upper Recessed Screen Bar (centered above the 6 nav keys):**
  - Left status cluster (white): house icon, incline slope / wave glyph, running stick-figure athlete.
  - Center readout: dim unlit 7-segment **`88:88`** clock (`#2B2D2D`), with one vertical lower segment slightly lit pale grey just left of the colon.
  - Right status cluster: stacked white `+` over `-`, faint dim 3×3 square dot-matrix grid, white stopwatch icon.

## 4. Lower Navigation Keys (6 Tactile Membrane Buttons)

Six equal rounded-square physical raised dark buttons nestled inside a horizontal recess, **icon above uppercase label**:

| # | Clean Label | Literal Source Text | Icon | Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | `NOME` (minor artifact) | Solid house silhouette | Active — amber-gold `#FCD46C` |
| 2 | `PROGRAMS` | `PROOAMS` / `PRODRAMS` (artifact) | Calendar with spiral top & grid | Inactive — white/silver |
| 3 | `TRAINERS` | `TRAINERS` | Two overlapping person busts | Inactive — white/silver |
| 4 | `PLANS` | `PLANS` | Clipboard with checklist lines | Inactive — white/silver |
| 5 | `GALLERY` | `GALLERY` | Double stacked photo frames | Inactive — white/silver |
| 6 | `CONTACT` | `CONTACT` | Closed envelope | Inactive — white/silver |

- **Fidelity Note:** For clean production UI use `HOME` and `PROGRAMS`; only keep `NOME` and `PROOAMS` if reproducing the original image literally.

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x338px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "03." in warm gold (#E3B886) followed by "DIGITAL TREADMILL CONSOLE" in bold white uppercase sans-serif. Centered below: realistic slightly arched matte dark-charcoal molded plastic treadmill console (#12161B face, #3B3F44 beveled rim) with soft shadow beneath. Left edge: 3 stacked curved dark buttons showing "^", three horizontal menu bars, and "v". Right edge: tall vertical curved green "START" membrane button (#35A04B gradient) with solid white play triangle above bold white "START". Upper recessed dark glossy screen strip showing left-to-right white icons (house, incline wave, running athlete), dim unlit gray 7-segment "88:88" clock (#2B2D2D), stacked white +/-, faint 3x3 square grid, and white stopwatch icon. Lower row: 6 equal beveled rounded-square dark tactile membrane buttons, icon above crisp uppercase label: amber glowing house + "HOME" (#FCD46C), then white/silver icons + labels for "PROGRAMS" (calendar), "TRAINERS" (two people), "PLANS" (clipboard), "GALLERY" (double photo frames), "CONTACT" (envelope). Soft overhead studio lighting.
```
