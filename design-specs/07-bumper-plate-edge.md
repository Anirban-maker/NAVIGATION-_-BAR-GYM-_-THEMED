# 07. Bumper Plate Edge — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 4, Left (`x: 30..636, y: 1193..1530` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 1193..1530` (`607 × 338 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `07.` (`#E3B886`) + space + `BUMPER PLATE EDGE` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `07.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Rubber Top Highlight** | `#3D4043` | Textured matte rubber upper chamfer lip |
| **Rubber Sidewall** | `#161719`–`#25272A` | Thick curved vertical outer bumper-plate rim |
| **Steel Center Hub** | `#B8BCC0`–`#5A5E62` | Partially visible metallic center collar bore ring |
| **Active `HOME` Amber** | `#FDCD62` | Glowing amber house icon + `HOME` text |
| **Inactive Icons/Labels** | `#C8CDD2` | Crisp flat matte-silver printed sidewall legends |

## 3. Physical Object & Material Details

- **Perspective:** Low-angle horizontal front view of a **single heavy black rubber Olympic bumper plate lying flat horizontally** on an invisible matte surface (camera slightly above the top plane so both the flat upper face and full thick vertical cylindrical rim are clearly visible).
- **Top Face Details:**
  - Centered recessed metallic **brushed-steel Olympic hub insert ring**.
  - Heavily foreshortened raised black-on-black **embossed rubber moldings** resembling `20` on the flanks and `CALERS` / brand lettering across the front/back top rim.
- **Sidewall Texture:** Rich matte micro-grain vulcanized black rubber (`#161719`–`#25272A`) with light scuffing, subtle edge molding seam, and rounded top/bottom bumper lips.
- **Lighting:** Soft overhead key light illuminating the top rubber lip (`#3D4043`) and center steel hub; grounded dark elliptical contact shadow underneath the plate base.

## 4. Navigation Items & States

Wrapped smoothly across the **front curved vertical cylindrical sidewall**, **icon above uppercase label**, subtly compressed toward the far left and far right curves:

| # | Label | Icon | Color / State |
| --- | --- | --- | --- |
| 1 | `HOME` | Solid pitched-roof house with door cutout | Active — glowing amber-gold `#FDCD62` |
| 2 | `PROGRAMS` | Calendar with top spiral rings & dot grid | Inactive — matte silver `#C8CDD2` |
| 3 | `TRAINERS` | Two overlapping person busts | Inactive — matte silver |
| 4 | `PLANS` | Clipboard with checklist lines | Inactive — matte silver |
| 5 | `GALLERY` | Double stacked photo frames | Inactive — matte silver |
| 6 | `CONTACT` | Closed envelope | Inactive — matte silver |

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x338px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "07." in warm gold (#E3B886) followed by "BUMPER PLATE EDGE" in bold white uppercase sans-serif. Centered below: photorealistic low-angle horizontal view of a single thick black vulcanized rubber Olympic bumper plate lying flat, showing its foreshortened top surface with brushed-steel center collar insert ring, subtle embossed raised rubber numerals and lettering, and micro-grain matte rubber sheen (#3D4043 top lip, #161719 sidewall) casting a soft dark contact shadow underneath. Wrapped cleanly across the curved vertical front rubber rim, 6 icon-above-label navigation items following the cylinder curvature: glowing amber-gold house icon + "HOME" (#FDCD62), followed by flat light-silver icons + uppercase labels for "PROGRAMS" (calendar), "TRAINERS" (two people), "PLANS" (clipboard), "GALLERY" (double photo frames), "CONTACT" (envelope). Soft overhead studio lighting.
```
