// The header and pre-paint theme script both pages share. Vite's HTML plugin (vite.config.ts)
// swaps the markers in each page's HTML for this markup at build and dev time, so the header is
// static HTML that reads without JavaScript, written once. Only the theme button and the
// install command's copy button are mounted by React afterwards (mountShared.tsx).
import { SYSTEM_DARK_QUERY, THEME_ATTRIBUTE, THEME_STORAGE_KEY } from "./theme";

export const THEME_INIT_MARKER = "<!-- site-theme-init -->";
const HEADER_PATTERN = /<!-- site-header: (\S+) -->/g;
/** Where a page shows the version outside its header (the library page's intro). */
export const VERSION_MARKER = "<!-- library-version -->";
export const FOOTER_MARKER = "<!-- site-footer -->";

export function headerMarker(page: string): string {
  return `<!-- site-header: ${page} -->`;
}

type Page = "library" | "learn";

interface PageHeader {
  /** Path from the base to this page. */
  path: string;
  lede: string;
  /** The library's logo is its page title; Learn has its own h1. */
  isLogoTitle: boolean;
  /** False where the page shows the version itself, through VERSION_MARKER. */
  hasVersion: boolean;
  switchTo: Page;
  switchLabel: string;
}

const PAGES: Record<Page, PageHeader> = {
  library: {
    path: "/",
    lede: "A JavaScript and TypeScript library for working with colors.",
    isLogoTitle: true,
    hasVersion: false,
    switchTo: "learn",
    switchLabel: "Learn about color",
  },
  learn: {
    path: "/learn/",
    lede:
      "A JavaScript and TypeScript library for working with colors. Learn about color " +
      "explains how browsers handle color, one concept at a time.",
    isLogoTitle: false,
    hasVersion: true,
    switchTo: "library",
    switchLabel: "Back to the library",
  },
};

function isPage(page: string): page is Page {
  return Object.hasOwn(PAGES, page);
}

interface ShellOptions {
  /** Vite's base, without a trailing slash, e.g. "/color-box". */
  base: string;
  version: string;
}

const INSTALL_COMMAND = "npm install @jgleman/color-box";

function themeInitScript(): string {
  return `<script data-theme-init>
      // Runs before first paint so a saved theme never flashes the other one. Without a saved
      // choice it follows the system, live. Generated from src/ts/Util/siteShell.ts.
      (function () {
        var KEY = "${THEME_STORAGE_KEY}";
        var ATTR = "${THEME_ATTRIBUTE}";
        var query = window.matchMedia("${SYSTEM_DARK_QUERY}");
        function stored() {
          // Storage can throw in private modes; treat that as no saved choice.
          try {
            return localStorage.getItem(KEY);
          } catch (e) {
            return null;
          }
        }
        function apply() {
          var saved = stored();
          var isSaved = saved === "light" || saved === "dark";
          var theme = isSaved ? saved : query.matches ? "dark" : "light";
          document.documentElement.setAttribute(ATTR, theme);
        }
        apply();
        // Safari before 14 has only the older addListener.
        if (query.addEventListener) query.addEventListener("change", apply);
        else query.addListener(apply);
      })();
    </script>`;
}

const REGISTRATION_TARGET = `<span class="strip-target"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="10" cy="10" r="6" /><circle cx="10" cy="10" r="2.5" /><path d="M10 0v20M0 10h20" /></svg></span>`;

const RAMP = Array.from(
  { length: 11 },
  (_, zone) => `<span class="bg-zone-${zone}"></span>`,
).join("");

// The control strip prints the page's own palette: process inks, the 11-step OKLCH lightness
// ramp every neutral comes from, and the Display P3 primaries.
const CONTROL_STRIP = `<div class="control-strip" aria-hidden="true">
        ${REGISTRATION_TARGET}
        <span class="bg-[#00a0e0]"></span>
        <span class="bg-[#e6007e]"></span>
        <span class="bg-[#ffed00]"></span>
        <span class="bg-zone-0"></span>
        <span class="strip-label">L</span>
        ${RAMP}
        <span class="strip-label">P3</span>
        <span class="bg-[color(display-p3_1_0_0)]"></span>
        <span class="bg-[color(display-p3_0_1_0)]"></span>
        <span class="bg-[color(display-p3_0_0_1)]"></span>
        ${REGISTRATION_TARGET}
      </div>`;

function arrow(isBack: boolean): string {
  const rotate = isBack ? " rotate-180" : "";
  return `<svg aria-hidden="true" viewBox="0 0 16 16" class="h-4 w-4 flex-none${rotate}" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>`;
}

