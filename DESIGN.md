---
name: Gate 7
description: A free basketball trading-card game for a circle of friends, dressed as a match-night ticket.
colors:
  navy-950: "#0a1224"
  navy-900: "#0f1a33"
  navy-850: "#14213d"
  navy-800: "#1a2a4d"
  navy-700: "#233862"
  navy-600: "#31497a"
  navy-400: "#6b80ad"
  navy-300: "#a9b6d3"
  stock-soccer: "#ff7a45"
  stock-hoops: "#f2b33d"
  stock-mixed: "#2e7d5b"
  paper: "#f7f7f2"
  paper-2: "#e8e6dc"
  ink: "#14213d"
  ink-soft: "#4a5878"
  stamp: "#ff5a5f"
  stamp-ink: "#c62828"
  rarity-common: "#cfc9b8"
  rarity-uncommon: "#b9c6da"
  rarity-rare: "#4f8cff"
  rarity-epic: "#9a6cff"
  rarity-legendary: "#f2b33d"
  rarity-mythic: "#ff5fd2"
  rarity-grail: "#5cf2c8"
typography:
  display:
    fontFamily: "Anybody, sans-serif"
    fontWeight: 800
    fontVariation: "'wdth' 122"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    fontVariation: "'wdth' 82"
    letterSpacing: "0.14em"
  engrave:
    fontFamily: "Bodoni Moda, serif"
    fontWeight: 700
  signature:
    fontFamily: "Mr Dafoe, cursive"
    fontWeight: 400
  seal:
    fontFamily: "Noto Serif TC, Source Han Serif TC, Noto Serif CJK TC, Songti TC, PMingLiU, serif"
    fontWeight: 900
  machine-readable:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, Courier New, monospace"
    fontWeight: 600
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.stock-soccer}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.navy-950}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
---

# Design System: Gate 7

## Overview

**Creative North Star: "The Match Ticket"**

Gate 7 is named for the turnstile gate printed on a match ticket, and the app around the cards is that ticket at night: a floodlit navy ground, ticket stock in warm sport colours, white paper stubs, a red stamp for anything that needs attention. Perforations are the only divider. The UI is a frame for the cards and never competes with them.

The cards are the product. Every insert set is its own small world (a print technique, a material, a cultural reference) with full photo art, and each one has to read at thumbnail size in a binder and still reward a close look at full size. Scarcity is the point of a pull, so rarity, finish, serial number and grade must read at a glance on every card.

**Key characteristics:**
- Navy ground, paper and stamp red for the app; the colour lives in the cards.
- Condensed, uppercase, wide-tracked labels, as printed on a ticket (GATE · ROW · SEAT).
- Cards are physical objects: they tilt, glint and flip; the app shell stays still.
- One authored moment per card set, not a pile of effects.

## Colors

The app runs on one navy ramp with paper and stamp red; card colour comes from team colours, set palettes and the rarity ladder.

