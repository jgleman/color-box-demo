# Two pages: library showcase and Learn color

Supersedes the single-page layout of `2026-12-10-color-box-v3-redesign.md` (tasks 1-22 done
there; its task 23, the release, now waits for this plan). The v3 release waits for both pages.
Red-teamed 2026-12-11; the amendments are folded in below.

**Where things stand (2026-12-11):** approved, not started; run inline, no per-task commits. The
single page is finished and reviewed (old plan tasks 1-22) and everything on branch
`v3-redesign` is uncommitted. Reusable starting points: sample builders and their tests
(`src/ts/Components/*Sample.ts`), `ColorField`, `ColorSwatch/`, `CodeSample`, `CopyToClipboard`,
`FormatExplorer/FormatRow`, `ThemeToggle` + `src/ts/Util/theme.ts`, `useColorInput`,
`useDisplayGamut`, `glossary.ts`, `formatNotes.ts`, the Press Check tokens in
`src/css/index.css`, and `DESIGN.md`. Headless and contrast tools: `.impeccable/review/tools/`.

## Goal

The site launches with v3 as two pages, each built for one reader:

- **`/color-box/`, the showcase.** A developer understands what color-box does in a minute or two.
  One OKLCH color picker, built with the library and labelled as such, drives a playground of six
  panels (formats, gamut, channels, mix, adjust, alpha and contrast). Each panel shows a live
  result and a short, runnable code sample, and links to the Learn card for any concept it uses.
