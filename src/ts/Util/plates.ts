/**
 * The numbered plates after the example, in reading order. The rail, each plate's opener and the
 * primer's "where next" list read their number, title and summary from here, so they can't drift
 * apart. Plate 00 (the intro example) and the install close are static HTML in index.html, so
 * the page still reads without JavaScript.
 */
export const DEMO_PLATES = [
  {
    id: "basics",
    title: "Color basics",
    summary: "What a color space and a gamut are, and why OKLCH.",
  },
  {
    id: "formats",
    title: "One color, many formats",
    summary:
      "Any color written in eight CSS formats, and what each number means.",
  },
  {
    id: "wide-gamut",
    title: "Wide gamut",
    summary: "What happens to a color your screen, or sRGB, can't show.",
  },
  {
    id: "channels",
    title: "Channels in any space",
    summary: "Read or change one number of a color, in any space.",
  },
  {
    id: "mix",
    title: "Mix colors",
    summary: "Blend two colors, and see why the space you mix in matters.",
  },
  {
    id: "perceptual",
    title: "Perceptual adjustments",
    summary:
      "Lighter and darker versions of a color, and colors that go with it.",
  },
  {
    id: "alpha",
    title: "Alpha and readable text",
    summary: "Transparency, and picking text that stays readable on a color.",
  },
] as const;

/** Unnumbered and static sections the rail also lists. */
export const EXAMPLE_ID = "example";
export const GLOSSARY_ID = "glossary";
export const INSTALL_ID = "install";

export type PlateId = (typeof DEMO_PLATES)[number]["id"];

/** Plate 00 is the intro example, so demos are numbered from 01. */
export function plateNumber(id: PlateId): string {
  const index = DEMO_PLATES.findIndex((plate) => plate.id === id);
  return String(index + 1).padStart(2, "0");
}
