---
name: color-box
description: The color-box demo page, set as a press-check sheet. Plates of live color, each verified by its numbers.
colors:
  zone-0: "oklch(0.15 0.003 128)"
  zone-1: "oklch(0.232 0.003 128)"
  zone-2: "oklch(0.314 0.003 128)"
  zone-3: "oklch(0.396 0.003 128)"
  zone-4: "oklch(0.478 0.003 128)"
  zone-5: "oklch(0.56 0.003 128)"
  zone-6: "oklch(0.642 0.003 128)"
  zone-7: "oklch(0.724 0.003 128)"
  zone-8: "oklch(0.806 0.003 128)"
  zone-9: "oklch(0.888 0.003 128)"
  zone-10: "oklch(0.97 0.003 128)"
  paper: "oklch(0.97 0.003 128)"
  ink: "oklch(0.15 0.003 128)"
  ink-soft: "oklch(0.396 0.003 128)"
  rule: "oklch(0.15 0.003 128)"
  rule-soft: "oklch(0.806 0.003 128)"
  accent: "oklch(0.52 0.21 355)"
  error: "oklch(0.52 0.19 27)"
  code: "oklch(0.15 0.003 128)"
  paper-booth: "oklch(0.232 0.003 128)"
  ink-booth: "oklch(0.97 0.003 128)"
  ink-soft-booth: "oklch(0.724 0.003 128)"
  rule-booth: "oklch(0.724 0.003 128)"
  rule-soft-booth: "oklch(0.396 0.003 128)"
  accent-booth: "oklch(0.74 0.17 355)"
  error-booth: "oklch(0.72 0.16 27)"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  nav:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  note:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  mono-value:
    fontFamily: "Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    fontFeature: "\"tnum\""
  mono-index:
    fontFamily: "Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    fontFeature: "\"tnum\""
rounded:
  none: "0px"
spacing:
  hairline: "1px"
  crop: "1rem"
  crop-gap: "-0.5rem"
  plate: "1.25rem"
  gutter-narrow: "1.25rem"
  gutter: "3rem"
  notes-gap: "2.5rem"
  section: "5rem"
components:
  input-color:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-value}"
    rounded: "{rounded.none}"
    padding: "0.375rem 0.5rem"
  select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-value}"
    rounded: "{rounded.none}"
    padding: "0.375rem 0.5rem"
  button-theme:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "2.25rem"
    padding: "0 0.75rem"
  button-theme-hover:
    textColor: "{colors.accent}"
  install-command:
    backgroundColor: "{colors.code}"
    textColor: "{colors.zone-10}"
    typography: "{typography.mono-value}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  code-sample:
    backgroundColor: "{colors.code}"
    textColor: "{colors.zone-10}"
    typography: "{typography.mono-value}"
    rounded: "{rounded.none}"
    padding: "1.25rem"
  plate-rail-item:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    padding: "0.375rem 0"
  plate-rail-item-current:
    textColor: "{colors.accent}"
  swatch:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "22rem"
  margin-note:
    textColor: "{colors.ink-soft}"
    typography: "{typography.note}"
    width: "15rem"
---

# Design System: color-box

## Overview

**Creative North Star: "Press Check"**

The page is a press-check sheet: a run of numbered plates of live color, each one checked against its numbers before it is signed off. Paper is a cool press-sheet white, ink is registration black, and every neutral between them is one step of a single 11-step OKLCH lightness ramp, the same ramp the masthead's control strip prints as real patches. Dark mode is the viewing booth: the same sheet under a graphite ground, with the roles remapped rather than a second palette invented.

Color belongs to the demos. The chrome around them is neutral, drawn in hairline rules, crop marks, ticks and outlines, so the only chromatic color a visitor sees is either a color the library produced or the single process-magenta accent that says "you are here" or "this goes somewhere". Density is that of a reading page with instruments in it: a 68ch text column, definitions in the margin, controls and results directly under the prose that explains them, and the code that produced each result in a crop-marked plate below.

Nothing is rounded, nothing casts a shadow, nothing is decorative. Corners are square because the sheet is cut square; depth comes from rules and from the one black ground the code sits on.

