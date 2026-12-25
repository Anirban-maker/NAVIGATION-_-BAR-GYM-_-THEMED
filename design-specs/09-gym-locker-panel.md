# 09. Gym Locker Panel — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 5, Left (`x: 30..636, y: 1587..1925` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 1587..1925` (`607 × 339 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `09.` (`#E3B886`) + space + `GYM LOCKER PANEL` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `09.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Weathered Steel** | `#2F3A3C`–`#1B2123` | Olive-charcoal painted locker door with green-rust patina |
| **Pewter Nameplates** | `#9B9C96`–`#5F615D` | Two small riveted blank metal plaques above nav slot |
| **Padlock Chrome** | `#FFFFFE`–`#7B7F82` | Shackle, rim bezel, and dial tick marks |
| **Nav Key Surface** | `#272B30` | Raised matte slate key buttons inside recessed slot |
| **Active `HOME` Amber** | `#ECB665` | Glowing amber house icon + `HOME` label in recessed active slot |
| **Inactive Key Icons/Text** | `#D6DCE0` | Clean crisp silver-white icons & labels |

## 3. Physical Object & Hardware Details

- **Outer Door Frame:** Flat front-facing wide horizontal **industrial steel gym locker panel** spanning ~86% of card width, framed by a raised bolted outer steel rim featuring **4 round silver rivets** (one per corner) and **2 vertical barrel hinges** along the inner far-right door seam.
- **Surface Weathering:** Subtle olive-green rust patina smudges, fine edge wear, and micro-scratches across painted `#2F3A3C` sheet steel.
- **Top Detail Row (above nav slot):**
  - Left & right: **2 brushed-pewter notched blank nameplate plaques**, each pinned with 2 tiny rivets.
  - Center: **1 horizontal stamped steel ventilation louver**.
- **Bottom Detail Row (below nav slot):** **3 evenly spaced horizontal stamped steel ventilation louvers**.
- **Left Padlock Assembly:** Vertical brushed-steel hasp staple loop holding a dangling classic **round black-dial combination padlock** with bright chrome shackle (`#FFFFFE`), knurled outer rim, and white radial dial tick markings.

## 4. Navigation Slot & Key States

Centered dark recessed horizontal bay holding **6 tight beveled rectangular matte-slate locker-key buttons** separated by crisp hairline seams:

| # | Label | Key Depth State | Icon | Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | Recessed darker pressed slot | Solid pitched-roof house with door cutout | Active — amber-gold `#ECB665` |
| 2 | `PROGRAMS` | Raised beveled slate key | Calendar with top spiral rings & dot grid | Inactive — silver-white `#D6DCE0` |
| 3 | `TRAINERS` | Raised beveled slate key | Two overlapping person busts | Inactive — silver-white |
| 4 | `PLANS` | Raised beveled slate key | Clipboard with checklist lines | Inactive — silver-white |
| 5 | `GALLERY` | Raised beveled slate key | Double stacked photo frames | Inactive — silver-white |
| 6 | `CONTACT` | Raised beveled slate key | Closed envelope | Inactive — silver-white |

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x339px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "09." in warm gold (#E3B886) followed by "GYM LOCKER PANEL" in bold white uppercase sans-serif. Centered below: front-facing weathered industrial olive-charcoal steel gym locker door (#2F3A3C with subtle patina smudges and scratches), outer bolted frame with 4 corner round rivets and vertical barrel hinges on the far-right seam. Above the center: two small riveted blank brushed-pewter nameplate plaques flanking one centered horizontal stamped ventilation louver. Below the center: three evenly spaced horizontal stamped louvers. Mounted on the left side: a vertical steel hasp loop holding a classic round black-dial combination padlock with bright chrome shackle (#FFFFFE) and white dial ticks. Center horizontal recessed dark slot contains 6 tight beveled matte-slate rectangular key buttons, icon above uppercase label: Slot 1 recessed darker with glowing amber-gold house icon + "HOME" (#ECB665); Slots 2-6 raised slate keys with crisp silver-white icons + labels: calendar + "PROGRAMS", two people + "TRAINERS", clipboard + "PLANS", double photo frames + "GALLERY", envelope + "CONTACT". Studio lighting with grounded shadow.
```
