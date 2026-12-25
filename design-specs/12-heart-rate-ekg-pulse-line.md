# 12 | Heart-Rate / EKG Pulse Line — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 6, Right (`x: 677..1282, y: 1982..2313` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 677..1282`, `y = 1982..2313` (`606 × 332 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`, reaches `y = 2347`) |
| **Title Header** | `12 \|` (`#E3B886`) + space + `HEART-RATE / EKG PULSE LINE` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. **CRITICAL:** Separator is a **vertical amber pipe** (`\|`), **NOT** a period. |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `12 \|` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Glass Body Interior** | `#111214`–`#1A1C1F` | Smoked obsidian dark translucent glass capsule |
| **Glass Rim & Glint** | `#4B4E52` / `#BCBCBE` | Thin metallic rounded bezel + bright upper diagonal reflection |
| **Active `HOME` Amber** | `#FDD49A`–`#F8C062` | Soft glowing warm amber-gold `HOME` text |
| **Inactive Text** | `#C8CDD2` | Crisp pale silver-grey uppercase labels |
| **EKG Peak Core** | `#FAD9A5` | White-hot center core of the R-wave spike & pulse line |
| **EKG Outer Glow** | `#F9A97A` | Warm amber-orange bloom radiating above & below trace |

## 3. Glass Panel Geometry & Reflection

- **Panel Silhouette:** Clean minimalist horizontal rounded rectangle centered inside the card (`~82%` card width, `~38%` card height, `border-radius ≈ 12–14 px`).
- **Frame Stroke:** Crisp `1–1.5 px` hairline metallic bevel rim (`#4B4E52`, brightened along top edge toward `#BCBCBE` where the reflection hits).
- **Diagonal Glass Reflection:** Sharp **diagonal specular sheen** slicing from upper-center (~55% across top edge) down-left (~45% across bottom edge), giving the right half a faint lighter smoked sheen and leaving the left half deeper obsidian.

## 4. Navigation Text Row

**Pure typography — zero icons anywhere on this bar.** Centered horizontally along the **upper-middle third** of the glass panel:

| # | Label | Alignment | Color / State |
| --- | --- | --- | --- |
| 1 | `HOME` | Aligned directly above EKG R-wave spike | Active — warm glowing amber-gold `#FDD49A`–`#F8C062` |
| 2 | `PROGRAMS` | Evenly spaced across upper band | Inactive — pale silver-grey `#C8CDD2` |
| 3 | `TRAINERS` | Evenly spaced across upper band | Inactive — pale silver-grey |
| 4 | `PLANS` | Evenly spaced across upper band | Inactive — pale silver-grey |
| 5 | `GALLERY` | Evenly spaced across upper band | Inactive — pale silver-grey |
| 6 | `CONTACT` | Evenly spaced across upper band | Inactive — pale silver-grey |

## 5. EKG / Heart-Rate Pulse Waveform Anatomy

Runs horizontally **full width edge-to-edge across the lower third** of the glass capsule:

1. **Left Lead-in (`0% → 6%`):** Dim thin glowing orange flat horizontal baseline touching the left glass edge.
2. **P-Wave (`6% → 10%`):** Small smooth rounded upward bump.
3. **Q-Dip (`10% → 12%`):** Short sharp downward dip below baseline.
4. **R-Wave Peak (`12% → 14%`):** **Sharp, tall vertical spike glowing white-hot (`#FAD9A5`) centered directly underneath `HOME`.**
5. **S-Dip (`14% → 16%`):** Sharp deep downward spike dropping below baseline.
6. **T-Wave (`16% → 21%`):** Rounded medium upward wave settling back down onto the baseline.
7. **Horizontal Tail (`21% → 100%`):** Straight razor-thin glowing amber-orange laser line tapering smoothly in brightness and fading gently as it reaches the far-right glass edge.
8. **Ambient Glass Bloom:** Warm diffused orange radial glow reflected softly downward from the active pulse spike and mid-line onto the lower smoked-glass bottom bevel.

## 6. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (606x332px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "12 |" in warm gold (#E3B886, vertical pipe separator NOT a period) followed by "HEART-RATE / EKG PULSE LINE" in bold white uppercase sans-serif. Centered horizontally: sleek minimalist smoked obsidian glass rectangle (~82% width, corner radius 13px, #111214 interior, thin metallic rim #4B4E52) featuring a crisp diagonal glossy glass reflection slicing from upper-center (55%) down-left (45%) with subtle #BCBCBE top-edge glint. Zero icons. Across the upper-middle third, one clean evenly spaced row of condensed uppercase labels: glowing warm amber-gold "HOME" (#FDD49A) followed by pale silver-grey "PROGRAMS", "TRAINERS", "PLANS", "GALLERY", "CONTACT". Across the lower third edge-to-edge: a glowing amber-orange EKG heart-rate waveform (#FAD9A5 white-hot core, #F9A97A orange bloom) with a short dim left baseline, small P-wave, minor Q-dip, sharp tall R-wave spike positioned directly beneath "HOME", deep S-dip, rounded T-wave, then transitioning into a straight thin glowing horizontal laser line fading smoothly toward the right edge, casting soft orange reflection on the lower glass rim.
```