**Key Characteristics:**
- One neutral ramp (zone-0 to zone-10, hue 128, chroma 0.003) for every non-demo color.
- One accent, process magenta, reserved for wayfinding: links, focus, the current plate, hover on controls, native slider fill and thumb.
- Condensed grotesk caps for plate openers only; system sans for reading; mono for code and values, with tabular figures for every quantity.
- State is a mark: weight, a 2px border, an outline, a filled tick. Validation error is the one state that also carries a hue.
- Every transform shows original beside result.
- Square corners and 1px rules everywhere; no shadows.

## Colors

A green-tinted graphite ramp with a single process-magenta accent and a brick error red; everything else on the page is the demos' own output.

### Primary
- **Process Magenta** (accent; booth variant accent-booth): Links (always underlined), the focus ring, the current plate in the rail, slider thumbs, the hover state of the theme button and copy buttons, the outline on a targeted glossary entry, text selection and the input caret. Measured 5.7:1 on paper and 6.71:1 on the booth ground (`.impeccable/review/contrast.json`).

### Neutral
- **Press-Sheet White** (paper / zone-10): The page ground in light mode; the fill behind swatches and inputs so they read as part of the sheet.
- **Registration Black** (ink, rule / zone-0): Body text and every structural rule in light mode. Body text measures 18.04:1.
- **Graphite Booth** (paper-booth / zone-1): The dark-mode ground.
- **Soft Ink** (ink-soft / zone-3, booth zone-7): Secondary prose, margin-note definitions, swatch row labels, copy icons. 8.58:1 light, 6.88:1 dark.
- **Soft Rule** (rule-soft / zone-8, booth zone-3): Dividers between list items and glossary entries, the outline of a format value. Never for borders that carry meaning; those use the full rule.
- **Raised Sheet** (raised / zone-9, booth zone-2): The ground of a layer laid over the page, such as the sticky color bar and the picker it opens. Layers separate by this ground change plus a rule (2px under an open sheet), never by a shadow. Controls on it keep the paper ground. In light mode the accent steps to oklch(0.49 0.2 355) on this ground (5.0:1; the paper value gives 4.4:1).
- **Code Ground** (code / zone-0 in both modes): The ground of code samples and the install command, with zone-10 text and zone-7 icons. It does not invert in the booth; code is always a black plate.

### Error
- **Brick Red** (error; booth variant error-booth): Invalid-input message text and the invalid input's 2px border. 5.57:1 light, 6.32:1 dark.

### The control strip patches
The masthead strip prints cyan `#00a0e0`, magenta `#e6007e`, yellow `#ffed00`, the full zone-0 to zone-10 ramp, and the Display P3 primaries `color(display-p3 1 0 0)`, `0 1 0`, `0 0 1`. These are content (real patches the page prints), not palette roles, and appear nowhere else.

### Named Rules
**The One Ramp Rule.** Every neutral is a zone step. A gray that is not one of zone-0 to zone-10 does not belong on the page.

**The Wayfinding-Only Rule.** Magenta marks where you are and what you can act on. It never fills a panel, tints a background, or decorates a heading.

**The Demo Owns Color Rule.** Outside the accent, the error red and the strip patches, every chromatic color on the page was produced by the library in a demo.

## Typography

**Display Font:** Barlow Condensed 600/800, self-hosted (with Arial Narrow, sans-serif-condensed)
**Body Font:** the system UI sans stack (-apple-system, Segoe UI, Roboto and kin)
**Label/Mono Font:** the system monospace stack (Menlo, Consolas, Monaco)

**Character:** Condensed caps stamp the plate numbers and titles like a printer's job ticket; the system sans gets out of the way for reading; mono carries anything a developer would copy.

### Hierarchy
- **Display** (Barlow Condensed 800, 2.75rem, line-height 1, tabular figures): Plate numbers 00 to 07 in the plate opener.
- **Headline** (Barlow Condensed 800, 1.875rem, line-height 1, 0.01em, uppercase, balanced): Plate titles, the Glossary title, the Install heading. A sub-heading inside plate 00 ("What's new in 3.0") uses the same face at 1.25rem.
- **Title** (sans 600, 1.125rem): Sub-sections inside a plate, such as the Color basics primer's steps.
- **Body** (sans 400, 1rem, line-height 1.625, pretty wrapping): Explanatory prose, capped at 68ch. The header's lede line is the one larger sans step (1.25rem, 600).
- **Label** (sans 600, 0.875rem): Form labels and swatch labels. Live values beside a label sit in the same size at 80% opacity, in parentheses.
- **Nav** (sans 400, 0.875rem): Plate rail entries; 600 when current.
- **Note** (sans 400, 0.8125rem, line-height 1.5): Margin-note terms (600, accent, underlined) and definitions (ink-soft).
- **Caption** (sans 400, 0.75rem): Swatch status rows, Original/Result heads, slider notes.
- **Mono value** (mono 400, 0.875rem, tabular figures): Inputs, selects, swatch values, format values, install command, code samples. Inline code in prose is mono at 0.9em.
- **Mono index** (mono 600, 0.75rem, tabular figures): Plate numbers in the rail.

