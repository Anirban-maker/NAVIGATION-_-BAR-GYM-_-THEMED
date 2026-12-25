# 11 | Kettlebell Handle Arch — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 6, Left (`x: 30..636, y: 1982..2313` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 1982..2313` (`607 × 332 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`, reaches `y = 2347`) |
| **Title Header** | `11 \|` (`#E3B886`) + space + `KETTLEBELL HANDLE ARCH` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. **CRITICAL:** Separator is a **vertical amber pipe** (`\|`), **NOT** a period. |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `11 \|` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Cast-Iron Handle Top** | `#343433` | Powder-coated textured handle specular crown |
| **Handle Body Dark** | `#0F1113`–`#1E2022` | Underside curve and circular socket flanges |
| **Left Competition Band** | `#B23C37` | Painted muted crimson-red collar band around left leg |
| **Right Competition Band** | `#116328` | Painted deep emerald-green collar band around right leg |
| **Active `HOME` Amber & LED** | `#F8E393`–`#E3B13D` | Illuminated label + glowing horizontal LED slit beneath `HOME` |
| **Inactive Labels** | `#D5DAE0` | Crisp pale-grey uppercase text inside curved bezel buttons |

## 3. Physical Object & Material Details

- **Core Form:** Symmetrical front 3D render of a **thick, gently arched matte-black powder-coated cast-iron kettlebell handle**, arching upward smoothly across the center of the card.
- **Anchored Sockets:** Left and right ends flare into **circular dark flanged sockets** angled slightly toward the viewer as if emerging cleanly out of the background dark surface.
- **Competition Weight Bands:** Recessed painted colored rings wrap cleanly around both lower handle legs just outside the outer buttons:
  - **Left leg:** muted crimson red (`#B23C37`)
  - **Right leg:** deep emerald green (`#116328`)
- **Surface Texture:** Subtle matte cast-iron micro-grain with overhead rim sheen tracing the top arc curve (`#343433`). Soft ambient shadows sit beneath the underside arch.

## 4. Navigation Items & States

**Pure typography — zero icons anywhere on this bar.** Six curved pill-shaped matte-black tactile bezel inserts sit recessed flush along the handle arc, each rotated smoothly **tangent to the arch**:

| # | Label | Tilt / Tangent Position | Color / Special Indicator |
| --- | --- | --- | --- |
| 1 | `HOME` | Left downward slope | Active — warm amber `#F8E393` + **glowing horizontal amber-white LED slit bar** centered directly below button |
| 2 | `PROGRAMS` | Mid-left slight tilt | Inactive — pale grey `#D5DAE0` |
| 3 | `TRAINERS` | Center-left near flat | Inactive — pale grey `#D5DAE0` |
| 4 | `PLANS` | Center-right near flat | Inactive — pale grey `#D5DAE0` |
| 5 | `GALLERY` | Mid-right slight tilt | Inactive — pale grey `#D5DAE0` |
| 6 | `CONTACT` | Right downward slope | Inactive — pale grey `#D5DAE0` |

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x332px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "11 |" in warm gold (#E3B886, vertical pipe separator NOT a period) followed by "KETTLEBELL HANDLE ARCH" in bold white uppercase sans-serif. Centered below: symmetrical photorealistic 3D render of a thick curved matte-black powder-coated cast-iron kettlebell handle arching upward across the card (#343433 top rim sheen, #0F1113 deep underside), anchored into circular flared flanged sockets at left and right ends. Competition weight-class painted rings wrap around each handle leg: muted crimson red (#B23C37) on the left leg, deep emerald green (#116328) on the right leg. Zero icons. Embedded flush along the curved front face are 6 smooth pill-shaped matte-black tactile bezel buttons following the arch curve, each containing crisp uppercase condensed text rotated tangent to the arc: "HOME" in warm amber-yellow (#F8E393) with a tiny bright glowing horizontal amber LED indicator slit directly below the button, followed by pale grey "PROGRAMS", "TRAINERS", "PLANS", "GALLERY", "CONTACT". Soft studio overhead lighting.
```
