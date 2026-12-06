# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

JavaScript and TypeScript developers evaluating color-box: deciding whether to install it over
another color library. They want to see what it does and what the code looks like.

## Product Purpose

The demo site for the `@jgleman/color-box` library. It lets a developer try the library's functions
in the browser and read the code behind each result. Success is a visitor understanding the library
well enough to decide whether to use it.

## Positioning

date-fns for colors: small, modular functions that take a simple `Color` object and always return a
new one. Immutable, tree-shakable, and typed.

## Operating Context

- Published at https://jgleman.com/color-box/, under the `/color-box` base path.
- The site demonstrates a selection of functions. The full reference is the separate documentation
  site at https://jgleman.github.io/color-box/.
- Library source: https://github.com/jgleman/color-box. The package is installed from npm as
  `@jgleman/color-box`.

## Capabilities and Constraints

- Live demos: mix (with contrast ratio), hue/saturation/lightness, alpha (with `readableColor`),
  lighten/darken, color harmonies (analogous, triadic, split-complement), and RGB channels.
- Color inputs accept hex, RGB, HSL, and CSS named colors.
- Every interactive demo keeps a matching, copyable code sample showing the real library call.
- Every surface supports light and dark modes.
- The displayed version is read from the installed library package at build time, not typed by hand.
- A static site with no backend. The live demos require JavaScript.

## Brand Commitments

- The name is `color-box`, lowercase and hyphenated.
- Keep the existing logo artwork: `public/colorbox-logo.svg` and `public/colorbox.svg`.

## Evidence on Hand

- The working library itself, running in the live demos.
- The introductory code example in `index.html`, which matches the library README.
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
