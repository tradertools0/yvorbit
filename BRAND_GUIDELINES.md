# YV Orbit: brand guidelines (logo and colour)

Version 2026-12-12. These rules apply to yvorbit.com, every YV Orbit tool (existing and future), every report and every result screen.

## 1. Logo

### Master geometry (locked)
The Hidden YV monogram and the YV ORBIT wordmark are rebuilt as vectors from the final approved master reference. Do not redraw, re-space, re-type or reinterpret them. Always use the files in `svg/`.

* **Monogram:** the pointed Y/V body with a stem, plus a separate left bar with a narrow gap between the bar and the stem.
* **Signature triangle:** points down, sits in the top notch and is always Ion Cyan in colour versions.
* **Wordmark:** "YV ORBIT" in custom-drawn geometric capitals with wide tracking. It is vector artwork, never typed in a font.

### Colour mapping
| Element | On dark (primary) | On light |
|---|---|---|
| Background | Deep Petrol `#102A32` | Cloud White `#F4F7F7` |
| Monogram | Titanium `#EAF1F2` | Deep Petrol `#102A32` |
| Signature triangle | Ion Cyan `#00C2D1` | Ion Cyan `#00C2D1` |
| Wordmark | Titanium `#EAF1F2` | Deep Petrol `#102A32` |

Pure white (`#FFFFFF`) is never used. The old burgundy triangle and the old green backgrounds are retired.

### Variants
| File | Use |
|---|---|
| `yv-orbit-lockup-stacked-*` | Primary lockup: splash screens, About pages, reports, social posts |
| `yv-orbit-lockup-horizontal-*` | Website header, tool title bars, report headers |
| `yv-orbit-symbol-*` | Small spaces, watermarks, the corner logo in tool windows |
| `yv-orbit-app-icon-dark / light / surface` | App and EXE icons, profile pictures. Use `surface` when the icon sits on a Deep Petrol page |
| `yv-orbit-icon-square-dark` | Full-bleed square for platforms that apply their own mask (Apple touch icon, Android) |
| `*-mono-titanium / *-mono-petrol` | One-colour use only: embossing, single-ink print, overlays on photos |
| `web/` | Ready-made `favicon.ico/.svg`, `favicon-192/512`, `apple-touch-icon`, `og-image-2026` and `yv-symbol.svg` for the site |

### Clear space and minimum size
* **Clear space:** keep at least the height of the signature triangle empty on every side of the logo.
* **Minimum width:** symbol 24 px, horizontal lockup 160 px, stacked lockup 120 px. Below 24 px, use the favicon file.
* **Don'ts:** do not stretch, rotate, outline, add glows or shadows, recolour the triangle, or place the logo on busy backgrounds without a Deep Petrol panel behind it.

## 2. Colour palette
| Token | Hex | Role |
|---|---|---|
| Deep Petrol | `#102A32` | Primary background |
| Petrol Surface | `#1D3942` | Cards, panels, inputs |
| Ion Cyan | `#00C2D1` | Accent, active tab, focus, key numbers. Use sparingly |
| Titanium White | `#EAF1F2` | Logo, headings, primary text on dark |
| Steel Slate | `#657780` | Secondary text, dividers, disabled states |
| Cloud White | `#F4F7F7` | Light theme background |

The CSS variables are in `yv-orbit-tokens.css`. Tools written in other frameworks (Tkinter, MQL5 dashboards) must copy these exact hex values from this table.

## 3. Typography
Sora for headings, Inter for body and UI text, IBM Plex Mono for numbers and data. The wordmark is artwork and is never set in a font.

## 4. Supporting UI shades (derived, website and tools)
These are tints of the core palette, used only where the six core colours can't do the job.

| Use | Hex |
|---|---|
| Deeper background (page bottom, footers) | `#0C222A`, `#08181E` |
| Raised surface / hover | `#234550` |
| Input field | `#16323B` |
| Hairline border | `#2C4C56` or Steel Slate at 38% alpha |
| Muted body text on dark | `#A9BBC1` |
| Faint text on dark (Steel Slate is too low-contrast for small text) | `#8396A0` |
| Accent hover | `#7FE3EB` |

## 5. Functional state colours
Trading results keep their meaning on every screen, in every tool. These colours are not brand colours, so never use them for decoration.

| State | Hex |
|---|---|
| Profit / pass | `#9BD3A9` |
| Loss / fail / reject | `#EE9A8E` |
| Warning | `#E9C98B` |

## 6. Images and evidence
* **Redrawn report cards, Tower reports and tool screenshots** must use the Deep Petrol theme and the new logo.
* **Raw broker or MT5 screenshots** are evidence. Never recolour, retouch or re-brand them. Show them as captured, and put any branding only in the frame around them.
* **The `assets/evidence/original/` folder** holds the source images and stays untouched.

## 7. Adding a new tool or page
1. Import `assets/yv-orbit-tokens.css` (web) or copy the hex values from this file (desktop / MQL5).
2. Put the horizontal lockup top-left at 28–34 px height. Use the symbol alone when space is tight.
3. Use Deep Petrol for the background, Petrol Surface for panels, Titanium for text and Ion Cyan for one primary action and the active state.
4. Exactly one main action uses the black round button with an off-white forward/play icon.
