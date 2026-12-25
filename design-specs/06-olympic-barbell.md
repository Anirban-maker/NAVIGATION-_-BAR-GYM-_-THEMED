# 06. Olympic Barbell — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 3, Right (`x: 677..1282, y: 798..1134` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 798..1134` (`606 × 337 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `06.` (`#E3B886`) + space + `OLYMPIC BARBELL` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `06.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Chrome Specular Highlight** | `#FEFEFE` | Top reflection stripe along steel bar and collar sleeves |
| **Gunmetal Steel** | `#505458`–`#1F2225` | Shaded underside of cylindrical bar and knurled gaps |
| **Weight Plate Black** | `#141517`–`#888784` | Matte black iron/rubber plate bodies and rim sheen |
| **Active Gold Sleeve** | `#FBC951` | Glowing warm-gold `HOME` collar ring, icon, bloom, and label |
| **Inactive Labels** | `#D5D9DD` | Clean uppercase text beneath chrome sleeves |

## 3. Physical Object & Hardware Details

- **Perspective:** Symmetrical full-width front-elevated 3D render of a **loaded chrome Olympic barbell** spanning ~90% of card width.
- **Shaft & Knurling:** Thick polished chrome central shaft with bright top cylindrical specular line (`#FEFEFE`), dark gunmetal underside reflection, and fine **diamond knurling texture** visible in the exposed shaft gaps between each sliding sleeve.
- **Left & Right Loaded Ends:**
  - Inner collars framing **2 stacked matte-black iron/rubber weight plates** per side (larger inner plate + slightly smaller outer plate, realistic rounded edge highlights).
  - Outer exposed polished steel **Olympic loading sleeves** secured by **classic chrome spring-wire pinch collars** whose twin looped grip handles dangle visibly downward beneath each end sleeve.
- **Navigation Sleeves:** **6 evenly spaced thick cylindrical collar rings** slid directly onto the shaft. Icons are laser-engraved/mounted on the curved cylindrical metal faces; uppercase labels float cleanly directly **beneath** each corresponding sleeve on the dark card background.

## 4. Navigation Items & States

| # | Clean Label | Literal Source Text | Sleeve Finish & Icon | Label Below Bar |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | `HOME` | **Glowing gold sleeve (`#FBC951`)** with upward amber halo + gold house icon | Active — amber-gold `#FBC951` |
| 2 | `PROGRAMS` | `PROORAMS` (artifact) | Brushed chrome sleeve + **horizontal barbell/dumbbell** *(replaces calendar)* | Inactive — pale silver-grey |
| 3 | `TRAINERS` | `TRAINERS` | Brushed chrome sleeve + two overlapping person busts | Inactive — pale silver-grey |
| 4 | `PLANS` | `PLANS` | Brushed chrome sleeve + clipboard with checklist lines | Inactive — pale silver-grey |
| 5 | `GALLERY` | `GALLERY` | Brushed chrome sleeve + double stacked photo frames | Inactive — pale silver-grey |
| 6 | `CONTACT` | `CONTACT` | Brushed chrome sleeve + closed envelope | Inactive — pale silver-grey |

- **Fidelity Note:** Replace `PROORAMS` with `PROGRAMS` for clean production output.

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x337px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "06." in warm gold (#E3B886) followed by "OLYMPIC BARBELL" in bold white uppercase sans-serif. Centered horizontally: symmetrical photorealistic 3D render of a loaded chrome Olympic barbell spanning 90% of card width, featuring bright cylindrical top specular highlight (#FEFEFE), dark underside reflection, and diamond knurling visible in shaft gaps. Each end holds 2 stacked matte-black iron/rubber weight plates (#141517, subtle rim sheen #888784) clamped by classic chrome spring-wire pinch collars with looped handles hanging downward beneath the outer steel loading sleeves. Sliding along the central bar are 6 equal thick cylindrical brushed-metal collar sleeves carrying centered engraved icons on their curved faces, with crisp uppercase sans-serif labels floating directly beneath each sleeve: Sleeve 1 glowing warm gold (#FBC951) with subtle upward golden bloom, house icon, and gold "HOME" label; Sleeves 2-6 brushed chrome with dark engraved icons and pale silver labels below: horizontal barbell + "PROGRAMS", two people + "TRAINERS", clipboard + "PLANS", double photo frames + "GALLERY", envelope + "CONTACT". Studio lighting on dark matte background.
```
