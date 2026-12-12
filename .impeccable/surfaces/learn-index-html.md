---
version: 1
slug: "learn-index-html"
primary_target: "learn/index.html"
related_targets: ["src/ts/Components/Learn"]
---

# Surface brief: Learn about color (learn/index.html, /color-box/learn/)

Scope: the Learn page of the two-page site (plan `docs/plans/2026-12-11-two-page-site.md`).
Mode: Read. The reader's success is understanding one concept at a time (gamut, chroma, contrast)
well enough to use it in CSS and color-box; any card can be landed on directly from a link.

Audience and job: developers who have never studied color, arriving from a showcase panel or a
search. Every claim is fact-checked; the text is in the built HTML and reads without JavaScript.

## Direction contract

THESIS: Every concept is a plate that shows the idea before it explains it. Learn is the
press-check sheet's reference binder: numbered chapters, cards with their own link, a figure
beside plain-language text. It refuses the docs-site look (sidebar of links, wall of prose,
callout boxes).

OWN-WORLD: Unchanged Press Check world (DESIGN.md). New pieces: a chapter rail in the plate rail's
vocabulary that opens the current chapter to its cards (on phones a one-line disclosure naming
the current chapter); concept cards with a mono index link and sentence-case title on a rule;
optional In CSS / Your browser / In color-box rows under soft rules; the live check drawn as
a check or cross icon with Yes/No words (squares read as checkboxes).

STORY: The reader lands on a card, sees the figure, reads two or three sentences, checks what
their own browser supports, follows the link to try it in the showcase, or moves on through the
chapter.

FIRST VIEWPORT: Control strip and the shared two-row header, with "Back to the library" in
place of "Learn about color". Rail at left
(17rem) with chapter 4 open; at right the "Learn about color" title, the intro, then the chapter opener
(display number, caps title, rule) and the first card's figure beside its text. Primary action:
following a card's link to its showcase panel.

FORM: Press-check sheet (the world's form), as a chaptered reference.
seed: none (pinned) "Every concept is a card with its own link that *shows* the idea".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the
verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature interaction and motion: the rail marks the current chapter and card as you scroll
(120ms tick fill, none under reduced motion); live checks fill in after load.

Built: `learn/index.html` + `src/ts/Components/Learn/` (task 16). The task 4 mock is deleted; it is in git at cb04f74 (`mock-learn.html`).

Unresolved: the card list and chapter lengths (task 15).