### Primary
- **Floodlit Navy** (#0f1a33 ground, #14213d panels, #31497a lines): every app surface. Darker is further back.
- **Ticket Stock Orange** (#ff7a45): the accent: primary buttons, focus outline, the active state.

### Neutral
- **Ticket Paper** (#f7f7f2): text on navy, paper stubs, light card stock.
- **Fog** (#a9b6d3): secondary text and field labels.
- **Ink** (#14213d): text on paper and on light surfaces.

### Rarity ladder
Common #cfc9b8 · Uncommon #b9c6da · Rare #4f8cff · Epic #9a6cff · Legendary #f2b33d · Mythic #ff5fd2 · Grail #5cf2c8. Rarity shows as the card's parallel border (`.tb-card[data-rarity]` sets `--frame` and `--rc`), never as a badge.

### Team colours
Each card gets `--t1`, `--t2` (its team), `--u1`, `--u2` (a second team, Rivalries) from `teamColors()`. They range from black to pale gold, so:
- **The Team Ink Rule.** Text on a team colour uses `var(--t1-ink)` / `var(--u1-ink)`, never a hard-coded white. Text written in a team colour on light stock uses `var(--t1-text)`, the team colour darkened to 4.5:1 on paper. Both are computed in `src/lib/color.ts`.

## Typography

**Display Font:** Anybody (variable width), for names, ratings and set titles.
**Body Font:** Archivo (variable width), for everything else; `.font-cond` narrows it for labels.
**Card fonts:** cards carry their own trading-card faces, set on `.tb-card` so they never leak into the app: Barlow Condensed (`--font-card-name`, 600-900, italic) for names and set marks, Barlow Semi Condensed (`--font-card-small`) for fine print, and Big Shoulders 800 (`--font-card-num`), a tall, heavy athletic numeral, for ratings and card numbers.
**Set fonts:** Bodoni Moda italic (engraved plates: Best of the Best, Founding Father) and Mr Dafoe (the script name on Thanksgiving), Kaushan Script and Bungee (Golden Boy's wordmark and U-22 tag), Permanent Marker (Cult Classic's fan sign), Yuji Boku (Lunar New Year's brush characters). Noto Serif TC is loaded only for the twelve zodiac characters on Lunar New Year seals (a 12-glyph subset). The system monospace sets the two machine-readable lines on Passports cards.

**Character:** One variable family stretched wide for display and narrow for labels, so the whole app reads as one printed ticket.

### Hierarchy
- **Display** (800, width 122%, uppercase): page titles and the wordmark.
- **Card name** (Barlow Condensed 800 italic, uppercase, sized by `nameSize()` in cqw): player names on cards, stamped in the rarity's `--foil` gradient unless the set colours its own. On inserts the name is the small type: the set's wordmark is the big one (see Trading card language).
- **Label** (700, 0.72rem, width 82%, 0.14em tracking, uppercase): field labels and small caps.

### Named Rules
**The Legibility Floor Rule.** Card text is sized in `cqw` and shrinks with the card. Fine print (card number, set line, team line) is hidden below 260px card width; the serial number never is, and is floored at 8px. Never ship card text that renders under ~6px at the size it is shown.

## Elevation

Flat app, physical cards. App surfaces separate by navy tone, not shadow. Cards carry real depth: a perspective tilt that follows the pointer, a glare layer, and drop shadows on stamped or pinned elements inside a set.

## Components

### Cards (the core component)
- **Shell:** `.tb-card`, 5:7, `container-type: inline-size`; everything inside is sized in `cqw`.
- **Frame:** the parallel border by rarity, 3cqw on inserts.
- **Base front:** a full-bleed photo with a diagonal team-colour prizm slab, the rating top left, a foil G7 roundel, and a slanted black name banner with a foil name and the team medallion.
- **Front:** base cards render in `Card.tsx`; each insert set renders its own case in `InsertCard.tsx` and its own `.tb-ins--<set>` block in `globals.css`.
- **Back layout:** header (team medals, name, position, boxed card number), a cream ruled box (bio rows and the card's title or note; no stats table), the overall big in the set's mark colour, and a foot with the G7 brand and set name.
- **Back:** `CardReverse`, styled per set with `.tb-rev[data-set="<set>"]` (vars `--rev-bg`, `--rev-ink`, `--rev-mark`, `--rev-medal`, `--rev-rule` plus a `.tb-rev__deco` layer).
- **Small cards:** two container queries trim them: under 171px only the name, rating and the set's look remain; 171–259px drops the fine print except the serial.
- **Motion:** looping animations on a card pause when it scrolls off screen (`data-asleep`); every loop has a `prefers-reduced-motion` fallback.
- **Hard Goodbyes:** a ticket to the last game. The action photo runs the ticket's length under a big outlined HARD / foil GOODBYES wordmark, a holo security strip by the perforation moves with the tilt, a small paper nameplate sits at the foot, and the stub is the team colour: rating, section (team code), row (position), seat (serial, else GA), barcode from the card id. Every field is sport-neutral; an optional `kicker` replaces the season line as the last game.
- **Golden Boy:** a breakout season by a player 22 or under. The cut-out player under a gold spotlight in a dark arena of the team colour (faint rays, out-of-focus lights), a fine gold foil frame whose sheen follows the tilt, a small gold seal for the rating, a U-22 tag, the set name in Kaushan Script (`--font-gb-script`) in gold across the foot, and a black nameplate. Bungee (`--font-gb-block`) sets the U-22 tag. Kept quiet on purpose: gold accents, not gold everywhere.
- **Generational (Mythic):** a stat line nobody forgets. The full photo, GENERATIONAL in holo foil across the top, and the line from the card's `title` as the hero: each number in iridescent foil (Big Shoulders) over a white unit chip, units taken from the title or, in order, from `stats` keys (`genLine()`). The game (`kicker`) under it, then a small nameplate over a holo rule. The foil runs with the tilt; the rainbow mythic frame and the one-time reveal sweep stay.
- **Cult Classic:** the fans made them cult heroes, so the card is a homemade sign held up over the full photo: kraft cardboard taped at the corners, CULT CLASSIC in cut-out paper letters (white, team colour, yellow, black), a cheer and the name in Permanent Marker (`--font-cc-marker`) with a team-colour shadow and a scribbled underline. The lean, the letter angles and the cheer are picked by card number (`CC_TILT`, `CC_CUT`, `CC_CHEER`). The back is the sign turned over.
- **The Dream Team (Mythic), Twelve Stars:** the full photo fading into a night sky at the foot, THE DREAM TEAM in tilted '90s chrome lettering (Anybody wide, a dark horizon line through the metal, a sheen on the tilt), Barcelona 1992 in gold, then a small name. Beside the wordmark a ring of twelve stars, one per player; only this card's star is lit, in prism foil (`DT_SKY`, card DTn lights star n), so the full set lights the whole ring. Nothing sits over the faces. The back is the night sky.
- **Lunar New Year:** the full photo over a red envelope. The year's animal (Vietnamese zodiac, so Cat and not Rabbit; `ZODIAC`) as a huge gold-foil brush character in Yuji Boku (`--font-lny-brush`, not preloaded) at the lower right, kept below the faces; the photo fades into lacquer red with a pressed gold coin lattice; LUNAR NEW YEAR in heavy gold-foil capitals with Year of the … under it, then a small name; the rating in a red seal with a gold rim stamped in the top corner; an inset gold-foil rule like the envelope's border. All the gold moves with the tilt. The back is the envelope turned over.

### Trading card language (what real cards do)
Every new or reworked card is judged against real cardboard: modern chrome and prizm inserts, '90s Finest, Metal and Skybox-era inserts, clean base sets, and the custom "2K-style" cards fans make. Take their **vibe**, never a layout: no set is a copy of a real product, its name, its logo or its signature pattern.

**What they all share**
- **The photo is the card.** An action shot (a dunk, a drive, a shot at the top of its arc) fills 75-90% of the face. Full body or three-quarter, never a passport headshot when action art exists. The player often **breaks the frame**: head, hand or ball crosses the border, the set mark or the top edge.
- **The insert name is the big type, not the player.** Inserts are named like a headline ("a word with attitude") and that word is set huge as a wordmark that belongs to the art: chrome, outlined, stacked, angled or running up the side, sometimes behind the player. The player's name is small and clean in a nameplate at the foot.
- **Minimal text.** Name, team, sometimes the position. A logo or two in the corners (the brand mark, the team logo). No sentences, no labels, no stats on the front.
- **The surface is the luxury.** Refractor and prizm rainbows, cracked ice, mosaic tiles, glitter, etched metal, holo light. The finish moves with the light (our tilt and `--gx`) and is what makes a parallel worth more.
- **One motif per set, pushed hard.** A boarding pass, a ticket, a stained-glass window, a banner in the rafters, a vertical year: the idea is obvious from across the room and repeated with the same grid on every card in the set.
- **Team colour drives the palette**, either as a band or slab across a white or dark border, or as the colour of the whole ground behind a cut-out.

**Moves to borrow by era**
- **Modern chrome (Prizm, Select, Mosaic-like):** dark or silver ground, geometric light (rays, shards, diamond grid) behind a crisp cut-out; thin foil frame; name on a small bar; colour parallels re-tint only the surface, not the layout.
- **Clean base (Donruss, Hoops-like):** white or coloured border, a slanted team-colour band, a small logo roundel, name in condensed caps. Calm, readable, the photo does the work.
- **Split and repeat (Chronicles-like):** the photo shown twice, a strip and a main window, with a giant vertical year or number between them.
- **'90s maximal (Finest, Metal, Skybox, Z-Force-like):** loud textured grounds (psychedelic swirls, liquid metal, flames, a ball's pebbled leather, sparkle) with the player cut out over them; embossed or scripted names; set logos as chunky badges. Colour everywhere.
- **Fan "2K" customs:** the rating and position big in a corner ("99 / SF"), the jersey number huge and faded behind, a script signature across the photo, neon light trails, a cosmic or glitter frame, a die-cut silhouette for top tiers.

**What this means for Gate 7**
- Start a new set from its **one motif and its wordmark**, then the photo; the nameplate comes last and stays small.
- Prefer **cut-out over a set ground** (or full-bleed action) over a photo in a small window on flat paper. A photo framed in a box is the exception, used only when the motif is "printed on paper" (tickets, passports, zines).
- Let **one element break the frame** on top tiers (ball, hand or head over the border or wordmark).
- Give every set **a surface**: a pattern, a texture or a foil that the tilt moves. Flat fills are for the base set's border only.
- Rating stays where cards put it: top corner, with the position under it.
- Fronts carry **no stats** and at most two short lines of type besides the wordmark and name.
- Higher rarities get louder surfaces and die-cut-feeling frames; commons stay clean.

### Ticket stock (panels)
Every app panel is cut from ticket stock, never a generic rounded box:
- **`.ticket-panel`:** a panel with punched notches on both sides at `--notch-y` (set it to the line where a header tears off, and put a `.perf` there).
- **`.ticket-list`:** on a `ul` inside a ticket panel; rows are split by perforations, not borders.
- **`.ticket-row`:** a single row with a tear-off stub on the left (`.ticket-row__stub`: a rank, a count), notched where the stub tears.
- Notches are a CSS mask, so anything drawn outside the edge is clipped: rings and focus on these use inset box-shadows.

### Buttons
Pill or 6px-radius, condensed uppercase label. Primary: orange stock on ink. Secondary: navy panel with a navy-600 line.

### Inputs
Navy-950 fill, navy-600 line, pill radius. Focus: border turns orange and the global dashed orange focus outline shows. Never remove the outline without drawing another.

## Do's and Don'ts

### Do:
- **Do** name every new insert element with a class nobody else uses (prefix with the set: `.tb-ins__rvplate`, `.tb-ins__zseal`), or scope it under the set (`.tb-ins--<set> .tb-ins__x`). `npm run check:css` runs before every build and fails on a clash.
- **Do** run `npm run art` after adding insert art. It fits images to 900 × 1260 and re-encodes them in place, keeping the name and format.
- **Do** leave the photo untouched on full-art sets. Colour goes in frames, edges and type, not casts over the art.
- **Do** keep each set to one authored idea and one loop at most.
- **Do** check a new set beside real cards (Trading card language): action photo first, a wordmark with attitude, a surface the light moves, a small clean nameplate.

### Don't:
- **Don't** write a bare `.tb-ins__x { }` rule for a class another set already owns. That is how Best of the Best and Generational broke.
- **Don't** put white text on a team colour, or team-colour text on paper, without the team ink variables.
- **Don't** wash full art in foil, colour-dodge or tints.
- **Don't** copy a real product's layout, name, logo or signature pattern; borrow the vibe only.
- **Don't** let a card read as a web template: no evenly spaced label rows, rounded info boxes or UI chips on a front.
- **Don't** use emblems tied to militarism or hate movements as set decoration, even when a set's theme sits near them.
