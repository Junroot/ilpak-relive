---
version: alpha
name: ILPAK RE:LIVE 2026
description: Retro digital / CRT archive festival identity for the ILPAK high school reunion year-end party. Monochrome green only.
colors:
  primary: "#70FF9D"
  on-primary: "#030E0A"
  background: "#030E0A"
  on-background: "#D5FFE0"
  surface: "#103924"
  surface-ambient: "#123921"
  surface-window: "#071D10"
  surface-screen: "#10351D"
  on-surface: "#D5FFE0"
  on-surface-variant: "#91C7A0"
  outline: "#65AD79"
  outline-variant: "#38754D"
  grid-line: "#245437"
  progress-empty: "#31573B"
  hardware: "#38754D"
  hardware-light: "#91C7A0"
typography:
  header-label:
    fontFamily: IBM Plex Mono
    fontSize: 20px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: 0em
  slogan:
    fontFamily: IBM Plex Mono
    fontSize: 30px
    fontWeight: "700"
    lineHeight: 38px
    letterSpacing: 0.07em
  subtitle:
    fontFamily: IBM Plex Mono
    fontSize: 20px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: 0.15em
  terminal:
    fontFamily: IBM Plex Mono
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 23px
    letterSpacing: 0em
  window-title:
    fontFamily: IBM Plex Mono
    fontSize: 15px
    fontWeight: "700"
    lineHeight: 20px
    letterSpacing: 0em
  window-body:
    fontFamily: IBM Plex Mono
    fontSize: 15px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: 0em
  file-label:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
    letterSpacing: 0em
  date-display:
    fontFamily: Space Mono
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 72px
    letterSpacing: 0em
  event-info:
    fontFamily: Space Mono
    fontSize: 26px
    fontWeight: "700"
    lineHeight: 34px
    letterSpacing: 0.02em
  cta:
    fontFamily: Space Mono
    fontSize: 30px
    fontWeight: "700"
    lineHeight: 38px
    letterSpacing: 0em
  footer:
    fontFamily: IBM Plex Mono
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: 0.08em
rounded:
  none: 0px
spacing:
  unit: 8px
  margin-mobile: 16px
  margin-desktop: 54px
  container-max: 1080px
  section-gap: 48px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
  header-bar:
    textColor: "{colors.primary}"
    typography: "{typography.header-label}"
  slogan-text:
    textColor: "{colors.on-surface}"
    typography: "{typography.slogan}"
  subtitle-text:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.subtitle}"
  crt-screen:
    backgroundColor: "{colors.surface-screen}"
    textColor: "{colors.primary}"
    typography: "{typography.terminal}"
    rounded: "{rounded.none}"
  window:
    backgroundColor: "{colors.surface-window}"
    textColor: "{colors.on-surface}"
    typography: "{typography.window-body}"
    rounded: "{rounded.none}"
    padding: 12px
  window-titlebar:
    backgroundColor: "{colors.outline}"
    textColor: "{colors.on-primary}"
    typography: "{typography.window-title}"
    rounded: "{rounded.none}"
    height: 26px
  desktop-file:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.file-label}"
  date-block:
    textColor: "{colors.primary}"
    typography: "{typography.date-display}"
  event-info-line:
    textColor: "{colors.on-surface}"
    typography: "{typography.event-info}"
  cta-banner:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    padding: 16px
  footer-text:
    textColor: "{colors.on-surface}"
    typography: "{typography.footer}"
  surface-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  ambient-glow:
    backgroundColor: "{colors.surface-ambient}"
  grid-floor:
    backgroundColor: "{colors.grid-line}"
  progress-bar:
    backgroundColor: "{colors.primary}"
  progress-bar-empty:
    backgroundColor: "{colors.progress-empty}"
  crt-hardware:
    backgroundColor: "{colors.hardware}"
    textColor: "{colors.hardware-light}"
  divider:
    backgroundColor: "{colors.outline-variant}"
---

## Brand & Style

ILPAK RE:LIVE frames a high school class's year-end reunion as an old server rebooting and restoring its archive, styled like an independent retro-digital music festival. Outside it is a serious festival; inside it is the class group chat's internet memes. Keep the balance at about 85% seriousness, 15% humor.

Keywords: monochrome green, 8-bit bitmap lettering, 16-bit pixel art, CRT terminal, vintage desktop UI, archive recovery, cyberspace perspective grid, subtle scanlines, restrained visual density.

## Colors

Green only. No other hue appears anywhere: no purple, pink, blue, red, chrome or neutral grey.