- **`/color-box/learn/`, Learn color.** A developer who has never studied color reads six short
  chapters on how browsers handle color. Every concept is a card with its own link that *shows*
  the idea (opacity over a checkerboard, luminance, gamut, chroma and so on) and explains it in
  plain words; where it matters, it also says what CSS and browsers support (a dated line plus a
  live check of the visitor's browser) and what color-box offers. An A-Z index at the end makes
  the cards a reference too. Its text is in the built HTML, so it reads without JavaScript and is
  indexable.

Every claim on either page is fact-checked and approved, as for the single page.

## Non-goals

- No client-side router, docs framework or new dependency. Plain Vite with two HTML entries; the
  Learn pre-render is a small local Vite plugin.
- No change to the library, except the picker speed-up (amended 2026-12-11, task 2a). Other
  mismatches found (e.g. `inGamut` tolerance vs `formatColor`'s hsl/hwb fallback) are noted for
  the library, not worked around beyond what a page needs. The picker uses color-box for its
  colors, not hand-written conversion maths.
- The Press Check world, tokens, theme button and logo stay. Task 4 extends the system to the new
  elements; it doesn't replace it.
- Learn is not a full color-science course: six chapters, about 25 cards. No print, video,
  HDR or color-vision-deficiency chapters in this round.
- No per-chapter pages. One Learn page; split later only if it grows.

## Approach

- **Build:** Vite multi-page: `index.html` + `src/ts/main.tsx` and `learn/index.html` +
  `src/ts/learn.tsx`, both in `build.rollupOptions.input`. Shared static header (logo, version,
  install, theme button) and a two-item nav, Library and Learn color. Learn's content is
  pre-rendered into `learn/index.html` at build time with `renderToStaticMarkup` (the method the
  tests already use) and hydrated in the browser.
- **Picker:** an OKLCH lightness x chroma plane at the current hue, with a hue strip, on a canvas
  in `display-p3` where supported (Firefox: sRGB). The plane is filled with color-box
  conversions; if a full redraw misses the frame budget, in order: a coarse grid scaled up, redraw
  on hue release only, a worker. The sRGB and P3 edges are outlines found by searching chroma per
  lightness step with `inGamut`. Beyond-your-screen colors are dimmed; past-P3 colors stay
  visible. Outside sRGB, "Snap to sRGB" runs `toGamut` and shows `deltaEOK`. Three L/C/H sliders
  and `ColorField` are the keyboard and screen-reader controls; the canvas is a pointer shortcut,
  hidden from assistive tech, with `touch-action: none`. A caption names the functions it is built
  with and links to its source; the live `new Color("oklch(...)")` line sits under it.
- **Playground:** the picked color is shared state, defaulting to a color that makes every panel
  show something (working choice: a P3 green just outside sRGB). Mix keeps its own second color;
  Mix and Gamut offer one-click presets (e.g. "blue + yellow"). A compact sticky bar (swatch,
  value, "Edit color") appears once the picker scrolls away. Six panels, two per row on desktop;
  code collapsed to one line with "Show code". Panels reuse today's sample builders.
- **Learn:** chapters 1 How screens make color, 2 Color spaces, 3 Lightness, chroma and hue,
  4 Gamut, 5 Opacity, luminance and contrast, 6 Mixing and interpolation. `ConceptCard` with
  ids like `#gamut`: Show and Explain are required; In CSS, Your browser and In color-box appear
  only where they add something. "Your browser" is for features that differ between browsers
  (P3 display, `oklch()`, `color-mix()`, relative color syntax). One visual per card, static unless
  interacting teaches something. A chapter rail replaces the plate rail.
- **Content:** the approved glossary, explainer and guidance text is the starting copy. Every
  approved claim is mapped to its new home before anything is deleted. New copy is fact-checked
  chapter by chapter, as it's written.
- **Order:** picker proof, then design of the new elements, then the two-page shell and deploy
  check, then the showcase, then Learn in chapter order with a pace review after chapter 2, then
  finish and release.

## Tasks

### Phase 1: prove the picker

- [x] 1. Gamut-edge maths: `maxChroma(lightness, hue, space)` by binary search with `inGamut`,
      and `planeEdge(hue, space, steps)` — `src/ts/Util/gamutEdge.ts` (+ test) (standard)
      Verify: tests pass; for 20 random L/H pairs plus a dense sweep of hue 250-280 (the blue
      corner, where the one-crossing assumption is weakest), the found edge is in gamut and a
      chroma step past the tolerance is not, for sRGB and P3; `planeEdge` for 100 steps runs
      under 5 ms in Vitest.
      Done 2026-12-11. Search 0-0.5 chroma to 0.0001; 20 seeded pairs and the blue sweep (hue
      250-280 by 0.5, L 0.05-0.95) pass, and a 0.002 scan past each blue edge found no re-entry,
      so no coarse pre-scan needed. Finding for task 2: `inGamut`'s default tolerance admits
      up to ~0.04 chroma at L 0 (0.0414 sRGB, hue 0) but ~0.02 at L 0.01, so the outline
      flares at the very bottom; draw it as is or start it at the first step above 0.
- [x] 2. Picker prototype: plane + hue strip on a canvas, outlines, drag, L/C/H sliders, built
      with color-box conversions — `src/ts/Components/ColorPicker/` (complex)
      Verify: headless at 1440 and 390 — a full plane redraw (hue change) and a drag frame are
      both timed with a performance trace against a 16 ms budget, with the fallbacks in the
      Approach tried in order if not; dragging updates the color with no page scroll under touch
      emulation; outlines line up with `inGamut` at 5 sampled points; `display-p3` canvas in
      Chrome, sRGB without errors in Firefox. Screenshots and timings shown to the maintainer.
      Done 2026-12-11, headless Chrome (dev server, DPR 2/3). Plane redraw at the planned
      300 x 200 took ~67 ms; fallback 1 (coarse grid) at 120 x 80 = 9,600 conversions: median
      12.5 ms, worst 18.9 ms, 0 dropped frames over a 40-step hue drag (390 touch: 12.9 / 17.8).
      Plane drag: longest main-thread task 3.6 ms, 0 dropped. Touch drag changes the color, page
      scrollY stays 0. Outlines pass `inGamut` at 5 points each for sRGB and P3, and the
      canvas's dimming starts within ~1.5 render px of the sRGB outline. Chrome canvas is
      `display-p3`; Firefox (WebDriver BiDi) `srgb`, fully painted, no errors. Temporary harness:
      `picker-prototype.html` + `src/ts/pickerPrototype.tsx` (dev server only; delete at task 8).
      Tools: `.impeccable/review/tools/picker-check.mjs`, `firefox-check.mjs`. Not covered: dark
      theme (the harness has no theme script) and Safari. Default check for task 9:
      `oklch(0.75 0.22 145)` is inside sRGB; `oklch(0.85 0.31 145)` is a P3 green just outside
      (deltaEOK 0.025 to its sRGB snap).
      Follow-up after a phone test (hue drag choppy, L/C smooth): the dimming now reuses the
      outline's points instead of a second search, outlines use 50 steps, and the harness
      shows redraw timings on the page and drops StrictMode (dev runs memos twice). Cost per
      hue change: ~13,200 conversions -> ~10,900 (~15,800 -> ~10,900 in dev). Laptop timings
      became unreliable mid-session (13 ms -> 33 ms for unchanged paint code while
      `mediaanalysisd` used a full core), so the phone readout is the measure to trust.
- [x] 2a. Library speed-up (added 2026-12-11 after the phone test: paint 82 ms, outlines 9 ms
      on an iPhone). In `~/Sites/color-box`: internal fixes with no API change (route cache,
      loop-based coord check, no re-validation of library-built colors, brand on the
      prototype), plus a new coordinate-level conversion API, designed with the maintainer
      first; release `3.0.0-alpha.2` (ask before publishing); repin the demo and repaint the
      picker with it. Measured in JavaScriptCore on the laptop, 120 x 80 plane: 10.7 ms today,
      7.8 ms with the internal fixes, 1.7 ms for the bare conversion steps (~13 ms on the phone).
      Verify: library checks green; phone readout under 16.7 ms for paint plus outlines.
      Library plan: `~/Sites/color-box/plans/2026-12-11-coords-speed.md`.
      Done 2026-12-11: color-box `3.0.0-alpha.2` published (`next`) with faster conversions and
      `convertCoords` / `inGamutCoords`; the demo pins it, `paintPlane` uses `convertCoords` and
      `maxChroma` uses `inGamutCoords`. Hue drag smooth on the maintainer's iPhone (was 82 ms
      paint). The canvas stays 120 x 80.
- [x] 3. Maintainer go/no-go on the picker; record it here. If no-go: sliders plus a static plane
      (no drag) (simple)
      Verify: decision written under Open questions.

### Phase 2: design the new elements

- [ ] 4. Design pass (impeccable): set each page's mode in its surface brief (showcase:
      Operate-leaning playground; Learn: Read) and mock up, in the Press Check world, the picker
      and sticky bar, the two-column panel grid with collapsed code, one concept card with a
      "Your browser" check, and the shared nav — `.impeccable/surfaces/`, `.impeccable/mocks/`
      (complex)
      Verify: maintainer approves the mocks before tasks 8 and 16 build them; desktop and phone,
      light and dark.
      Mocks ready for review 2026-12-12 (maintainer chose: compact header, a plate per card,
      live mock pages). `mock-showcase.html` and `mock-learn.html` (dev server only; code in
      `src/ts/designMock/`, delete at tasks 14 and 16). Surface briefs: showcase Operate-leaning
      (`.impeccable/surfaces/index-html.md`, contract rewritten), Learn Read (new
      `learn-index-html.md`). Panels for Channels, Mix, Adjust and Alpha are frames only.
      Revised after review (2026-12-12): plain-words plane labels and key, one status line with
      "Use the closest that fits", native sliders site-wide (DESIGN.md updated), and the picker
      moved into a drop-down from an always-sticky color bar (no modal; the page stays visible).
      This replaces the scroll-triggered compact bar and changes task 14's first-viewport check
      from "picker visible" to "color bar and first panel row visible". Waiting on approval.

