# color-box-demo: v3 redesign around CSS Color 4


> **Superseded for layout (2026-12-11):** the single page is being split into a showcase and a
> Learn page; see `2026-12-11-two-page-site.md`. Task 23 (release) waits for that plan.

## Goal

The demo site runs on color-box 3.x and shows what 3.0 is: still "date-fns for colors" (small,
immutable, typed functions), now holding any CSS Color 4 color exactly and manipulating it
perceptually. A visitor can type a color and see it in every CSS format with what each channel
means, try six live demos that each open with a short, accurate explainer, and copy a sample
that runs as shown, in every demo state. The page has a new visual direction (via impeccable),
keeps both logo files, and meets WCAG AA in light and dark modes.

## Non-goals

- Changes to the color-box library itself (including exporting space metadata).
- CSS Color 5: `color-mix()` strings, relative color syntax, `light-dark()`.
- A standalone long-form formats guide page (possible later phase).
- The documentation site (jgleman.github.io/color-box).
- Deploying, committing or merging; done by the maintainer.
- Benchmarks, bundle-size claims, adoption figures or comparisons with other libraries.
- Polished styling in phase 1; phase 1 markup is semantic and plain, phase 2 restyles it.

## Execution

Mode: inline (chosen 2026-12-10). No per-task commits; the maintainer commits.

## Ground rules

- All work happens on the `v3-redesign` branch. `main` stays on 2.x and deployable.
- Do not run `./deploy.sh` from the branch before task 15 (all demos wired in), and not to
  production before the maintainer decides (see Open questions).
- Every demo task includes behavioral accessibility: labelled controls, sensible focus when
  controls change, live-region announcements where results change, readable row order for
  screen readers. Phase 2 owns contrast and visual polish only.

## Approach

- **Two phases.** Phase 1 builds the content and demos in the current styling. Phase 2 restyles
  the working page with impeccable, which needs the real content to design against.
- **Dependency.** The demo pins the exact v3 prerelease from npm (`next` tag) and moves to
  `^3.0.0` at release.
- **Demo lineup**, in page order (all built new; the v2 components are reference only, in git):
  1. One color, every format: `parseColor`, `convert`, `formatColor`
  2. Wide gamut: `inGamut`, `toGamut`, `deltaEOK`
  3. Channels in any space: `getChannel`, `setChannel` (replaces AdjustHSL and SetRgb)
  4. Mix: `mix` with space and hue options, plus `contrast` (replaces MixColors, Sass copy
     removed)
  5. Perceptual adjustments: `lighten`, `darken`, harmonies (replaces LightenDarken and
     ColorHarmonies)
  6. Readability: `setAlpha`, `readableColor`, `contrast` (replaces AdjustAlpha)
- **Teaching.** The first demo is the teaching hub: one row per format with the channels'
  meaning and scale, and when to pick that format. Every other demo opens with a two or three
  sentence explainer. "When to use" text is labelled as guidance, not spec, and kept
  conservative.
- **Swatches render in the color's own space** via `formatColor`, with the sRGB hex alongside
  and an "outside sRGB" marker from `inGamut`. Screen capability comes from
  `(color-gamut: p3)` and `(color-gamut: rec2020)`; the swatch says what the screen cannot show.
  Default wide-gamut examples sit inside P3 but outside sRGB, so a MacBook shows them exactly.
- **Browsers clip, they don't gamut-map** (task 6, 2026-12-11). On a forced-sRGB profile,
  Chrome 158 and Firefox 162 rendered `color(display-p3 0 1 0)`, `color(display-p3 1 0 0)`,
  `oklch(0.7 0.3 150)` and `color(rec2020 0 1 0)` as exactly the per-channel clamp of the sRGB
  conversion (`0,255,0`, `255,0,0`, `0,203,0`, `0,255,0`), not the `toGamut` result (`0,251,41`,
  `255,11,12`, `0,194,72`, `0,242,114`). Safari not tested (no headless mode here). So an
  on-screen swatch of an out-of-gamut color is a clipped color, and explainers must say so.
- **Rec. 2020 does not contain all of P3**: P3's red primary is just outside it
  (`color(rec2020 0.889 0.277 -0.061)`). Gamut checks use the screen's own space, never
  "wider includes narrower".
- **Out-of-gamut values are shown, not hidden.** `formatColor` converts without gamut mapping
  (verified: `color(rec2020 0 1 0)` in srgb is `rgb(0 241.57274 113.80154)` after `toGamut`, and
  raw conversions can go negative). Explorer rows outside a space's gamut get a marker and a
  one-line note.
- **Channel metadata.** The library exports the `ColorSpaceChannels` type but not channel scales
  or labels, so the demo keeps one constant for the spaces it offers. Slider ranges are UI
  choices based on the CSS reference ranges; for unbounded channels (lab a/b, lch/oklch chroma,
  oklab a/b) the explainer says values can go beyond them.