- **Background (#030E0A, System Black):** about 55% of the page. Nearly black with a green cast.
- **Surface (#103924, Dark Forest) and Ambient (#123921):** about 20%. A soft radial glow from the center of the page toward the black edges.
- **Primary (#70FF9D, Phosphor Green):** about 15%. Event name, date, terminal text, the call-to-action banner.
- **Outline variant / hardware (#38754D, Pixel Green):** about 7%. Divider lines, CRT body, sparse background pixel dots.
- **On-surface (#D5FFE0, Terminal White):** about 3%. Slogan, footer, file names in windows.
- **On-surface variant (#91C7A0):** secondary labels such as the subtitle and desktop file names.

Keep glow around letters minimal so the screen never looks washed out.

## Typography

- **Event wordmark:** custom lettering on a bold 5×7 pixel grid, three centered lines `ILPAK` / `RE:LIVE` / `2026`. `ILPAK` and `RE:LIVE` are Phosphor Green squares; `2026` is smaller, in Terminal White. It is drawn with shapes, not a font, and is supplied as an SVG in implementation.
- **IBM Plex Mono:** slogan, header, subtitle, terminal, windows, file names, footer. Uppercase with wide letter spacing for the slogan and subtitle.
- **Space Mono Bold:** the date, the time and venue line, and the call-to-action banner.
- English only. Preserve every supplied string exactly, including underscores, dots and capitalization.

## Layout & Spacing

Priority of information: event name > date, time and venue > slogan > announcement > small logs and memes. Generous negative space; never a busy collage.

- **Mobile (360–430px wide), the primary layout:** one centered column with 16px side margins, in this order: header row, slogan, wordmark, subtitle, CRT with keyboard, the two windows, desktop file icons, date block, announcement banner, footer. On mobile the date is at least 36px, the time and venue line at least 18px, and no text the guest must read is under 16px. No horizontal scrolling.
- **Desktop (900px and wider):** a 4:5 poster composition centered in a 1080px container. The CRT stands alone in the middle; the archive window overlaps its lower left and the lineup window sits lower on the right, asymmetrically. Desktop file icons are scattered along both sides.
- Thin corner brackets in the four corners of the viewport; a perspective wireframe floor grid behind the lower part of the page; sparse 2px pixel dots in the background.

## Elevation & Depth

Flat. No drop shadows, no blur, no glassmorphism. Depth comes only from the perspective floor grid and the stepped pixel silhouette of the CRT. Optional fine scanlines inside the CRT screen only.

## Shapes

Square corners everywhere (0px radius). Stepped, chunky 16-bit pixel silhouettes for the CRT, keyboard, file icons and cursor. Windows are thin-bordered rectangles with a solid title bar and a `×` on the right.

## Motion & Micro-interaction

Motion lives in two places. The backdrop loops calmly: the floor rows glide toward the viewer and the dots drift up. The main CRT boots once when the page opens: the screen powers on from a thin line, the terminal lines type out with a caret, the progress segments fill to seven and `70%` appears. After that a block cursor blinks after `70%`, the activity LED flickers like a disk light and a faint bright band rolls down inside the screen. Nothing blinks more than three times per second, and heavy glitch effects stay out. All motion stops under reduced-motion settings, which show the finished screen at once.

## Voice & Content Strategy

Only confirmed copy appears. Do not invent lineups, artists, prices, schedules, buttons or extra slogans. The humor lives in the terminal logs and file names, which are fixed copy.

## Components

- **Header bar:** `ILPAK PRESENTS` on the left, `TEASER_01 // REBOOT` on the right, a 2px Pixel Green line below.
- **CRT:** a standalone front-facing 16-bit pixel-art monitor with a separate keyboard and a small green power light. Dark green glass with terminal text and a 10-segment progress bar (7 filled) followed by `70%`. It is an object in the middle of the page, never a frame around the page. Supplied as an SVG in implementation.
- **Windows:** `2026_ARCHIVE` lists three files with small square checkboxes and ends with `3 FILES // RESTRICTED`. `LINEUP.EXE` shows a large `[???]` and `ACCESS LOCKED`.
- **Desktop files:** outline document icons with labels below; `CHIIKAWA.BMP` uses a tiny pixel creature icon instead.
- **Date block:** the date, the time and venue line, and a small invite note.
- **CTA banner:** a solid Phosphor Green rectangle with black text. It is a notice, not a button.

## Do's and Don'ts

- Do keep the CRT as a centered, independent object with clean flat pixel shading.
- Do keep the event name and date the largest, clearest things on the page.
- Don't add navigation bars, menus, buttons, forms, social icons, photos or stock images.
- Don't use chrome, purple, pink or any non-green hue.
- Don't use photorealistic or 3D computer renders, large anime characters, heavy glitch effects, stains or random brightness blotches.
- Don't frame the whole page with a giant CRT bezel.
- Don't reproduce third-party festival logos.