### Phase 3: two pages, shared shell

- [ ] 5. Second Vite entry, `learn/index.html` + `src/ts/learn.tsx`, placeholder body —
      `vite.config.ts`, new files (simple)
      Verify: `npm run build` emits `dist/index.html` and `dist/learn/index.html`;
      `vite preview` serves both under `/color-box/`; version badge filled on both.
- [ ] 6. Deploy check: find out how CloudFront currently serves `/color-box/` (default root object,
      function or S3 website endpoint), then deploy the placeholder and load
      `https://jgleman.com/color-box/learn/`; fix the routing if needed — `deploy.sh`, CloudFront
      (standard). **Deploys: ask the maintainer before running.**
      Verify: `/color-box/learn/` and `/color-box/learn` both return the Learn page; `/color-box/`
      unchanged.
- [ ] 7. Shared header and nav (Library / Learn color, `aria-current="page"`), theme script and
      button on both pages — `index.html`, `learn/index.html`, `src/ts/mountShared.tsx`
      (standard)
      Verify: headless — nav works both ways; theme choice survives moving between pages;
      `theme.test.ts` checks both pages' `<head>` script; header readable without JS.

### Phase 4: showcase

- [ ] 8. Picker finished to the approved mock: `ColorField`, "Snap to sRGB" with `deltaEOK`, the
      built-with caption and source link, live `new Color(...)` line, error state —
      `src/ts/Components/ColorPicker/` (standard)
      Verify: component tests; an invalid color keeps the last valid one and shows the error;
      snap moves an out-of-sRGB color inside.
