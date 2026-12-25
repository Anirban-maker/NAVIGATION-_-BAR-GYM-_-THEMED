# 02. Chalk Block — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 1, Right (`x: 677..1282, y: 15..347` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 15..347` (`606 × 333 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `02.` (`#E3B886`) + space + `CHALK BLOCK` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `02.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Chalk Highlight** | `#FEFEFE` | Bright lit top and center chalk faces |
| **Chalk Midtone** | `#E6E7E3`–`#D8D9D5` | Matte powdery block body and shaded lower bevel |
| **Chalk Crevice Shadow** | `#5B5C59` | Deep V-groove dividing seams between adjacent blocks |
| **Active Brass Plaque** | `#EDCA74` | Metallic gold outer/inner frame highlight on `HOME` block |
| **Brass Shadow Bevel** | `#B88A38` | Recessed shadow edges inside the `HOME` gold frame |
| **Engraved Label Text** | `#393835` | Dark charcoal stamped condensed uppercase labels |

## 3. Physical Object & Material Details

- **Core Form:** Horizontal bar made of **6 contiguous rectangular pressed magnesium-carbonate gym chalk blocks** aligned tightly side by side, spanning nearly the full inner card width (~88–90%).
- **Outer Silhouette:** Softly rounded outer bar corners on far left (`HOME`) and far right (`CONTACT`), with chipped dry imperfections along top and bottom ridges.
- **Surface Texture:** Photorealistic dry powdery chalk grain, fine diagonal hairline cracks (most visible on `TRAINERS`, `PLANS`, `GALLERY`), subtle micro-pitting, and soft underside shading along the bottom chamfered lip.
- **Dividing Seams:** Five deep vertical sculpted V-groove fracture crevices (`#5B5C59`) cleanly separating the 6 blocks.
- **Chalk Dust Explosion:** Dramatic powdery white dust cloud and scattered specks bursting outward from behind the **left edge** (`HOME`, fanning diagonally up-left and down-left), plus smaller dust wisps rising behind `GALLERY`/`CONTACT` at top-right and dusting underneath the bottom shadow edge.
- **Lighting:** Soft overhead-front studio key light maximizing chalk grain relief and vertical crevice shadows against the `#15191C` matte dark card.

## 4. Navigation Items & States

**Pure typography — zero icons anywhere on this bar.**

| # | Label | Visual Treatment | Color / State |
| --- | --- | --- | --- |
| 1 | `HOME` | Inset recessed **metallic gold/brass beveled double-border rectangular plaque** (`#EDCA74` / `#B88A38`) stamped into the left block face | Active — `#393835` text inside gold plaque |
| 2 | `PROGRAMS` | Tall condensed uppercase stamped directly into chalk face | Inactive — `#393835` |
| 3 | `TRAINERS` | Tall condensed uppercase stamped directly into chalk face | Inactive — `#393835` |
| 4 | `PLANS` | Tall condensed uppercase stamped directly into chalk face | Inactive — `#393835` |
| 5 | `GALLERY` | Tall condensed uppercase stamped directly into chalk face | Inactive — `#393835` |
| 6 | `CONTACT` | Tall condensed uppercase stamped directly into chalk face | Inactive — `#393835` |

- **Typography:** Tall, narrow, condensed bold uppercase sans-serif (DIN Condensed / Barlow Condensed feel), optically centered in each chalk block.

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x333px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "02." in warm gold (#E3B886) followed by "CHALK BLOCK" in bold white uppercase sans-serif. Centered horizontally across the card: a sleek row of 6 contiguous rectangular pressed white magnesium-carbonate gym chalk blocks (#FEFEFE highlight, #D8D9D5 bevel) separated by deep vertical V-groove crevices (#5B5C59). Photorealistic powdery dry texture with chipped corners, fine hairline cracks, and micro-pitting. Explosive white chalk dust plume and scattered powder specks bursting behind the left block (fanning up-left and down-left) with smaller dust wisps above the right end and along the bottom shadow. Zero icons. Block 1 contains a recessed metallic gold/brass beveled double-border rectangular frame (#EDCA74 highlight, #B88A38 inner shadow) enclosing bold condensed dark charcoal uppercase "HOME" (#393835). Blocks 2 through 6 show bold condensed charcoal uppercase text stamped directly into the chalk: "PROGRAMS", "TRAINERS", "PLANS", "GALLERY", "CONTACT". Studio overhead-front lighting against dark matte background.
```
