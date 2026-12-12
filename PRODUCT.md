# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

JavaScript and TypeScript developers evaluating color-box: deciding whether to install it over
another color library. They want to see what it does and what the code looks like.

Assume any developer, including one who has never studied color: they may not know what a color
space, gamut or chroma is. The page must make sense to them without outside reading.

## Product Purpose

The demo site for the `@jgleman/color-box` library. It lets a developer try the library's functions
in the browser and read the code behind each result. Success is a visitor understanding the library
well enough to decide whether to use it.

Since 3.0 the site also teaches the CSS Color 4 formats the library supports: what each format and
its channels mean, and when to pick it. Many evaluators don't know these formats yet, and
understanding them is part of deciding. Teaching text must be accurate; factual claims are checked
against the CSS Color 4 spec revision the library pins (see `docs/plans/`), and advice is labelled
as guidance.

For readers new to color, a short primer (Color basics) comes before the demos, and every color
term is defined where it is first used in each section, in a margin note that links to the
glossary at the end of the page. Definitions live in one place (`src/ts/Util/glossary.ts`) and are
written in plain language: one or two sentences, no unexplained jargon.

## Positioning

A JavaScript and TypeScript library for working with colors, like date-fns but for colors: small,
modular functions that take a simple `Color` object. Functions that return a color always return a
new Color object and leave the input unchanged. Immutable, tree-shakable, and typed. Since 3.0 it
handles every CSS Color 4 format, keeps wide-gamut colors exact in their own space, and adjusts
colors perceptually in OKLCH; that is the headline feature. The page opens by saying what the
library is; the date-fns comparison is a subline, not the headline.

## Operating Context

- Published at https://jgleman.com/color-box/, under the `/color-box` base path.
- The site demonstrates a selection of functions. The full reference is the separate documentation
  site at https://jgleman.github.io/color-box/.
- Library source: https://github.com/jgleman/color-box. The package is installed from npm as
  `@jgleman/color-box`.

## Capabilities and Constraints

- In page order: a static example, the Color basics primer, then live demos: one color in eight
  formats (with channel meanings and guidance), wide gamut (`inGamut`, `toGamut`, `deltaEOK`),
  channels in any space (`getChannel`, `setChannel`), mix in a chosen space and hue method (with
  contrast ratio), perceptual adjustments (lighten/darken scale and analogous, triadic,
  split-complement harmonies), and alpha with `readableColor`. A glossary of every term the page
  uses comes last.
- Color inputs accept any CSS Color 4 color the library parses: hex, named colors, `rgb()`,
  `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()` and `color()`.
- Swatches paint colors in their own space, so wide-gamut colors show as wide gamut on screens that
  can display them, and say when the screen can't.
- Every interactive demo keeps a matching, copyable code sample showing the real library call. Its
  output comments are real library output, and the samples are run in tests.
- Every surface supports light and dark modes. The page follows the system setting; a header
  button overrides it and is remembered until flipped back to match the system.
- The displayed version is read from the installed library package at build time, not typed by hand.
- A static site with no backend. The live demos require JavaScript.

## Brand Commitments

- The name is `color-box`, lowercase and hyphenated.
- Keep the existing logo artwork: `public/colorbox-logo.svg` and `public/colorbox.svg`.

## Evidence on Hand

- The working library itself, running in the live demos.
- The introductory code example in `index.html`, which is run in tests.
- The library is MIT licensed.
- No testimonials, adoption figures, benchmarks, bundle-size measurements, or comparisons with other
  libraries are on hand. Do not invent them.

## Product Principles

1. Show the library working; a live result is stronger than a claim about it.
2. Keep result and code together, so a developer can see which call produced which color.
3. Code samples must be correct as copied. An evaluator will judge the library by them.
4. Help visitors decide, then send them to the documentation for the full reference.

## Accessibility & Inclusion

WCAG AA is the required standard for the whole site, in both light and dark modes.