- [ ] 9. Playground shell: shared color state and its default, sticky compact bar, panel grid,
      collapsible code (`CodeSample` gains a collapsed mode) — `src/ts/Components/Playground/`,
      `CodeSample.tsx` (standard)
      Verify: headless — bar appears only after the picker leaves the viewport; "Edit color"
      returns focus to the picker; no horizontal scroll at 390; the default color gives every
      panel something to show (checked against the panel list).
- [ ] 10. Panels: Formats and Gamut (with presets), reusing `FormatRow` and `wideGamutSample`
      (standard)
      Verify: sample tests pass; panels follow the picker; Learn links resolve (test added in
      task 15). Decide where the swatch warnings live (Open questions).
- [ ] 11. Panels: Channels and Mix (own second color, weight, space, hue method, presets)
      (standard)
      Verify: as task 10; results announced as today.
- [ ] 12. Panels: Adjust and Alpha and contrast (standard)
      Verify: as task 10; results announced as today.
- [ ] 13. Claim map: every approved claim in `2026-12-10-explainer-review.md` given a new home
      (showcase panel, Learn card, or retired with a reason) —
      `docs/plans/2026-12-11-claim-map.md` (standard)
      Verify: every claim number appears once; maintainer approves the retirements.
- [ ] 14. Showcase page: positioning, install, short example, playground; remove `ColorBasics`,
      `AnnotatedText`, `Glossary`, `PlateRail`, the plate 00 primer and their tests, or move them to
      Learn — `index.html`, `src/ts/Components/App.tsx` (standard). Needs task 13 done.
      Verify: all checks pass; at 1440 x 900 the picker and the first panel row are visible
      without scrolling, and the playground fits in about 2.5 viewports with code collapsed;
      every function link returns 200 (or is listed for task 27).

### Phase 5: Learn

- [ ] 15. Card outline: the ~25 concepts with id, chapter, visual (static or interactive), and
      which optional parts each has; a target length per chapter — `src/ts/Util/concepts.ts`
      (+ test) (complex)
      Verify: maintainer approves the outline; ids unique; test checks every showcase Learn link
      resolves to a concept id.
- [ ] 16. `ConceptCard`, `BrowserCheck`, chapter rail and A-Z index, to the approved mock —
      `src/ts/Components/Learn/` (standard)
      Verify: component tests; headless — `/learn/#gamut` scrolls to the card; rail marks the
      current chapter; checks report correctly in Chrome and Firefox (Firefox: no P3).
- [ ] 17. Build-time pre-render of Learn: a local Vite plugin renders the Learn app into
      `learn/index.html`; `learn.tsx` hydrates it — `vite.config.ts`, `src/ts/learn.tsx`
      (complex)
      Verify: `dist/learn/index.html` contains the card text; with JavaScript disabled the page
      reads and links work; no hydration warnings in the console; live checks fill in after load.
- [ ] 18. Chapter 1, How screens make color (complex)
- [ ] 19. Chapter 2, Color spaces (complex)
- [ ] 20. Pace review with the maintainer: time spent on chapters 1-2 against what's left; record
      the decision (carry on, cut cards, or merge chapters) here (simple)
