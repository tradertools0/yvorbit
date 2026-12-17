# YV Orbit: brand guidelines (logo and colour)

Version 2026-12-17 ("Midnight Navy", Palette B). Replaces the 2026-12-12 Deep Petrol / Ion Cyan version.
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
| Element | On dark (primary) | On light |
|---|---|---|
| Background | Midnight Navy `#0C1730` | Ice Paper `#F4F7FB` |
| Symbol outline | Ice White `#E8EEF6` | Midnight Navy `#0C1730` |
| Signature triangle | Sunflower `#FFC93C` | Deep Sunflower `#F2B300` |
| Wordmark | Ice White `#E8EEF6` | Midnight Navy `#0C1730` |

Pure white (`#FFFFFF`) is never used.

### Files (`assets/brand/`)
| File | Use |
|---|---|
| `yv-orbit-logo.svg` | Horizontal lockup (symbol + wordmark) |
| `yv-orbit-symbol.svg`, `yv-symbol.svg` | Symbol alone, transparent background |
| `favicon.svg/.ico`, `favicon-192/512.png`, `apple-touch-icon.png` | Small-size icon on Midnight Navy |
| `yv-holo-symbol.svg` | Icon on Navy Surface, used as image placeholder |
| `og-image-2026.jpg` | 1200 × 630 share image |

### Don'ts
No fill inside the outline, no glow or shadow behind the logo, no circle or ring around it, no stretching or rotating, no recolouring the triangle.

## 2. Colour palette (60-30-10)
| Share | Token | Hex | Role |
|---|---|---|---|
| 60% | Midnight Navy | `#0C1730` | Page / reel / post background |
| | Navy Alt | `#101D3B` | Alternate section background |
| | Navy Surface | `#16244A` | Cards, panels, inputs |
| | Navy Line | `#24365F` | Borders, hairlines, grid |
| 30% | Powder Blue | `#9DB4D6` | Secondary text, labels, chart axes |
| | Ice White | `#E8EEF6` | Headlines, body text, logo |
| 10% | Sunflower | `#FFC93C` | One accent per screen |
| | Deep Sunflower | `#F2B300` | Accent on light backgrounds (shapes only) |
| | Ice Paper | `#F4F7FB` | Light theme / print background |

**Sunflower goes only on:** one headline word, the single key number, the signature triangle, the primary button, the black ▶ button's hover ring, line-draw strokes (equity / PF lines), the active nav marker.
Text on Sunflower is always Midnight Navy.

The CSS variables are in `assets/yv-orbit-tokens.css`. Tools in other frameworks (Tkinter, MQL5 dashboards) copy the hex values from this table.

## 3. Typography
Sora for headings, Inter for body and UI text, IBM Plex Mono for numbers and data. The wordmark is artwork and is never set in a font.

## 4. Supporting UI shades
| Use | Hex |
|---|---|
| Deeper background (footers, board panels) | `#091226`, `#070F20` |
| Raised surface / hover | `#1D2E5A` |
| Input field | `#111E3E` |
| Faint text on dark | `#8299BD` |
| Steel (disabled, dividers) | `#6F84A8` |
| Accent hover | `#FFD86B` |

## 5. Functional state colours (data only, never decoration)
| State | Hex |
|---|---|
| Profit / pass / KEEP | `#5BE0A3` |
| Loss / fail / REJECT | `#FF8080` |
| Warning / REVIEW | `#F0A35E` |

## 6. Motion (website)
| Effect | Where | Rule |
|---|---|---|
| Count-up | Hero stats, result cards | Once, when first visible |
| Line draw + dot pop | PF chart in Results | Sunflower line, gain/loss dots |
| Stamp | Tower verdict tags | Real verdicts only (KEEP / REVIEW / REJECT / ERROR) |
| Split-flap board | EA Library | Built from the library table; full table stays one click away |
| Exploded view | Tools: the Tower | Scroll-driven, 7 tool floors + Tower Autopilot cap |

One main effect per section. Visitors with "reduce motion" see the final state with no animation.

## 7. Images and evidence
* **Redrawn report cards, Tower reports and tool screenshots** should move to the Midnight Navy theme when they are next redrawn.
* **Raw broker or MT5 screenshots** are evidence. Never recolour, retouch or re-brand them.
* **`assets/evidence/original/`** holds the source images and stays untouched.

## 8. Adding a new tool or page
1. Import `assets/yv-orbit-tokens.css` (web) or copy the hex values from this file (desktop / MQL5).
2. Put the horizontal lockup top-left at 28 – 34 px height. Use the symbol alone when space is tight.
3. Midnight Navy background, Navy Surface panels, Ice White text, Powder Blue labels, Sunflower for one accent.
4. Exactly one main action uses the black round button with an off-white forward/play icon.