### Named Rules
**The Tabular Figures Rule.** Any quantity (plate number, channel value, color string, version) is set with tabular figures so columns of numbers hold still as values change.

**The Caps Are For Plates Rule.** Condensed uppercase is reserved for plate openers and the few section headings at the same level. Body, labels and nav are sentence case.

## Layout

A two-column sheet on wide screens: a 17rem plate rail on the left, separated by a full-height 1px rule, and a reading column on the right. Below the `lg` breakpoint (64rem) the rail becomes a block above the content, closed by a 1px rule. Page gutters are 1.25rem on phones and 3rem from `md` (48rem).

The masthead is full width: the 2.25rem control strip, then the logo as the h1 with the lede, summary and date-fns subline on the left, and the theme button, version tag and install command right-aligned on wide screens (theme button top, install group bottom). On phones they stack under the text and the theme button comes last.

Sections are plates spaced 5rem apart, each opened by a plate opener and capped at 56rem (plate 00, glossary, install) or 64rem (live demos). Inside a plate, prose and controls are wrapped in an annotated block whose layout is decided by a container query, not a media query: when the block itself is at least 54rem wide, the text takes `minmax(0, 68ch)`, margin notes take a 15rem column 2.5rem away, and the notes run down beside both the text and the demo controls that follow it. Narrower, everything stacks in one column with the margin notes after the text and before the demo's controls.

Demo controls sit in a grid of up to three columns from `sm`; results put the swatch (22rem fixed from `sm`, full width below) beside its readout, and the code sample follows at full width. Spacing steps observed in use: 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3 and 5rem.

### Named Rules
**The Notes Follow The Container Rule.** Margin notes move into the margin only when their own block has room for 68ch plus the notes column. Never key them to the viewport.

## Elevation & Depth

The system is flat. No element carries a box-shadow. Depth is conveyed by 1px rules in ink, by crop marks that frame code samples, and by the one inversion on the page: code samples and the install command sit on a black ground in both modes. The plate rail is sticky on wide screens only (top 2rem); nothing else floats.

### Named Rules
**The No-Shadow Rule.** Separation is a rule, an outline or a ground change. A layer over the page (the color bar and its picker) sits on the raised ground. A shadow has no place on a press sheet.

## Shapes

Every corner is square (0). This is enforced down to native controls: Prism's code background and the native color-swatch wrapper are reset to 0 radius; native range sliders keep the browser's own shape, the one deliberate exception. Borders are 1px solid in the rule color; the only heavier stroke is the 2px border of an invalid input. Crop marks are 1rem L-shaped 1px hairlines set 0.5rem outside a plate's four corners. Registration targets in the control strip are drawn line art (concentric circles and a crosshair at 1.25 stroke). Icons are drawn SVG line icons in currentColor; their round caps are part of the icon set, not a licence to round boxes.

## Components

### Buttons
Square, outlined, quiet until pointed at.
- **Theme toggle:** 2.25rem tall, 1px rule border, 0.75rem side padding, label type, a 1.25rem sun or moon icon before the text. It names the theme it switches to ("Dark mode" / "Light mode"), so it reads as an action. Hover moves border and text to the accent.
- **Copy button:** a 1.25rem square icon button (1rem duplicate icon) in ink-soft, or zone-7 on code grounds. Hover turns it accent; it swaps to a check or an X for 2s after a copy and announces the result to screen readers. Disabled at 40% opacity when there is nothing valid to copy.
- **Focus:** every focusable element gets a 2px accent outline offset 2px.

