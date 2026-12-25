# 08. Tactical Gym Cage / Rig — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 4, Right (`x: 677..1282, y: 1193..1530` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 1193..1530` (`606 × 338 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `08.` (`#E3B886`) + space + `TACTICAL GYM CAGE / RIG` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `08.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Powder-Coated Steel** | `#353534`–`#151618` | Crossmember beam and upright square tubing |
| **Bolt Specular Silver** | `#FBFCFC`–`#7B8084` | Heavy hex bolts, washers, and locknuts |
| **Active `HOME` Amber** | `#F8C062` | Glowing warm amber house icon + `HOME` |
| **Inactive Icons/Labels** | `#C8CDD2` | Matte silver-grey stenciled symbols and text |

## 3. Physical Object & Structural Hardware

- **Architecture:** Symmetrical front architectural render of a **heavy-duty black powder-coated steel power-rack crossmember** bolted between **two vertical square steel upright posts**.
- **Vertical Uprights:** Left and right uprights start capped near the upper card area (~35% from card top) and run continuously down past/behind the bottom card edge.
  - Each upright features a neat vertical column of **laser-cut circular rig holes** along the front face.
  - Inner flanges carry heavy welded vertical gusset plates clamping both ends of the crossmember.
- **Fastener Hardware:** **4 massive silver hex-bolt + washer + locknut assemblies** (`#FBFCFC` specular edges) visibly clamping the top and bottom brackets on both left and right uprights (with exposed inner nuts facing inward toward the crossmember).
- **Horizontal Crossmember Beam:** Heavy flat-faced square/rectangular black steel tube with crisp bevel sheen along top and bottom edges and subtle powder-coat micro-grain.
- **Lighting:** Cool overhead studio key light highlighting top chamfer edges and brushed stainless hex-bolt heads.

## 4. Navigation Items & States

Centered evenly across the **front flat face of the horizontal steel crossmember**, **icon above uppercase label**:

| # | Clean Label | Literal Source Text | Icon | Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | `HOME` | Solid pitched-roof house with door cutout | Active — glowing amber-gold `#F8C062` |
| 2 | `PROGRAMS` | `PRCGЯAMS` (subtle artifact) | Calendar with top spiral rings & dot grid | Inactive — matte silver `#C8CDD2` |
| 3 | `TRAINERS` | `TRAINERS` | Two overlapping person busts | Inactive — matte silver |
| 4 | `PLANS` | `PLANS` | Clipboard with checklist lines | Inactive — matte silver |
| 5 | `GALLERY` | `GALLERY` | Double stacked photo frames | Inactive — matte silver |
| 6 | `CONTACT` | `CONTACT` | Closed envelope | Inactive — matte silver |

- **Fidelity Note:** Use clean `PROGRAMS` for production; `PRCGЯAMS` captures the tiny glyph distortion in the original raster.

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x338px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "08." in warm gold (#E3B886) followed by "TACTICAL GYM CAGE / RIG" in bold white uppercase sans-serif. Centered below: symmetrical front elevation of a heavy matte-black powder-coated steel power-rack crossmember beam (#353534 top sheen, #151618 front face) bolted between two vertical square steel rig uprights extending down to the bottom border. Both uprights feature evenly spaced vertical circular laser-cut rig holes and 2 large silver hex-bolt, washer, and locknut gusset assemblies per side (#FBFCFC specular highlight). Centered along the flat horizontal front face of the crossmember, 6 crisp icon-above-label navigation items: glowing amber-gold house icon + "HOME" (#F8C062), followed by pale silver-grey icons + uppercase labels for "PROGRAMS" (calendar), "TRAINERS" (two people), "PLANS" (clipboard), "GALLERY" (double photo frames), "CONTACT" (envelope). Clean studio lighting, subtle powder-coat steel texture.
```
