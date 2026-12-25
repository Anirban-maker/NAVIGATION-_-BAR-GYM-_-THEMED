# 05. Weight Stack Pin Selector — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 3, Left (`x: 30..636, y: 798..1134` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 798..1134` (`607 × 337 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `05.` (`#E3B886`) + space + `WEIGHT STACK PIN SELECTOR` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `05.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Cast-Iron Plates** | `#3A3D40`–`#1D2022` | Matte textured horizontal weight-stack plates |
| **Chrome Guide Rods** | `#808283`–`#E0E4E8` | Twin polished horizontal selector rails |
| **Active `HOME` Glow** | `#FAF1A1` | Glowing yellow-white house icon and label |
| **Selector Pin Yellow** | `#F4C028` | Round-headed magnetic selector pin inserted into `HOME` |
| **Dashed Axis Line** | `#C8A24A` | Faint horizontal dotted centerline connecting all 6 pin holes |
| **Callout Overlay** | `#E0E2E5` | Thin technical leader lines and uppercase blueprint captions |

## 3. Physical Object & Mechanical Hardware

- **Horizontal Stack:** **6 equal vertical matte cast-iron rectangular weight plates** stacked horizontally side by side (like a selectorized machine stack rotated 90°), with chamfered edges and slight grain/wear marks.
- **End Brackets:** Heavy matte-black flanged steel wall/frame brackets on both left and right sides, gusseted with silver corner bolts.
- **Guide Rods & Cable:**
  - Two bright **cylindrical chrome guide rods** spanning horizontally through top and bottom bushings between the brackets and the outer stack plates.
  - One horizontal braided **steel tension cable** running from the right end of the stack into a small pulley hub mounted on the right steel end bracket.
- **Pin Holes & Dashed Axis:** Centered circular dark recessed pin holes run horizontally across the middle-lower face of all 6 plates, connected by a subtle **horizontal dashed amber-gold centerline**.
- **Active Yellow Selector Pin & Lanyard:** A **bright yellow round-headed selector pin (`#F4C028`)** is plugged straight into Block 1 (`HOME`). A thin **braided-steel wire lanyard** drops smoothly in a U-loop from the pin head up to a small anchor ring on the left steel end bracket.

## 4. Navigation Items & States

Placed on the upper half of each iron plate face, **icon above uppercase label**:

| # | Clean Label | Literal Source Text | Icon | Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | `HOME` | Solid house silhouette | Active — glowing `#FAF1A1` + yellow pin inserted |
| 2 | `PROGRAMS` | `PRODRAMS` (artifact) | **Horizontal barbell/dumbbell** *(replaces calendar)* | Inactive — pale silver-grey `#D0D4D8` |
| 3 | `TRAINERS` | `TRAINERS` | Two overlapping person busts | Inactive — pale silver-grey |
| 4 | `PLANS` | `PLANS` | Clipboard with checklist lines | Inactive — pale silver-grey |
| 5 | `GALLERY` | `GALLERY` | Double stacked photo frames | Inactive — pale silver-grey |
| 6 | `CONTACT` | `CONTACT` | Closed envelope | Inactive — pale silver-grey |

## 5. Technical Blueprint Callout Labels

Thin crisp white leader lines (`~1 px`, `#E0E2E5`) with tiny uppercase sans-serif two-line labels:

| Position | Target | Literal Source Text | Clean Production Text |
| --- | --- | --- | --- |
| **Top-center** | Block 2 (`PROGRAMS`) pin hole | `SELECTOR PIN HOLES` / `(CENTEPED FLONG PULLEY ANS)` | `SELECTOR PIN HOLES` / `(CENTERED ALONG PULLEY AXIS)` |
| **Bottom-left** | Yellow pin in Block 1 (`HOME`) | `SELECTOR PIN` / `(INSEPITED IHTO NOMG)` | `SELECTOR PIN` / `(INSERTED INTO HOME)` |
| **Bottom-right** | Right bracket pulley hub | `CENTRAL PULLEY ASSEMBLY` / `(CENTERED NNS)` | `CENTRAL PULLEY ASSEMBLY` / `(CENTERED AXIS)` |

## 6. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x337px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "05." in warm gold (#E3B886) followed by "WEIGHT STACK PIN SELECTOR" in bold white uppercase sans-serif. Centered below: realistic technical product render of 6 matte speckled cast-iron weight-stack plates (#3A3D40) lined horizontally side by side between two heavy black flanged steel end brackets bolted to side plates. Two horizontal polished chrome guide rods (#808283 to bright silver highlight) connect the brackets at upper and lower axes; a taut braided steel cable runs to a small central pulley assembly on the right bracket. Centered across all 6 blocks: dark circular recessed selector pin holes linked by a faint horizontal dashed gold centerline (#C8A24A). A bright yellow round-headed selector pin (#F4C028) is inserted into Block 1 with a thin drooping steel wire lanyard looping to the left bracket ring. Upper half of each plate shows icon above uppercase text: Block 1 glowing yellow-white house + "HOME" (#FAF1A1), Blocks 2-6 silver-grey: horizontal barbell + "PROGRAMS", two people + "TRAINERS", clipboard + "PLANS", double photo frames + "GALLERY", envelope + "CONTACT". Three crisp thin white engineering callout leader lines: top pointing to Block 2 hole labeled "SELECTOR PIN HOLES (CENTERED ALONG PULLEY AXIS)", bottom-left pointing to yellow pin labeled "SELECTOR PIN (INSERTED INTO HOME)", bottom-right pointing to right pulley labeled "CENTRAL PULLEY ASSEMBLY (CENTERED AXIS)".
```