### Inputs / Fields
- **Style:** text inputs and selects are 1px rule-bordered boxes on paper, mono value type, 0.375rem by 0.5rem padding, square.
- **Error:** an invalid color gets a 2px error border and a message in error text below ("Color not recognized. Try hex, ..."), held in an always-mounted live region. The focus ring sits outside the error border at its 2px offset, so both read at once.
- **While invalid:** the demo keeps showing the last valid color: the swatch, the results and the code all hold their previous values, and the code sample's copy button disables with the note "Enter a valid color to copy this code."
- **Range sliders:** the browser's native range input, colored by `accent-color` (magenta thumb and filled track). Hand-drawn hairline sliders were set aside because visitors didn't read them as controls.

### Navigation (plate rail)
- **Style:** an ordered list headed by the small mono "PLATES" caption. Each entry is a three-column row: a 0.5rem square tick, the mono plate number, the title in nav type.
- **States:** hover underlines; the current plate turns accent at 600 weight and its tick fills with accent (120ms ease-out, none under reduced motion). Current is set by scroll position, from a band 20 to 30% down the viewport.
- **Mobile:** below 64rem the rail is a plain, non-sticky list above the content that still marks a current item.

### Plate opener (signature)
The plate number in display type, the title in headline caps, then a 1px rule running from the title to the column edge (min 2rem), all on one baseline. Numbers and titles come from one list so the rail, openers and primer cannot disagree.

### Code plate (signature)
Code samples sit on the code ground with 1.25rem padding inside a plate framed by four crop marks. Crop marks frame code samples only, never swatches, demos or prose. The copy button sits bottom right. Prism's token colors are kept, with the property token lifted to `#ff6699` to clear 4.5:1 on the black ground.

### Swatch (signature)
A 22rem rule-bordered box: an optional Original/Result header, a 6rem color band (split in two with a rule when an original is shown), the color in its own CSS syntax and its hex, each with a copy button, then two status rows that are always present: **sRGB** (Inside / Outside: the hex is gamut-mapped) and **Your display** (Fits what it reports / May be approximated), showing a dash while the input is invalid. A status that warns is set in 600 weight, not in a hue. The rows never disappear, so the swatch keeps its height while a slider drags a color across a gamut edge. Swatches paint colors in their own space and opt out of forced colors.

### Margin notes
A note column opened by a 1px rule: each term in note type, 600, accent and underlined, linking to its glossary entry; its plain-language definition below in ink-soft. The glossary repeats the pattern full width with soft rules between entries and a 1px accent outline on the targeted entry.

### Control strip (masthead)
A full-width 2.25rem band of real patches, closed by a 1px zone-0 rule and fixed to zone-0 ink on zone-10 in both modes: registration targets at each end, CMY+K, an "L" label and the 11 ramp steps, a "P3" label and the three Display P3 primaries. Labels are 600 mono at 0.6875rem with 0.06em tracking between 1px rules. Hidden from assistive tech.

### Format row warning
When a value falls outside a format's gamut, a short sentence follows the value, led by a drawn 1rem warning icon in currentColor. It is inline text, not a callout; a floating warning callout over the swatch was tried and set aside.

## Do's and Don'ts

### Do:
- **Do** take every neutral from the zone ramp and use the semantic roles (paper, ink, ink-soft, rule, rule-soft, code) so the booth remap works.
- **Do** keep magenta for wayfinding: links (underlined, 1px, 0.2em offset), focus, current plate, control hover, slider thumbs.
- **Do** show state with marks: 600 weight, a 2px border, an outline, a filled tick.
- **Do** put the original beside the result for every transform, and the code that produced it in a crop-marked plate below.
- **Do** set every quantity in tabular figures, and every copyable value in mono with a copy button.
- **Do** keep component heights fixed through state changes (always-present status rows, last valid color held while input is invalid).
- **Do** check both modes against WCAG AA: 4.5:1 for text, 3:1 for borders and controls.

### Don't:
- **Don't** round a corner or add a box-shadow.
- **Don't** use color as decoration: no tinted panels, colored headings or gradient fills. The only gradients on the page are a demo's stepped mix results.
- **Don't** introduce a second accent or use hue for state other than validation error.
- **Don't** put crop marks on anything but code samples.
- **Don't** float callouts over demo results; warnings are inline sentences or status rows. The one exception is a color field's "not recognized" message, which floats under the field on paper with an error border (an inline one pushed the page down while typing) and appears only after typing pauses for 600 ms.
- **Don't** set body, labels or nav in the condensed caps face.
