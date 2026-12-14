---
name: "ILPAK RE:LIVE 2026"
description: "Monochrome green phosphor CRT terminal and 1990s desktop UI design system for the ILPAK RE:LIVE 2026 year-end reunion festival."
---

## Overview

ILPAK RE:LIVE 2026 is an online year-end reunion party for a high school class, styled as an original retro-digital music festival. The visual identity combines a monochrome green phosphor CRT terminal with 1990s desktop windowing. The tone is serious festival branding with understated internet humor, generous negative space, and crisp hierarchy—never a busy collage.

## Colors

Strictly green-only monochrome palette. No non-green hues, no neutral grays, and no pure `#000000`.

- **Primary (`#70FF9D`):** Bright phosphor green for the main accent, date headline, active progress segments, and the solid notice banner. Paired with `#030E0A` (`on-primary`) for high-contrast black-on-green text.
- **Surface (`#030E0A`):** Deep phosphor-tinted black page background with a subtle `#123921` radial glow behind the center.
- **Window & CRT Surfaces (`#071D10`, `#10351D`, `#103924`):** Flat stepped green shades for OS window bodies, CRT screen glass, and 16-bit pixel hardware shading.
- **Borders & Title Bars (`#65AD79`, `#38754D`):** Crisp 1px/2px window borders, title bars, file icon outlines, corner brackets, and perspective wireframe grid lines.
- **Text (`#D5FFE0`, `#91C7A0`):** Pale phosphor `#D5FFE0` for slogans, footer, and terminal output; `#91C7A0` for secondary labels, subtitles, and file names.

```yaml
colors:
  primary: "#70FF9D"
  on-primary: "#030E0A"
  surface: "#030E0A"
  on-surface: "#D5FFE0"
  on-surface-variant: "#91C7A0"
  surface-container: "#071D10"
  on-surface-container: "#D5FFE0"
  surface-container-low: "#10351D"
  surface-container-high: "#103924"
  surface-glow: "#123921"
  outline: "#65AD79"
  outline-variant: "#38754D"
  titlebar: "#65AD79"
  on-titlebar: "#030E0A"
```

## Typography

Two Google Fonts monospaced families: **IBM Plex Mono** for all UI, terminal, window, icon, slogan, and footer text; **Space Mono** (Bold 700) exclusively for the date headline, time/venue line, and notice banner.

```yaml
typography:
  display-lg:
    fontFamily: "Space Mono"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: 1px
  display-lg-mobile:
    fontFamily: "Space Mono"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: 0.5px
  headline-md:
    fontFamily: "Space Mono"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 1.5px
  headline-md-mobile:
    fontFamily: "Space Mono"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 1px
  banner-lg:
    fontFamily: "Space Mono"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 3px
  banner-lg-mobile:
    fontFamily: "Space Mono"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 2px
  title-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 3px
  body-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.5px
  body-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.5px
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

Single centered column on mobile (`390px` viewport, `16px` horizontal margins) and a centered `1080px` container on desktop (`1280px` viewport) with generous vertical breathing room. All spacing follows a 4px/8px pixel grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 16px
```

## Elevation & Depth

Completely flat 16-bit pixel shading and crisp 1px/2px solid borders. No drop shadows, no box shadows, no blur or glassmorphism, and no blurry neon glow. Depth is conveyed strictly through stepped green surface tones (`#030E0A` -> `#071D10` -> `#10351D` -> `#103924`) and overlapping window layering on desktop.

## Shapes

Strictly square corners (`0px` radius) everywhere—windows, title bars, checkboxes, progress bar segments, banners, and pixel hardware.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  sm: 0px
  md: 0px
  lg: 0px
```

## Motion & Micro-interaction

Static, crisp retro-digital presentation. No decorative looping animations, no glitch effects, and no layout-shifting transitions.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: steps(2, end)
```

## Voice & Content Strategy

All copy is uppercase monospaced system/festival terminology (`ILPAK PRESENTS`, `TEASER_01 // REBOOT`, `BEYOND THE GROUP CHAT`, `YEAR-END REUNION FESTIVAL`, `NO GRADUATION FROM ILPAK.`). Copy is exact, terse, and never embellished with invented schedules, lineups, or marketing fluff.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Banner** → `@components/banner.html` — `banner-info`, `banner-with-action`, `banner-dismissible`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
