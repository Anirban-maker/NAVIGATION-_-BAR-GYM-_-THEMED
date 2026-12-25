# 04. Lifting Belt & Lever Buckle — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 2, Right (`x: 677..1282, y: 404..741` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 404..741` (`606 × 338 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `04.` (`#E3B886`) + space + `LIFTING BELT & LEVER BUCKLE` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `04.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Belt Leather** | `#09080C`–`#1D2024` | Thick full-grain black leather outer & concave interior ring |
| **Topstitching** | `#7E7B73`–`#9B978E` | Double-row pale tan-grey perimeter stitching |
| **Buckle Specular Steel** | `#FDFDF9` | Brightest brushed satin-steel highlight on lever arm |
| **Buckle Midtone Steel** | `#686B6E`–`#96999C` | Brushed lever plate and vertical U-fork |
| **Stamped Gold Foil** | `#C59358` | Heat-stamped metallic brass/gold icons & labels on leather |

## 3. Physical Object & Material Details

- **Belt Perspective:** Slight 3/4 horizontal cylindrical ring perspective of a **thick black full-grain powerlifting belt**, showing both the curved front outer wall and the dark shaded inside wall across the top arc.
- **Leather Grain:** Authentic subtle creasing, waxy low-gloss sheen, thick rounded dyed leather top and bottom edges.
- **Stitching & Holes:** Continuous **double-row perimeter topstitching** running parallel along both top and bottom outer edges (and across the rear interior edge). Three punched circular **sizing holes** are visible curving around the far-left tail behind the buckle.
- **Heavy Lever Buckle (front-left third):**
  - Thick brushed satin-steel **vertical rectangular U-fork loop** extending slightly past the top and bottom borders of the belt leather.
  - Wide brushed-steel **front latching lever plate** with interlocking horizontal clasp bar overlapping rightwards onto the belt face.
- **Lighting:** Soft studio overhead lighting catching the top leather bevel, fine stitching threads, and metallic brushed sheen across the steel buckle; grounded soft shadow below the ring.

## 4. Navigation Items & States

| # | Clean Label | Literal Source Text | Placement & Surface | Icon | Color / State |
| --- | --- | --- | --- | --- | --- |
| 1 | `HOME` | `HOME` | Laser-engraved/debossed directly on left flat face of steel lever plate | Solid house silhouette | Active — dark engraved charcoal `#1E2022` |
| 2 | `PROGRAMS` | `PROGRAMS` | Heat-stamped on front leather belt curve | Calendar with spiral top & grid | Metallic brass/gold `#C59358` |
| 3 | `TRAINERS` | `TRAINERS` | Heat-stamped on front leather belt curve | Two overlapping person busts | Metallic brass/gold `#C59358` |
| 4 | `PLANS` | `PLANS` | Heat-stamped on front leather belt curve | Clipboard with checklist lines | Metallic brass/gold `#C59358` |
| 5 | `GALLERY` | `GALLERY` | Heat-stamped on front leather belt curve | Double stacked photo frames | Metallic brass/gold `#C59358` |
| 6 | `CONTACT` | `CONTAET` (curve artifact) | Heat-stamped on far-right leather curve | Closed envelope | Metallic brass/gold `#C59358` |

- **Fidelity Note:** All 5 leather icons/labels gently foreshorten and follow the cylindrical belt curvature. Use `CONTACT` for clean production; `CONTAET` matches the exact artifact in the source PNG.

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x338px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "04." in warm gold (#E3B886) followed by "LIFTING BELT & LEVER BUCKLE" in bold white uppercase sans-serif. Centered below: photorealistic 3/4 cylindrical ring view of a thick black full-grain leather powerlifting belt (#09080C) with subtle leather creases, double-row pale tan-grey perimeter topstitching, dark concave inside face visible along top, and circular sizing holes receding on the far-left tail. Clamped on the front-left third: heavy brushed satin-steel lever buckle (#FDFDF9 specular highlight, #686B6E midtone) with vertical steel fork loop protruding slightly above/below belt edges and horizontal latching lever bar extending right. Laser-engraved dark charcoal house icon + "HOME" directly onto the left flat face of the brushed-steel buckle plate. Curved across the right front face of the black leather belt, 5 metallic brass/gold foil heat-stamped (#C59358) icons above uppercase labels following the cylinder perspective: calendar + "PROGRAMS", two people + "TRAINERS", clipboard + "PLANS", double photo frames + "GALLERY", envelope + "CONTACT". Soft studio lighting and subtle grounded shadow.
```
