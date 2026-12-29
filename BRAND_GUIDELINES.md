# YV Orbit: brand guidelines (logo and colour)

Version 2026-12-29 ("Icy Blue"). Replaces the 2026-12-17 Midnight Navy version.
These rules apply to yvorbit.com, every YV Orbit tool (existing and future), every report, reel and post.

## 1. Logo

### Wireframe Hidden YV (final, 17 Dec 2026)
* **Symbol:** the Hidden YV (pointed V seated into a V-notched stem) drawn as an **outline only**. Never filled.
* **Signature triangle:** solid, points down, sits in the top notch of the V. Sunflower in colour versions.
* **Wordmark:** "YV ORBIT" in custom-drawn geometric capitals with wide tracking. Vector artwork, never typed in a font.
* **Symbol geometry** (SVG, viewBox `28 20 144 160`):
  `M32 24H69.3L100 75.2L130.7 24H168L100 137.3Z` + `M84 126.7L100 153.3L116 126.7V176H84Z`, triangle `M80.5 24H119.5L100 56.6Z`.

### Line weight
| Version | Outline weight (symbol units) | Use |
|---|---|---|
| Master | 2.6 – 3.4 | 200 px and larger: website hero, reels, covers, OG image |
| Small-size | 5 – 7 | Favicon, DP, app icon, header lockup, 24 – 128 px |

### Colour mapping
| Element | On Icy Blue (primary) | On Midnight Ink (panels, reel shots) |
|---|---|---|
| Background | Icy Blue `#D4E9F5` | Midnight Ink `#0B1B36` |
| Symbol outline, wordmark | Midnight Ink `#0B1B36` | Frost `#EDF6FC` |
| Signature triangle | Deep Sunflower `#F2B300` | Sunflower `#FFC93C` |

Pure white (`#FFFFFF`) is never used.

### Files (`assets/brand/`)
| File | Use |
|---|---|
| `yv-orbit-logo.svg` | Horizontal lockup (symbol + wordmark) |
| `yv-orbit-symbol.svg`, `yv-symbol.svg` | Symbol alone, transparent background |
| `favicon.svg/.ico`, `favicon-192/512.png`, `apple-touch-icon.png` | Small-size icon on Icy Blue |
| `yv-holo-symbol.svg` | Icon on Icy Blue, used as image placeholder |
| `og-image-2026.jpg` | 1200 × 630 share image |

### Don'ts
No fill inside the outline, no glow or shadow behind the logo, no circle or ring around it, no stretching or rotating, no recolouring the triangle.

## 2. Colour palette (60-30-10)
| Share | Token | Hex | Role |
|---|---|---|---|
| 60% | Icy Blue | `#D4E9F5` | Page / reel / post background |
| | Icy Deep | `#C3DDED` | Alternate section, footer |
| | Frost | `#EDF6FC` | Cards, panels, inputs |
| | Ice Line | `#A3C4DA` | Borders, hairlines, grid |
| 30% | Midnight Ink | `#0B1B36` | Headlines, body text, logo, dark panels |
| | Slate | `#35506F` | Secondary text, labels, chart axes |
| 10% | Sunflower | `#FFC93C` | Highlight bar under one headline word, primary button |
| | Sunflower Line | `#C98A00` | Thin accent strokes on ice |

Sunflower is never a text colour on ice (too little contrast). Text on Sunflower is always Midnight Ink.
The CSS variables are in `assets/yv-orbit-tokens.css`.

## 3. Typography
Archivo ExtraBold (800, tracking -4%) for headings, Inter for body and UI text, IBM Plex Mono for numbers, data and micro labels. The wordmark is artwork and is never set in a font.

## 4. Functional state colours (data only, never decoration)
| State | On ice | On ink |
|---|---|---|
| Profit / pass / KEEP | `#0B6B46` | `#5BE0A3` |
| Loss / fail / REJECT | `#B3261E` | `#FF9A93` |
| Warning / REVIEW | `#8A4B00` | `#F0A35E` |

## 6. Motion (website)
| Effect | Where | Rule |
|---|---|---|
| Count-up | Hero stats, result cards | Once, when first visible |
| Line draw + dot pop | PF chart in Results | Sunflower line, gain/loss dots |
| Stamp | Tower verdict tags | Real verdicts only (KEEP / REVIEW / REJECT / ERROR) |
| Split-flap board | EA Library | Built from the library table; full table stays one click away |
| Exploded view | Tools: the Tower | Scroll-driven, 7 tool floors + Tower Autopilot cap |
| Opening sequence | Home, once per visit | 2.9 s, skippable; dark scenes grouped, then light, so it never strobes |
| Contour field | Every page background | Slow drift, leans to the pointer |
| Word reel | Home, before Tower runs | Scroll-driven |

One main effect per section. Visitors with "reduce motion" see the final state with no animation.

## 7. Images and evidence
* **Redrawn report cards, Tower reports and tool screenshots** should move to the Icy Blue theme when they are next redrawn.
* **Raw broker or MT5 screenshots** are evidence. Never recolour, retouch or re-brand them.
* **`assets/evidence/original/`** holds the source images and stays untouched.

## 8. Adding a new tool or page
1. Import `assets/yv-orbit-tokens.css` (web) or copy the hex values from this file (desktop / MQL5).
2. Put the horizontal lockup top-left at 28 – 34 px height. Use the symbol alone when space is tight.
3. Icy Blue background, Frost panels, Midnight Ink text, Slate labels, Sunflower for one accent.
4. Exactly one main action uses the black round button with an off-white forward/play icon.