- [ ] 21. Chapter 3, Lightness, chroma and hue (complex)
- [ ] 22. Chapter 4, Gamut (complex)
- [ ] 23. Chapter 5, Opacity, luminance and contrast (complex)
- [ ] 24. Chapter 6, Mixing and interpolation (complex)
      Verify for 18-19 and 21-24: each card has Show and Explain and only the optional parts the
      outline gives it; the chapter is within its target length; visuals tested where they
      compute; the chapter's new claims fact-checked by an opus fact-checker against the specs and
      the pinned library and approved by the maintainer before the next chapter starts;
      screenshots in light and dark at 1440 and 390.

### Phase 6: check and finish

- [ ] 25. Final fact-check sweep: moved claims, cross-chapter consistency, and a ledger-to-source
      test replacing `indexNotes.test.ts` — `docs/plans/2026-12-10-explainer-review.md` (standard)
      Verify: no claim left pending; page text matches the ledger.
- [ ] 26. Finish review of both pages: impeccable finish reviewer, AA contrast in both themes,
      keyboard and screen-reader pass, Safari, Chrome and Firefox (standard)
      Verify: no open material findings; `contrast.json` regenerated for both pages.
- [ ] 27. Update PRODUCT.md, DESIGN.md (documenter) and the surface briefs for two pages
      (standard)
      Verify: no stale references to the single page, plates or margin notes.
- [ ] 28. Final branch review with the `reviewer` agent against this plan (standard)
      Verify: findings fixed or accepted by the maintainer.
- [ ] 29. Release: the old plan's task 23 (repin `^3.0.0`, migration-notes link, `latest` tag)
      (simple)

## Risks

- **The v3 launch slips.** Learn is mostly new, fact-checked copy. Warning sign: chapter 1 takes
  more than a session to draft and check. Response: the pace review (task 20).
- **The picker is too slow.** Filling the plane is about 60,000 color-box conversions per redraw.
  Warning sign: task 2's redraw timing over 16 ms. Response: the fallbacks in the Approach, then
  task 3's no-go path.
- **The gamut edge isn't a single crossing.** Near the blue corner a chroma ray might leave and
  re-enter the gamut. Warning sign: task 1's dense sweep fails. Response: scan chroma in coarse
  steps before the binary search.
- **Wide-gamut canvas differs by browser.** Firefox draws sRGB only. Warning sign: errors or a
  blank canvas in Firefox. Response: draw in sRGB there and rely on the outlines.
- **`/learn/` doesn't route on the live site.** CloudFront and S3 may only serve the root's
  index. Warning sign: task 6's placeholder returns 403 or 404. Response: a CloudFront function
  or default-root change, agreed with the maintainer.
- **Panels are too tall.** Warning sign: task 14's viewport checks fail. Response: move secondary
  controls (hue method, harmonies) behind a disclosure.
- **Fact-checked work is lost in the move.** Warning sign: a claim missing from the claim map.
  Response: task 13 is done before task 14 deletes anything.
- **Learn becomes the new wall of text.** Warning sign: a chapter over its target length, more
  than one interactive per card, or optional parts on most cards. Response: cut at the pace
  review.
- **Hydration mismatches.** Content computed differently on the server and in the browser (live
  checks, display gamut). Warning sign: React hydration warnings. Response: those parts render a
  neutral placeholder on the server and fill in after mount.

## Open questions

- ~~Picker go/no-go (task 3).~~ **Go** (maintainer, 2026-12-12), after the hue drag was smooth
  on an iPhone with color-box 3.0.0-alpha.2. Outlines now close at black (`startAtBlack`:
  the lightness-0 point's chroma is pinned to 0, removing the spike from `inGamut`'s
  tolerance). Still to design (tasks 4, 8): a legend for the outlines (solid = sRGB edge,
  dashed = P3 edge).
- The card list and chapter lengths (task 15).
- Where the swatch warnings, set aside on the single page, end up: the Gamut panel or Learn.
  Decide at task 10.
- The playground's default color (task 9); working choice is a P3 green just outside sRGB.