- **Docs links** come from one constant plus a function-link builder, using the live layout
  `…/api/functions/<name>.html` (2.x already uses it). The live docs describe 2.x until the
  release, so links to functions new in 3.0 404 until the v3 docs deploy; task 23 checks them.
- **Sample correctness is tested.** Each demo's sample builder is a pure function of the demo
  state. A Vitest suite runs every generated sample with Node (cwd = project, so
  `@jgleman/color-box` resolves exactly as for a visitor) across a table of states, and asserts
  that each `console.log` line prints what its `// →` comment says.
- **Accuracy.** Every explainer claim is quoted against the W3C CSS Color 4 CRD of
  7 December 2026 (the library's pinned revision), checked first by an independent reviewer
  agent, then by the maintainer.

## Tasks

Prerequisite (maintainer): `3.0.0-alpha.0` (or later) published to npm under the `next` tag.

### Phase 1: content and demos

- [x] 1. Create the `v3-redesign` branch and pin the prerelease:
      `npm install @jgleman/color-box@<exact version>` — `package.json`, `package-lock.json`
      (simple)
      Verify: `npm ls @jgleman/color-box` shows the prerelease; `node --version` is 24 or later.
      (`npm run build` is expected to fail until task 3.)
      Done: pinned exactly (`3.0.0-alpha.0`, `--save-exact`); Node v24.20.0.

- [x] 2. Port the shared input pieces: `useColorInput` and `ColorField` validate with
      `parseColor`; the error hint lists hex, named colors, `rgb()`, `hsl()`, `hwb()`, `lab()`,
      `lch()`, `oklab()`, `oklch()` and `color()` — `src/ts/Util/useColorInput.ts`,
      `src/ts/Components/ColorField.tsx` (simple)
      Verify: `npx tsc --noEmit -p .` reports no errors in these two files.

- [x] 3. Remove the six v2 demo components and render an empty `App` —
      `src/ts/Components/App.tsx`, `MixColors.tsx`, `AdjustHSL.tsx`, `AdjustAlpha.tsx`,
      `LightenDarken.tsx`, `ColorHarmonies.tsx`, `SetRgb.tsx` (simple)
      Verify: `npm run build` and `npx eslint .` pass; the version badge in `dist/index.html`
      shows the prerelease version.

- [x] 4. Add Vitest and the sample-test harness: `test` script, a helper that runs a sample
      string with `node --input-type=module` (cwd = project) and compares each `console.log`
      line with its `// →` comment, and a smoke test on a fixed sample —
      `package.json`, `vitest.config.ts` or `vite.config.ts` `test` block,
      new `src/ts/Util/runSample.test-helper.ts`, new `src/ts/Util/buildSample.test.ts`
      (standard)
      Verify: `npm test` passes; changing the smoke sample's expected comment makes it fail.
      Done: config is a `test` block in `vite.config.ts` (reuses the aliases). The helper also
      throws on a `console.log` line with no `// →` comment, so no output goes unchecked.
      Plan amendment: `npx prettier --check .` flags `.impeccable/hook.cache.json` (excluded in
      `.git/info/exclude`, which Prettier ignores), so checks use
      `npx prettier --check src index.html` instead.

- [x] 5. Add the docs-link constant and function-link builder, using the live docs layout — new `src/ts/Util/docsLinks.ts` (simple)
      Verify: unit test that `functionDocsUrl("mix")` matches today's live URL; `npm test` passes.
      Done, plan amended: the live 2.x docs already serve `api/functions/<name>.html`
      (`functions/mix.html` 404s, so the link on `main` is broken today). The layout does not
      change at release; only pages for 3.0-only functions are missing until then.

- [x] 6. Make swatches render in the color's own space, with the sRGB hex, an "outside sRGB"
      marker, and a notice when the screen can't show the color — first confirm how Chrome and
      Safari render a color outside the screen's gamut (clip or map) and record it in the
      Approach section — `src/ts/Components/ColorSwatch.tsx`,
      new `src/ts/Util/useDisplayGamut.ts` (complex)
      Verify: the swatch's inline style for `color(display-p3 1 0 0)` is a `color(display-p3 …)`
      string (DevTools); on the MacBook display it looks more saturated than `#ff0000`; the
      marker shows; the notice shows when DevTools emulates `color-gamut: srgb`.
      Done: verified with headless Chrome `--dump-dom` under `--force-color-profile` `srgb` and
      `display-p3-d65`: backgrounds are `color(display-p3 …)` / `color(rec2020 …)`; the marker
      shows for out-of-sRGB colors; the clipping notice shows for P3 red on sRGB only, and for
      rec2020 green on both. Swatch now shows the native `formatColor` string and the hex; the
      v2 `rgb()`/`hsl()` rows are dropped (the format explorer covers every format). Takes
      `color: Color | null` for invalid input, since v3 can't build an invalid `Color`.
      Pending: maintainer eyeball check on the MacBook display.

- [x] 7. Add the channel metadata for the offered spaces (srgb, hsl, hwb, lab, lch, oklab,
      oklch, display-p3): labels, slider ranges, whether each channel is bounded, one-line
      meaning — new `src/ts/Util/colorSpaces.ts` (standard)
      Verify: bounded ranges match `../color-box/src/spaces/<space>.ts` and the CHANGELOG
      channel-scale notes; unbounded channels are flagged; channel names type-check against
      `ColorSpaceChannels` (`npm run build`).
      Done: ranges checked by hand against `color-box/src/spaces/*.ts` (srgb, display-p3 0-1;
      hsl/hwb 0-360, 0-100; lab L 0-100, a/b ±125; lch C 0-150; oklab L 0-1, a/b ±0.4; oklch
      C 0-0.4). Each channel has a `scale` (`bounded`, `lightness`, `reference`, `hue`) instead
      of a boolean, because lightness is clamped when parsed but a/b and chroma are not.
      Tests check channel order against `getChannel`, and that bounded slider ends stay in
      gamut (mutation-checked: hsl saturation max 120 fails). The `meaning` strings and
      the `scale` claims go into the task 14 review table.

- [x] 8a. Format explorer, rows: given a `Color`, one row per format with `formatColor` output,
      channel labels and scales from task 7, and the out-of-gamut marker and note; sample
      builder plus tests — new `src/ts/Components/FormatExplorer/FormatExplorer.tsx`,
      `FormatRow.tsx`, `formatExplorerSample.ts`, `formatExplorerSample.test.ts` (standard)
      Verify: `npm test` covers `#336699`, `oklch(0.7 0.2 150)`, `color(display-p3 1 0 0)`,
      `hsl(none 0% 50%)` and a color with alpha; P3 input marks the srgb and hsl rows.
      Done: rows are tested with `react-dom/server` (no new dependency; Vitest now includes
      `*.test.tsx`). `OUTPUT_MARKER` moved to `buildSample.ts` so app code doesn't import the
      Node-only test helper. CSS syntax names (`SPACE_SYNTAX`) added to `colorSpaces.ts` for
      reuse by the space picker. Default input `oklch(0.7 0.2 150)` (in P3, outside sRGB).
      Not yet visible on the page; `App` wiring is task 15.

- [x] 8b. Format explorer, input: the color field, error state, and screen-reader order of the
      rows — `FormatExplorer.tsx` (standard)
      Verify: an invalid string shows the error and keeps the last valid rows; VoiceOver reads
      each row as format name, value, then note.
      Done: input plus a `ColorSwatch`. `useColorInput` now also returns `validInput` (and
      `onNewColor` is optional) so the sample's code and output comments always describe the
      same color. `useDisplayGamut` got a server snapshot (`srgb`) so components render in
      tests. Checked in headless Chrome via the DevTools protocol: valid, typo (`#33669`) and
      invalid (`nope(`) inputs; errors show, rows and sample keep the last valid color, copy
      is disabled while invalid. Reading order is tested in markup (name, value, note,
      channels); VoiceOver itself was not run.

- [x] 8c. Format explorer, teaching text: per-format channel meanings and "when to use"
      guidance (labelled as guidance) — new `src/ts/Components/FormatExplorer/formatNotes.ts`
      (complex)
      Verify: every factual sentence has an entry in the task 14 review table.
      Done: `formatNotes.ts` (summary + labelled guidance per format), shown in each row.
      Review table started with 22 claims (including the task 6-7 strings) and 8 guidance
      items; claims checkable with the library already cite that evidence (e.g. hsl yellow vs
      blue oklch L 0.968 vs 0.452; sRGB blue/yellow mix is exactly gray).

- [x] 9. Build "Wide gamut": default example inside P3 but outside sRGB, shown beside its
      `toGamut(…, "srgb")` result, with `inGamut` and `deltaEOK`; explainer says what the screen
      is doing (per task 6's finding); sample builder plus tests —
      new `src/ts/Components/WideGamut.tsx`, `wideGamutSample.ts`, `wideGamutSample.test.ts`
      (standard)
      Verify: `npm test` covers an in-gamut color (in gamut, distance 0), the P3 default, and a
      rec2020 color outside P3.
      Done: default `color(display-p3 0 1 0)` (deltaEOK 0.0859 after mapping). Files are flat
      in `Components/` (`WideGamut.tsx`, `wideGamutSample.ts`), per the no-folder-without-
      subcomponents rule. Rendered in headless Chrome on sRGB and P3 profiles: facts list,
      JND verdict, and the clipping notice only on sRGB. Claims 23-26 added to the review.

- [x] 10. Build "Channels in any space": a space picker that drives labelled sliders from task 7
      and `setChannel`; focus stays on the picker when the sliders change; the sample shows only
      changed channels — new `src/ts/Components/SetChannels.tsx`, `setChannelsSample.ts`,
      `setChannelsSample.test.ts` (standard)
      Verify: switching spaces resets sliders to the color's values in that space; a gray in
      oklch shows hue as `none`; `npm test` covers each offered space, a `none` hue, and alpha.
      Done: with no slider moved, the sample reads each channel with `getChannel`; once one
      moves it shows the `setChannel` chain and its output. Checked headlessly over CDP:
      slider move updates label and sample; switching to hsl resets sliders to 210/50/40 and
      focus stays on the space picker; a gray in oklch shows hue `none` (`aria-valuetext`).
      Samples print raw floats (e.g. hsl s `49.999999999999986`), as the library returns them.

- [x] 11. Build "Mix" (new, v2 `MixColors.tsx` as reference): space and hue-method pickers
      (hue only for polar spaces), a gradient strip of steps with an accessible description,
      `contrast` as a number, explainer, no Sass note — new `src/ts/Components/MixColors.tsx`,
      `mixSample.ts`, `mixSample.test.ts` (standard)
      Verify: srgb and oklab strips for blue and yellow visibly differ; `npm test` covers each
      space, each hue method, and weights 0, 50 and 100.
      Done: defaults blue + yellow, weight 50, oklab. Shows the chosen-space gradient plus an
      sRGB gradient for comparison; the sample omits options for the default oklab mix and
      passes `hue` only for polar spaces. Weight is now the share of Color 1 (v2 demo passed
      the colors reversed). Headless check: oklab middle `oklab(0.71 -0.052 -0.056)` vs sRGB
      `rgb(128, 128, 128)`; hue picker appears for oklch only; `longer` flips the middle hue
      from 187 to 7 degrees; contrast `8.00:1`. Note: CSS `color-mix()` is CSS Color 5, so
      claim 29 cites that spec, not Color 4.

- [x] 12. Build "Perceptual adjustments": a lighten/darken scale plus analogous, triadic and
      split-complement harmonies, all OKLCH, with an explainer —
      new `src/ts/Components/PerceptualAdjust.tsx`, `perceptualSample.ts`,
      `perceptualSample.test.ts` (standard)
      Verify: scale steps share an OKLCH hue; a gray input leaves harmonies unchanged;
      `npm test` covers a saturated color, a gray, and an out-of-sRGB color.
      Done: default `oklch(0.6 0.15 30)`, step slider 1-20, a 7-step scale and three harmony
      rows of labelled chips. Headless render confirms the scale keeps hue 30 and the
      harmony hues. Claims 32-35 added to the review.

- [x] 13. Build "Readability" (new, v2 `AdjustAlpha.tsx` as reference): `setAlpha` with 0-1
      values, `readableColor` text over the swatch, and the `contrast` number —
      new `src/ts/Components/AdjustAlpha.tsx`, `alphaSample.ts`, `alphaSample.test.ts`
      (standard)
      Verify: `npm test` covers alpha 0, 0.5 and 1, and asserts no sample passes `setAlpha` a
      value above 1.
      Done: titled "Alpha and readable text"; text over a checkerboard preview, the text
      color, and its contrast with the opaque color. `CONTRAST_DIGITS` moved to
      `buildSample.ts` (shared with mix). Headless check: alpha 0.2 gives
      `rgba(51, 102, 153, 0.2)` with white text and 6.00:1; yellow switches to black, 19.56:1.
      Note for task 21: at low alpha the preview text is deliberately hard to read (it shows
      why alpha matters); treat it as demo content in the AA review, not page text.

- [x] 14. Explainer review, independent pass: collect every factual claim from the explainers
      and format notes into a table with the quoted spec sentence it rests on; a reviewer agent
      (opus) checks each claim against the pinned spec and marks agree, disagree or unsupported
      — new `docs/plans/2026-12-10-explainer-review.md` (complex)
      Verify: every claim has a quote; disagree and unsupported items are fixed or removed.
      Done: reviewer fetched the pinned CRD (confirmed dated 2026-12-07) and CSS Color 5 for
      `color-mix()`. Corrected: rgb channels "gamma-encoded level", not "amount of light";
      hsl covers sRGB only within 0-100%; chroma "roughly, the amount of color", not
      "colorfulness"; swatch notice says "shows an approximation" (spec asks for gamut
      mapping; clipping was only observed in Chrome/Firefox); `toGamut` is one of three
      spec algorithms (binary search), and 0.02 is that algorithm's JND; softer JND verdicts;
      chroma can only exceed its range upward; hwb comment in `colorSpaces.ts`; oklab mixing
      gives a less gray (not gray-free) middle; perceptual demo notes very light/dark steps
      may be approximated; WideGamut's "already inside sRGB" branch now tests `inGamut`.
      Open: claim 37, `readableColor` threshold (see Open questions).

- [x] 15. Wire the six demos into `App` in page order — `src/ts/Components/App.tsx` (simple)
      Verify: `npm run build`, `npx eslint .`, `npx prettier --check src index.html` and `npm test` pass; no
      console errors in `npm run dev`.
      Done: all checks pass (87 tests); on `npm run dev` the six sections render in order and
      the DevTools protocol reports no console errors, warnings or exceptions.

- [x] 16. Rewrite the hero tagline, `<meta name="description">`, the intro example (a v3-only
      call with real output) and add a short "What's new in 3.0" list linking to the migration
      notes — `index.html` (standard)
      Verify: the intro example is covered by a sample test; each "What's new" item has a
      matching CHANGELOG entry.
      Done: new example `darken(oklch(0.7 0.2 150), 20)` then `toGamut(…, "srgb")`; its
      comments use the `// →` marker and `introExample.test.ts` runs it straight from
      `index.html` (mutation-checked). "What's new" has five items, each from the 3.0.0
      CHANGELOG (syntaxes, wide gamut + gamut mapping, OKLCH manipulation, any-channel access,
      clean break). Two things only correct after release, now checked in task 23: the
      migration link `CHANGELOG.md#300` (today's heading `3.0.0 (Unreleased)` anchors as
      `#300-unreleased`, and `main` doesn't have it yet), and `npm install @jgleman/color-box`,
      which installs 2.x until 3.0.0 is `latest`.

- [x] 17. Update PRODUCT.md: positioning (date-fns for colors + CSS Color 4), teaching the
      formats as part of the purpose, capabilities, accepted inputs — `PRODUCT.md` (simple)
      Verify: every capability listed exists on the page.
      Done: purpose (teaching the formats, accuracy rule), positioning (CSS Color 4 as the
      headline under the date-fns identity), the six demos, accepted inputs, native-space
      swatches, and tested samples. "Evidence on hand" no longer says the intro example
      matches the library README: the new example is v3-only and tested instead; the
      library README may want the same example.

- [x] 18. **Checkpoint (maintainer):** review the task 14 table (claim beside its spec quote)
      and the "when to use" guidance (standard)
      Verify: the maintainer approves; corrections applied and `npm test` passes.
      Round 1 (2026-12-11): maintainer found four more; all applied. Swatch notice is now
      "This color may be approximated on your display." (Media Queries 4 `color-gamut` is
      approximate; `canDisplay` renamed `fitsDisplayGamut`); lighten/darken text says
      lightness is clamped to 0-1 (endpoint test added); the wide-gamut "unchanged"
      verdict needs a mapping distance of exactly 0 (`describeMapping`, near-edge test);
      hsl out-of-range "can" leave sRGB. Ledger updated (claims 20, 33, 40, new 42).
      Approved 2026-12-11, with one more change: the wide-gamut "Inside sRGB" row is
      labelled "(within tolerance)". Claim 37 is being fixed in color-box for a second alpha.

### Phase 2: visual direction

- [x] 19. Run impeccable to propose visual directions for the working page; the maintainer
      picks one (complex)
      Verify: the chosen direction is recorded; it keeps `public/colorbox-logo.svg` and
      `public/colorbox.svg`.
      Done: mode Read (maintainer's answer: success is "CSS Color 4 clicked"; must not feel
      like a SaaS landing, use color as decoration, or get in the way of the demos). Chosen:
      "Press Check" (printer's press-check sheet: control-strip masthead, plate-numbered
      rail, crop-marked plates, one magenta accent for wayfinding). Code-led (no image
      generation). Direction contract in `.impeccable/surfaces/index-html.md`; chosen sketch
      `.impeccable/mocks/decision/assigned.html`.

- [x] 20a. Apply the direction to the page shell: header, intro example, "What's new", install
      and footer — `index.html`, `src/css/index.css` (standard)
      Verify: `npm run build` passes; both color schemes render.
      Done: tokens (11-step OKLCH neutral ramp, magenta wayfinding accent, dark "viewing booth"),
      control-strip masthead, Barlow Condensed (self-hosted, `src/assets/fonts/`) for openers,
      sticky plate rail (`PlateRail.tsx` via a portal, numbers from `src/ts/Util/plates.ts`,
      tracks the current plate), Plate 00 with crop marks and the toGamut result chip, install
      close and footer. Added the demo section ids here (needed by the rail). New copy beside the
      example (`oklch(0.509 0.155 146)` after toGamut) checked against the library.

#### Amendment (2026-12-11): teaching for readers new to color

The maintainer found the page confusing for someone not versed in color. Reader: any developer,
including one who has barely written CSS. Chosen fixes: a primer plate and inline term
definitions. Not chosen: rewriting the demo explainers or reordering the demos. Done before
20b–d, because the new copy changes the layouts those tasks style.

Approach:
- One glossary in `src/ts/Util/glossary.ts` (`{ id, term, definition }`) is the only source of
  definitions. The term ids form a union type, so a note pointing at a missing term fails tsc.
- `MarginNote` (in `src/ts/Components/`) defines a term where it first appears in each plate.
  It sits in the right margin on wide screens and inline after the paragraph on narrow ones. It
  links to the glossary entry. Plate 00 (static HTML) links its terms to the glossary instead.
- A new plate "Color basics" goes after the example and becomes 01; the demos become 02–07. It
  covers, each with a figure: a color is numbers (rgb and hex); a color space is a way of
  writing those numbers (one swatch, several notations); gamut (sRGB versus Display P3); why
  OKLCH (a row of HSL colors at the same lightness that don't look equally light, against an
  OKLCH row that does); and what changing a color perceptually means, linking to the demos.
  Figure values are computed by the library and tested.
- A "Glossary" section goes after the demos (unnumbered, in the rail like Install).
- Every new definition and primer claim joins the review ledger with evidence, gets an opus
  fact-check, and needs maintainer approval, under the same accuracy rule as phase 1.

- [x] 19a. Glossary data and tests — `src/ts/Util/glossary.ts`, `glossary.test.ts` (standard)
      Verify: tests check ids are unique, every definition is one or two sentences and uses no
      term without a glossary entry of its own.
      Done: 29 terms. Tests check unique terms, one or two sentences each, and anchors; the
      deltaEOK entry reads its 0.02 from `wideGamutSample.ts`. "Uses no term without an entry of
      its own" was checked by hand, not by a test.
- [x] 19b. `MarginNote`, the Glossary section, and the rail entry — `MarginNote.tsx`,
      `Glossary.tsx`, `PlateRail.tsx`, `plates.ts`, `App.tsx` (standard)
      Verify: render tests; at 1440px notes sit in the margin, at 390px inline; every note
      link reaches its glossary entry.
      Done as `AnnotatedText.tsx` (text plus its notes in one component) instead of
      `MarginNote.tsx`; `Glossary.tsx`; rail gains Glossary; the example, glossary and install ids now live in `plates.ts`.
      Notes in the margin at 1440px, inline at 390px, no horizontal scroll.
- [x] 19c. The Color basics plate — `ColorBasics.tsx`, `colorBasicsSample.ts` and test (complex)
      Verify: test checks the figure values against the library (the HSL row varies in OKLCH
      lightness, the OKLCH row doesn't); renders in light and dark; P3 figure carries the
      "may be approximated" note on sRGB displays.
      Done: four parts (three numbers, many notations, gamut, why OKLCH) plus a "Try it below"
      list built from `plates.ts` summaries. Comparison chroma is 0.1 (cyan leaves sRGB above
      about 0.11 at L 0.7). Dark mode not yet captured.
- [x] 19d. Term notes in Plate 00 and the six demos' explainers — `index.html`, demo
      components (standard)
      Verify: every glossary term used in a plate is defined at its first use in that plate.
      Done: Plate 00 has two hand-written note blocks (explanation, What's new);
      `indexNotes.test.ts` fails if they drift from `glossary.ts`. The margin layout is now a
      container query (54rem), so notes stack inside the v2 demo cards until 20d widens them.
      The format explorer gained a one-sentence intro (new claim for 19e) and notes for the
      shared terms only; each row's summary already defines its own space. Wide gamut's
      "more saturated colors" gets no saturation note, since the glossary's saturation is
      HSL's measure; flagged for 19e.
- [x] 19e. Fact-check: add the new claims to `docs/plans/2026-12-10-explainer-review.md`,
      opus fact-check, maintainer approval (complex)
      Verify: every new claim has evidence and an approved verdict.
      Done: claims 43-100 and G9-G11 added and reviewed (opus). Maintainer rewrote the opening
      and Plate 00 immutability lines, took 7 corrections and 6 suggestions, approved the rest.
      Open: the CHANGELOG `#300` migration link lands on 2.0.4 until `main` has a 3.0.0 section.
- [x] 19f. Update PRODUCT.md's audience and teaching sections for readers new to color
      — `PRODUCT.md` (simple)
      Verify: prettier, tsc, eslint, `npm test`, `npm run build` pass; headless run with no
      console errors.
      Done: Users now assumes any developer; Product Purpose describes the primer, margin notes
      and glossary; Positioning leads with "A JavaScript and TypeScript library for working
      with colors" and makes date-fns a subline; page order lists the primer and glossary.
      Checks green (109 tests); headless at 1440 and 390 with no console problems.

- [x] 20b. Apply the direction to the shared pieces: `ColorSwatch`, `ColorField`, `CodeSample`,
      `CopyToClipboard` (standard)
      Verify: `npm run build` passes; swatch P3 rendering from task 6 still checks out.
      Done: square, ruled pieces on the semantic tokens; code samples sit in a crop-marked
      `.plate` like Plate 00; copy buttons take their parent's color and turn accent on hover
      (accent on the code ground is 3.2:1 light, 7.9:1 dark). Added `--color-error` (5.6:1
      light, 6.3:1 dark). Swatch values now scroll beside the copy button instead of under it.
      P3 check: the wide-gamut original paints `color(display-p3 0 1 0)`, result
      `rgb(0, 251, 41)`. The demos' own labels and selects are still v2 until 20c/d.

- [x] 20c. Apply the direction to the format explorer (standard)
      Verify: `npm test` passes; VoiceOver row order from task 8b unchanged.
      Done: new shared `PlateOpener` (number and title from `plates.ts`; Color basics uses it
      too). Rows are ruled entries with an h3 name (was h4; the order test follows), a boxed
      value with its copy button, an accent marker on the out-of-gamut note, and right-aligned
      channel values. `AnnotatedText` gained an `after` slot: on wide screens the notes run
      beside the controls and rows instead of leaving a gap above them; on narrow ones the
      notes follow the intro. Row DOM order unchanged (test green); VoiceOver itself not run.

- [x] 20d. Apply the direction to the remaining five demos (standard)
      Verify: `npm run build`, `npx eslint .`, `npx prettier --check src index.html` and `npm test` pass;
      every demo works in `npm run dev`.
      Done: each demo is a left-aligned plate with a `PlateOpener`; controls and code sample
      sit in `AnnotatedText`'s `after` slot so the notes run beside them on wide screens.
      Labels, selects, gradient and chip strips moved to the tokens; the five copies of the
      teal link class became one `LINK_CLASSES` in `@util/linkClasses`. Checked against the
      built page (vite preview) rather than `npm run dev`: a headless run changed each demo's
      inputs and every code sample updated; the invalid-color error shows. Phones still get
      all notes before the controls (up to 10 in mix and wide gamut).

- [x] 21. Run impeccable's finish review and fix the material findings, including WCAG AA
      contrast in light and dark (standard)
      Verify: no open material findings; AA contrast checked in both modes; P3 swatches checked
      on the MacBook display.
      Done: finish reviewer (from captures in `.impeccable/review/`; it doesn't render) found the
      light slider track at 1.94:1 (now hand-drawn, 8.5:1), a blue-tinted paper (ramp moved to
      hue 128, paper = #f5f6f4), the dark logo on a white box (now `colorbox-logo-dark.svg`), and
      a text-glyph warning in accent (now a drawn icon in ink). All contrast pairs pass AA in both
      modes (`contrast.json`, lowest 5.57:1). Added on request: a light/dark theme button
      (follows the system until overridden). P3: maintainer confirmed on the MacBook in Safari;
      Firefox there reports no P3 and shows both greens alike. DESIGN.md + `.impeccable/design.json`
      written by the documenter; its color names and the sidecar's accent/error ramps are
      invented, not derived. Nits left as-is: last valid color held while input is invalid,
      focus ring outside the error border, crop marks on code only, phone rail current marker.

- [x] 22. Final branch review with the `reviewer` agent against this plan (standard)
      Verify: findings fixed or explicitly accepted by the maintainer.
      Done (2026-12-11): one must-fix, demos not announcing results. The swatch takes an
      opt-in `isAnnounced` (mix, channels), perceptual announces its first darken/lighten
      step and alpha its result. Fixed nits: harmony chips' `role="img"` moved off the `<li>`;
      `forced-color-adjust-none` on the primer swatches and the plate 00 figure; ColorSwatch,
      MixColors, PerceptualAdjust and ColorBasics now folders with their private subcomponents
      in their own files; `NOTATION_PRECISION` reused; theme script falls back to `addListener`;
      PRODUCT.md matches the approved "return a new Color object" and "eight formats" wording.
      FormatRow now trusts the written value: `inGamut` has a tolerance `formatColor`'s hsl/hwb
      fallback lacks, so `color(srgb 1.00005 0.5 0.5)` was "in gamut" but written as
      color(srgb …) without the note (worth raising in the library). Copy that had drifted from
      the ledger (glossary hue, CIE Lab; guidance G3, G5-G8) was approved as on the page.
      Noted, not changed: `.impeccable/` mocks and review captures are git-ignored.

- [x] 22b. **When the second alpha is published:** pin it (exact version), re-run
      `npm test` and `npm run build`, and re-check claim 37 (`readableColor` near the
      0.179129 crossover, e.g. `#008909` should pick white) and the hsl/hwb serialisation fix
      from task 8a (P3 red's `hsl()` row should no longer be a string browsers clamp) —
      `package.json`, `package-lock.json` (simple)
      Verify: tests pass; both library fixes observed; the review ledger's claim 37 updated.
      Done 2026-12-11 with 3.0.0-alpha.1: tests and build pass. Claim 37 fixed (`#008909`
      picks white) and the ledger updated. hsl/hwb outside sRGB now come out as
      `color(srgb …)`, so the explorer's hsl and hwb rows got a note saying why (test in
      `FormatRow.test.tsx`); that note's claim joins the ledger in 19e.

- [ ] 23. **At release:** move to `"@jgleman/color-box": "^3.0.0"` and re-run all checks, after
      the v3 docs are deployed — `package.json`, `package-lock.json` (simple)
      Verify: `npm test` and `npm run build` pass; the badge shows 3.0.0; every function link on
      the page returns 200, including 3.0-only functions such as `parseColor` and `setChannel`.
      Also: the "migration notes" link lands on the 3.0.0 section of `CHANGELOG.md` on `main`,
      and `npm view @jgleman/color-box dist-tags.latest` is 3.0.0 (the page's install command
      installs `latest`).

## Risks

- **The v3 API changes between the prerelease and 3.0.0.** Early warning: CHANGELOG changes on
  the `v3.0` branch after the pin. Task 23 re-runs the sample suite.
- **Explainer text is wrong, and the maintainer is learning the topic.** Early warning: a claim
  that can't be tied to a quoted spec sentence in task 14, or a reviewer-agent disagreement.
- **Browsers clip, not map, colors outside the screen's gamut** (confirmed in Chrome and Firefox,
  task 6). Safari unverified; the explainers say "browsers" only for what was observed.
- **Wide-gamut demos look broken on sRGB screens.** Early warning: task 6's emulated-sRGB check
  doesn't show the notice.
- **Channel ranges drift from the library**, because they're copied, not exported. Early
  warning: a slider at its maximum produces a value written as `color(xyz-d65 …)`.
- **Links to 3.0-only functions 404** if the demo deploys before the v3 docs. Early warning:
  task 23's link check.
- **Vitest 5 doesn't support Vite 8 or the project's TS setup.** Early warning: task 4 install
  warnings or a failing smoke test. Fallback: `node --test` with relative imports.
- **The demo imports most of the library**, weakening the tree-shaking message. Early warning: a
  sample that imports more than the functions it calls.
- **Phase 2 restyle breaks phase 1 behavior.** Early warning: `npm test` or the VoiceOver check
  fails in task 20.

## Open questions

- Swatch warnings (2026-12-11): the swatch is 22rem wide and shows two always-present status rows
  (sRGB; Your display) so it never changes height. A floating callout that appears only on a
  warning was tried and set aside: "not great". Revisit later.

- **Resolved in 3.0.0-alpha.1 (both parts; commit 2acf90d in color-box).** Found in task 14,
  library (color-box), not the demo: `readableColor` uses a luminance
  threshold of `0.1791`; the exact black/white contrast crossover is
  `Math.sqrt(0.0525) - 0.05` = 0.179129. Colors in between (e.g. `#008909`, `#017ac4`) get black
  although white has slightly more contrast (4.58294 vs 4.58221). Fix in color-box, or the demo's
  "whichever has more contrast" needs "(near-ties go to black)". Also: the comment in
  `color-box/src/internal/gamut.ts:20` cites anchor `#binsearch`, which doesn't exist in the
  pinned CRD (`#GMA-Binary-local-MINDE`, `#pseudo-binsearch`).

- **Resolved in 3.0.0-alpha.1 (hsl/hwb outside sRGB are written as `color(srgb …)`).**
  Found in task 8a: for out-of-sRGB colors, `formatColor`
  writes hsl/hwb strings that Chrome 158 clamps to a different color. P3 red written as
  `hsl(356.51734 152.34574% 43.31622%)` computes to `rgb(221, 0, 13)`, and
  `hwb(356.51734 -22.6742% -9.30664%)` to `rgb(255, 0, 15)`. `color(srgb …)`, `lab()` and
  `oklch()` round-trip unchanged. This looks like a library bug (its own parser accepts
  these, browsers don't). Options: fix in color-box before 3.0.0 (write `color(xyz-d65 …)`
  as for other out-of-range values), or have the explorer flag those rows as "browsers
  read this as a different color". Firefox not yet checked.

- Deploy on the prerelease, or wait for 3.0.0? Doesn't block any task before 15.
