/** Where a page asks for its pre-rendered React app (learn/index.html's root). */
export const PRERENDER_MARKER = "<!-- prerender -->";

export function hasPrerenderMarker(html: string): boolean {
  return html.includes(PRERENDER_MARKER);
}

/**
 * Replaces the pre-render marker with the app's server-rendered markup.
 * @throws if the page has no marker, so a broken page fails the build instead of shipping empty.
 */
export function injectPrerender(html: string, markup: string): string {
  if (!hasPrerenderMarker(html))
    throw new Error(`No ${PRERENDER_MARKER} marker in the page`);
  return html.replace(PRERENDER_MARKER, () => markup);
}
