# Stitch prompts — ILPAK RE:LIVE 2026 event page

Paste prompt 1 first (mobile). After it looks right, paste prompt 2 in the same project (desktop).
Attach `reference.png` to prompt 1. Importing `DESIGN.md` into the project first is optional: prompt 1 already carries its colors and fonts.

---

## Prompt 1 — Mobile screen (390px wide)

```text
Design a single-page event information web page for "ILPAK RE:LIVE 2026", an online year-end reunion party of a high school class, shown on a 390px-wide phone. Follow the imported DESIGN.md strictly and use the attached poster as the visual reference for the pixel lettering, the CRT monitor, the windows, the background grid and the color balance. The attached poster is a 4:5 teaser; turn it into a scrolling mobile web page, not a poster.

Style: original retro-digital music festival branding, monochrome green phosphor CRT terminal and 1990s desktop UI. Serious festival look with understated internet humor. Generous negative space, clear hierarchy, never a busy collage. Green only: #030E0A, #103924, #123921, #071D10, #10351D, #70FF9D, #38754D, #65AD79, #91C7A0, #D5FFE0. Page background #030E0A with a #123921 radial glow; main accent #70FF9D; slogan and footer #D5FFE0; secondary labels #91C7A0; window bodies #071D10 with #65AD79 borders and title bars. Fonts: IBM Plex Mono for all text, except Space Mono Bold for the date, the time and venue line and the banner. Square corners, flat pixel shading, no shadows.

Use exactly this text, in this order, in one centered column with 16px side margins. Do not change spelling, capitalization, underscores or punctuation, and do not add any other text.

1. Header row: "ILPAK PRESENTS" left, "TEASER_01 // REBOOT" right, thin green line below.
2. Slogan: "BEYOND THE GROUP CHAT"
3. Event wordmark, large bold 8-bit square-pixel lettering in three centered lines: "ILPAK" / "RE:LIVE" / "2026" (2026 smaller and pale). Copy the lettering from the reference poster; it will be replaced by an SVG, so keep it as one block about 2:1 in proportion.
4. Subtitle: "YEAR-END REUNION FESTIVAL"
5. A standalone front-facing 16-bit pixel-art CRT monitor with a separate keyboard, full column width. On its dark green screen:
   "ILPAK_OS v2026.12"
   "> SYSTEM REBOOT..."
   "> MOUNTING 2026 ARCHIVE..."
   "> BRAINROT.DAT: LOADED"
   "> POLITICAL_FILTER: DISABLED"
   "> SANITY_CHECK: FAILED"
   "RESTORING ANNUAL LORE..."
   a 10-segment progress bar with 7 segments filled, then "70%"
6. Two small retro OS windows side by side under the CRT, slightly offset in height:
   Window "2026_ARCHIVE" with "×": checkbox rows "RAMGAK_ERR.LOG", "DR_HASHUM.PHD", "ROOT_NOMAT.EXE", then small "3 FILES // RESTRICTED".
   Window "LINEUP.EXE" with "×": large "[???]", then "ACCESS LOCKED".
7. A loose grid of small outline file icons with labels: "dfs.exe", "NCMBAE.DAT", "JEUNGKAL.SYS", "OSHI_LIST.JSON", "GRADUATION_DENIED.LOG", "XX_MIN_LATER.LOL", and "CHIIKAWA.BMP" with a tiny pale pixel creature icon instead of a file icon. One small pixel mouse pointer nearby.
8. Date block, the most prominent text after the wordmark:
   "2026.12.27 SUN" (bold, at least 36px)
   "19:00 KST // ONLINE ON DISCORD" (bold, at least 18px)
   "INVITE LINK: CHECK THE GROUP CHAT" (small, at least 16px)
9. A solid bright green rectangular banner with black text: "MORE INFO COMING SOON". It is a notice, not a button.
10. Footer: "NO GRADUATION FROM ILPAK."

Background: almost black with a soft dark green radial glow, sparse tiny pixel dots, and a subtle perspective wireframe floor grid behind the date block. Thin corner brackets at the four corners of the screen.

Do not include: navigation bars, menus, hamburger icons, buttons, links, forms, social icons, photos, stock images, avatars, extra headings, invented artists, lineups, prices or schedules, any non-green color, chrome or 3D renders, large anime characters, glitch effects, stains, blurry glow, a giant CRT bezel around the whole page. No horizontal scrolling.
```

---

## Prompt 2 — Desktop screen (1280px wide)

```text
Using the same design and the exact same text as the mobile screen, create the desktop version of the page at 1280px wide. Keep every string identical and add nothing.

Center all content in a 1080px container and recreate the composition of the attached reference poster:
- Header row across the top, then the slogan, the large pixel wordmark and the subtitle, centered.
- The CRT monitor and keyboard stand alone in the middle as an independent object, about 600px wide.
- The "2026_ARCHIVE" window overlaps the lower-left edge of the CRT; the "LINEUP.EXE" window sits lower on the right side, overlapping the CRT's right edge. The two windows are asymmetric.
- Desktop file icons are scattered along the left and right sides of the CRT, as in the reference: "dfs.exe", "XX_MIN_LATER.LOL" and "CHIIKAWA.BMP" on the left; "NCMBAE.DAT", "JEUNGKAL.SYS", "OSHI_LIST.JSON" and "GRADUATION_DENIED.LOG" on the right. The pixel pointer sits at the lower right of the CRT.
- Below the CRT: "2026.12.27 SUN" very large (about 64px), then "19:00 KST // ONLINE ON DISCORD", then "INVITE LINK: CHECK THE GROUP CHAT", then the green "MORE INFO COMING SOON" banner about 640px wide, then the footer.
- The perspective floor grid starts at the CRT's base and spreads to the bottom of the page.

Same exclusions as before: no navigation, buttons, links, forms, photos, extra text or non-green colors. No horizontal scrolling.
```