/** One link to the other page, drawn like the theme button so it reads as a control. */
function pageSwitch(header: PageHeader, base: string): string {
  const target = PAGES[header.switchTo];
  const isBack = header.switchTo === "library";
  const label = `<span>${header.switchLabel}</span>`;
  return `<nav aria-label="Site">
            <a href="${base}${target.path}" class="flex h-9 items-center gap-2 border border-rule bg-paper px-3 text-sm font-semibold whitespace-nowrap text-ink no-underline hover:border-accent hover:text-accent">
              ${isBack ? arrow(true) + label : label + arrow(false)}
            </a>
          </nav>`;
}

function versionBadge(version: string, visibility: string): string {
  return `<span class="${visibility} border border-rule px-2 py-0.5 font-mono text-xs whitespace-nowrap tabular-nums">v${version}</span>`;
}

function siteHeader(
  header: PageHeader,
  { base, version }: ShellOptions,
): string {
  // The dark logo is the same artwork with the black wordmark in paper white (#f5f6f4); the
  // theme, not the system, picks which shows, so the toggle switches it too. Image URLs stay
  // root-relative: Vite adds the base to them, as it does for the favicon.
  const logo = `<a href="${base}${PAGES.library.path}" class="block">
            <img alt="color-box" src="/colorbox-logo.svg" class="logo-light h-7 w-auto md:h-9" width="366" height="50" />
            <img alt="color-box" src="/colorbox-logo-dark.svg" class="logo-dark h-7 w-auto md:h-9" width="366" height="50" />
          </a>`;
  const pageLink = pageSwitch(header, base);

  // Two balanced rows: identity and theme, then what it is and how to install it. On phones the
  // page link and version (where the header has one) move down beside the install command, out
  // of the logo row.
  return `<header class="border-b border-rule">
      ${CONTROL_STRIP}
      <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 gap-y-4 px-5 py-5 md:px-12">
        <div class="flex items-center gap-4">
          ${header.isLogoTitle ? `<h1>${logo}</h1>` : logo}
          ${header.hasVersion ? versionBadge(version, "hidden sm:inline") : ""}
        </div>
        <div class="flex items-center gap-3 justify-self-end">
          <div class="hidden sm:block">${pageLink}</div>
          <span data-theme-toggle></span>
        </div>
        <p class="col-span-2 max-w-[60ch] text-pretty text-ink-soft lg:col-span-1">${header.lede}</p>
        <div class="col-span-2 flex flex-wrap items-center gap-3 lg:col-span-1 lg:justify-self-end">
          <div data-install class="flex items-center gap-4 bg-code px-3 py-2 text-zone-10">
            <code class="font-mono text-sm">${INSTALL_COMMAND}</code>
            <span class="h-5 w-5 flex-none text-zone-7"></span>
          </div>
          <div class="sm:hidden">${pageLink}</div>
          ${header.hasVersion ? versionBadge(version, "sm:hidden") : ""}
        </div>
      </div>
    </header>`;
}

// The year is the reader's local year, set as the footer is parsed; without JavaScript it's
// blank, which reads fine ("© Jason Gleman").
function siteFooter(): string {
  return `<footer class="flex flex-col gap-4 border-t border-rule px-5 py-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between md:px-12">
      <p class="flex items-center gap-2">
        <a href="https://jgleman.com"><img alt="jgleman.com" src="https://jgleman.com/robot.png" width="25" height="25" /></a>
        &copy; <span data-year></span> Jason Gleman
      </p>
      <p>
        <a class="underline hover:text-ink" href="https://github.com/jgleman/color-box-demo">color-box demo on GitHub</a>
      </p>
      <script>
        document.querySelector("[data-year]").textContent = new Date().getFullYear();
      </script>
    </footer>`;
}

/**
 * Replaces the theme-script, header, version and footer markers in a page's HTML.
 * @throws if a header marker names a page that isn't in PAGES.
 */
export function injectSiteShell(html: string, options: ShellOptions): string {
  return html
    .replace(THEME_INIT_MARKER, () => themeInitScript())
    .replace(FOOTER_MARKER, () => siteFooter())
    .replace(VERSION_MARKER, () =>
      versionBadge(options.version, "inline-block"),
    )
    .replace(HEADER_PATTERN, (_, page: string) => {
      if (!isPage(page))
        throw new Error(`Unknown page in site-header marker: ${page}`);
      return siteHeader(PAGES[page], options);
    });
}
