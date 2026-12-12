---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/ts/Components"]
---

# Surface brief: the showcase (index.html, /color-box/)

Scope: the library page of the two-page site (plan `docs/plans/2026-12-11-two-page-site.md`).
Mode: Operate-leaning playground. The visitor's success is trying the library on a color of
their own and reading the code behind each result; teaching moves to Learn (`learn/index.html`),
which the panels link to.

Audience and job: JS/TS developers evaluating color-box. Must not feel like a generic SaaS
landing, must not use color as decoration, must not get in the way of dragging, typing or code.

## Direction contract

THESIS: One color, picked on a plane color-box itself paints, proves every function on the page.
The page is a press-check sheet turned into an instrument: a picker, then panels that each check
the picked color against one function. It refuses the hero, the feature grid and the long
explainer.

OWN-WORLD: Unchanged Press Check world (DESIGN.md): zone ramp, one magenta accent for wayfinding,
hairline rules, crop marks on code only, condensed caps for section openers, mono and tabular
figures for values, state as marks. New pieces: a single outlined link button to the other page, the picker's axis ticks and outline key, a sticky bar on the paper ground closed by a rule,
panel openers (caps title plus rule, no number), one-line collapsed code plates.

STORY: The visitor reads the one-line lede, sees six panels already working on one color, opens
the color bar to drag the plane or type a color of their own, watches the panels follow, opens the
code they want, follows a link to Learn for any term, and installs.

FIRST VIEWPORT: Control strip; a two-row header (logo and version opposite a "Learn about color" link button
and the theme button; the lede opposite the install command). Below, the color bar, sticky for the whole page:
swatch, "Every panel below uses your color", the oklch value with a fits/too-vivid mark, and a
"Change color" button; the whole bar opens the picker in a drop-down inside the sticky area
(plane with plain-words axes and key, color field, native L/C/H sliders, one status line with
"Use the closest that fits", the "In code" line). Then the first panel row. Primary action: the
install command, top right.

FORM: Press-check sheet (the world's form, unchanged), recomposed as picker plus panel grid.
seed: none (pinned) "One OKLCH color picker, built with the library and labelled as such, drives a
playground of six panels".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the
verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature interaction and motion: the color bar is always at hand; opening it drops the picker
over the top of the page while the panels stay visible below and recolor live as you drag
(chevron turns in 120ms, none under reduced motion). Escape or Done closes it and returns focus
to the bar.

Built: `index.html` + `src/ts/Components/Playground/` (tasks 8-14). The task 4 mock is deleted; it is in git at cb04f74 (`mock-showcase.html`).

Unresolved: where the swatch warnings live (task 10); the default color (task 9).
