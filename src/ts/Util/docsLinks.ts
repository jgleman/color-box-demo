/** The color-box documentation site. `index.html` links here directly as well. */
export const DOCS_URL = "https://jgleman.github.io/color-box/";

/**
 * Where function reference pages live under `DOCS_URL`. The live docs describe 2.x until the
 * 3.0 release, so pages for functions new in 3.0 (`parseColor`, `setChannel`, ...) 404 until
 * the v3 docs are deployed.
 */
const FUNCTION_PAGES_PATH = "api/functions/";

/** The reference page for one library function, e.g. `functionDocsUrl("mix")`. */
export function functionDocsUrl(name: string): string {
  return `${DOCS_URL}${FUNCTION_PAGES_PATH}${name}.html`;
}
