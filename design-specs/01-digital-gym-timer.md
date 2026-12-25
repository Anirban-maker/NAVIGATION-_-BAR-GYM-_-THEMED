# 01. Digital Gym Timer / HIIT Clock — Pixel-Exact Design Spec

> **Source Reference:** [Navigation bar GymThemed.png](../Navigation%20bar%20GymThemed.png) — Row 1, Left (`x: 30..636, y: 15..347` on `1320 × 2348 px` sheet).

## 1. Frame & Container Geometry

| Property | Value |
| --- | --- |
| **Card Bounding Box** | `x = 30..636`, `y = 15..347` (`607 × 333 px`, `border-radius ≈ 24 px`) |
| **Outer Canvas Color** | `#12161A` matte dark slate |
| **Card Fill** | `#15191C` / `#161B1D` matte near-black charcoal |
| **Card Border** | `2–3 px` beveled hairline (`#262B30` outer, `#3F444A` top highlight) |
| **Card Drop Shadow** | Soft ambient shadow below card (`#0E0E13`) |
| **Title Header** | `01.` (`#E3B886`) + space + `DIGITAL GYM TIMER / HIIT CLOCK` (`#FFFFFF`), bold uppercase geometric sans-serif (`~26–28 px`), inset `~28 px` left, `~36 px` top. Separator is a **period** (`.`). |

## 2. Color Palette

| Token / Role | Exact Hex | Usage |
| --- | --- | --- |
| **Title Index Gold** | `#E3B886` | `01.` prefix |
| **Title White** | `#FFFFFF` | Card heading |
| **Housing Black** | `#121417`–`#1F2327` | Anodized matte-black aluminum enclosure and corner brackets |
| **Display Glass** | `#060708`–`#0C0E10` | Recessed glossy acrylic lens interior |
| **LED Unlit Ghost** | `#2A0B08`–`#380E0A` | Dim unlit background 7-segment outlines |
| **LED Red Glow** | `#A01C11` | Outer red bloom around lit segments |
| **LED Red Core** | `#EE5C48` | Bright lit red-orange 7-segment LED bars |
| **Active `HOME` Amber** | `#F8D074` | Active solid house icon + glowing `HOME` label |
| **Inactive Nav Red** | `#8D3731`–`#C44B3B` | Dim-glowing red text labels (`PROGRAMS`–`CONTACT`) |

## 3. Physical Object & Hardware Details

- **Enclosure:** Wall-mounted wide rectangular matte-black extruded aluminum HIIT interval clock centered horizontally in the lower two-thirds of the card.
- **Top Mounting Brackets:** Two trapezoidal matte-black ears rising from the top rail (positioned ~20% in from left edge and ~20% in from right edge), each fitted with a single centered recessed dark-silver hex socket screw.
- **Corner Protector Brackets:** Thick reinforced L-shaped corner caps at all four corners, each fastened with visible small dark-silver hex screws on top/bottom/side edges.
- **Side Hardware:** One small cylindrical matte-black BNC/power jack knob protruding horizontally from the lower-right side wall.
- **Display Lens:** Recessed glossy jet-black acrylic face with a sharp, subtle **diagonal specular glare plane** sweeping from upper-center-left downward to the left across the middle digits.
- **Lighting:** Soft overhead-front studio key light producing subtle specular edges along the top rail, mounting ears, and corner screws; grounded soft dark shadow underneath the clock body.

## 4. Seven-Segment LED Digit Layout

- **Three 4-digit groups (`MM:SS  MM:SS  MM:SS`)** arranged horizontally with equal inter-group spacing across the upper 65% of the glass face:
  - **Group 1 (Left):** Faint dim red ghosted left digit pair (`88`/`00`), glowing colon `:`, partially lit right pair (`00`/`80` glow).
  - **Group 2 (Center):** Dim ghosted `8` far left, bright glowing `0:00` across the remaining three digits (`#EE5C48`).
  - **Group 3 (Right):** Dim ghosted `88` on left, bright glowing `:00` on right.
- Unlit background segments remain faintly visible inside every digit slot so the panel reads unmistakably as real LED hardware.

## 5. Navigation Items & States

Placed in one horizontal row **inside the lower black glass bezel** directly beneath the 3 digit groups:

| # | Label | Alignment | Icon | Color / State |
| --- | --- | --- | --- | --- |
| 1 | `HOME` | Left under Group 1 | Solid pitched-roof house with door cutout | Active — glowing amber `#F8D074` |
| 2 | `PROGRAMS` | Right under Group 1 | None (text only) | Inactive — glowing dim red `#8D3731`–`#C44B3B` |
| 3 | `TRAINERS` | Left under Group 2 | None (text only) | Inactive — glowing dim red |
| 4 | `PLANS` | Right under Group 2 | None (text only) | Inactive — glowing dim red |
| 5 | `GALLERY` | Left under Group 3 | None (text only) | Inactive — glowing dim red |
| 6 | `CONTACT` | Right under Group 3 | None (text only) | Inactive — glowing dim red |

- **Typography:** Clean condensed uppercase geometric sans-serif, subtly backlit like silkscreened LED panel legends.

## 6. Copy-Paste AI Reproduction Prompt

```text
Dark UI showcase card (607x333px, #15191C fill, #262B30 beveled rounded border radius 24px) on #12161A background. Top-left header: "01." in warm gold (#E3B886) followed by "DIGITAL GYM TIMER / HIIT CLOCK" in bold white uppercase sans-serif. Centered below: photorealistic wall-mounted matte-black aluminum HIIT gym digital timer clock with two trapezoidal top mounting brackets with hex screws, reinforced corner caps with small screws, and a tiny cylindrical jack on the lower-right side. Recessed glossy black acrylic display with a subtle diagonal specular glare plane sweeping from upper-center down-left. Inside display: three 4-digit red 7-segment LED clock groups showing ghosted unlit dark-red segments (#2A0B08) and bright red-orange lit segments (#EE5C48 core, #A01C11 bloom): left group dim 88:00, center group dim 8 then bright 0:00, right group dim 88 then bright :00. Along the bottom edge inside the glass bezel, a single horizontal navigation row: solid amber house icon + glowing amber "HOME" (#F8D074), followed by red uppercase text-only labels "PROGRAMS", "TRAINERS", "PLANS", "GALLERY", "CONTACT" (#C44B3B), paired directly beneath the three timer groups. Soft studio overhead lighting, crisp contact shadow beneath clock.
```
