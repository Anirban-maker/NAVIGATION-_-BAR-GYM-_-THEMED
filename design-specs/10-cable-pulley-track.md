# 10. Cable Pulley Track — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 5, Right (`x: 677..1282, y: 1587..1925` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 1587..1925` (`606 × 339 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `10.` (`#E3B886`) + space + `CABLE PULLEY TRACK` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `10.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Backplate Steel** | `#19191C`–`#2E3034` | Horizontal brushed dark mounting track plate |
| **Pulley & Silver Tags** | `#EFF1F0`–`#8A8E92` | 5-spoke aluminum wheels, braided steel cable, inactive tags |
| **Active Gold Tag** | `#E3B13D` | Anodized yellow-gold metal `HOME` dog-tag charm |
| **Engraved Tag Text** | `#1C1D20` | Bold dark engraved uppercase labels stamped into metal tags |

## 3. Physical Object & Mechanical Details

- **Mounting Backplate:** Horizontal rectangular brushed dark-charcoal steel plate (`#19191C`), fastened with **4 round silver corner bolts** (top-left, bottom-left, top-right, bottom-right).
- **Twin Pulley Wheels:** Mounted at far left and far right ends — **2 large machined silver-aluminum 5-spoke gym pulley wheels** (`#EFF1F0` outer flange, recessed grooved rim, raised center axle bolt).
- **Braided Steel Cable:** Continuous taut **twisted/braided steel gym cable** looped cleanly around the top and bottom grooves of both pulley wheels, forming parallel upper and lower spans.
- **Suspension Clips:** **6 small brushed-steel C-clamp/shackle carriages** wrapping around the **upper cable span**, each linking vertically via a tiny round ring to its suspended tag.
- **Custom Plus/Cross-Shaped Tag Silhouette:** Each hanging charm is shaped like a rounded industrial key/dog-tag with wide horizontal pill arms holding the text, a narrower rounded top neck with clip ring hole, and a narrower rounded bottom neck with a circular cutout hole.
- **Dangling Carabiner (Active Indicator):** A **silver teardrop spring-gate carabiner clip** hangs freely downward from the bottom circular cutout hole of the active `HOME` gold tag, passing slightly in front of the lower braided cable.

## 4. Navigation Items & States

**Pure engraved typography — zero icons anywhere on this bar.**

| # | Label | Tag Finish | Extra Hardware | Text Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | Anodized yellow-gold metal (`#E3B13D`) | Silver teardrop carabiner dangling from bottom hole | Active — dark engraved `#1C1D20` |
| 2 | `PROGRAMS` | Brushed satin-silver aluminum | None | Inactive — dark engraved `#1C1D20` |
| 3 | `TRAINERS` | Brushed satin-silver aluminum | None | Inactive — dark engraved `#1C1D20` |
| 4 | `PLANS` | Brushed satin-silver aluminum | None | Inactive — dark engraved `#1C1D20` |
| 5 | `GALLERY` | Brushed satin-silver aluminum | None | Inactive — dark engraved `#1C1D20` |
| 6 | `CONTACT` | Brushed satin-silver aluminum | None | Inactive — dark engraved `#1C1D20` |

## 5. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x339px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "10." in warm gold (#E3B886) followed by "CABLE PULLEY TRACK" in bold white uppercase sans-serif. Centered horizontally: photorealistic brushed dark-charcoal steel mounting backplate (#19191C) with 4 silver corner bolts. Left and right ends hold two large machined silver-aluminum 5-spoke pulley wheels (#EFF1F0) linked continuously by a taut braided steel gym cable across top and bottom. Hanging vertically from the upper cable via 6 small brushed-steel shackle clips are 6 identical rounded plus/cross-shaped industrial metal dog-tag charms (wide horizontal pill arms, narrow top neck with ring hole, narrow bottom neck with circular cutout hole). Zero icons. Tag 1 is anodized yellow-gold (#E3B13D) engraved in bold dark uppercase "HOME" with a realistic silver teardrop spring-gate carabiner clip hanging downward from its bottom cutout hole overlapping the lower cable. Tags 2-6 are brushed satin-silver engraved in bold dark condensed uppercase: "PROGRAMS", "TRAINERS", "PLANS", "GALLERY", "CONTACT". Studio lighting with crisp metallic shadows.
```
