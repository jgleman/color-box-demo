export type Theme = "light" | "dark";

/**
 * localStorage key for the visitor's override. The inline script in index.html's <head> reads
 * the same key before first paint; `theme.test.ts` checks the two stay in step.
 */
export const THEME_STORAGE_KEY = "color-box-theme";

/** The attribute on <html> that the CSS keys dark mode off. */
export const THEME_ATTRIBUTE = "data-theme";

export const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/** The theme to show: a valid stored override wins, otherwise the system setting. */
export function resolveTheme(
  stored: string | null,
  isSystemDark: boolean,
): Theme {
  if (isTheme(stored)) return stored;
  return isSystemDark ? "dark" : "light";
}

/**
 * What to store after the visitor picks `chosen`. Picking the system's own theme clears the
 * override (null), so the page goes back to following the system.
 */
export function overrideFor(
  chosen: Theme,
  isSystemDark: boolean,
): Theme | null {
  const system: Theme = isSystemDark ? "dark" : "light";
  return chosen === system ? null : chosen;
}
