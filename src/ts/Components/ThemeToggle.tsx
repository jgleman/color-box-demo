import { useEffect, useState } from "react";
import Moon from "@components/Images/Moon";
import Sun from "@components/Images/Sun";
import {
  SYSTEM_DARK_QUERY,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  overrideFor,
  type Theme,
} from "@util/theme";

function currentTheme(): Theme {
  return document.documentElement.getAttribute(THEME_ATTRIBUTE) === "dark"
    ? "dark"
    : "light";
}

function saveOverride(override: Theme | null) {
  // Storage can be unavailable (private modes, blocked cookies); the toggle still works for
  // this page view, it just won't be remembered.
  try {
    if (override === null) localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, override);
  } catch (e) {
    console.warn("Couldn't save the theme choice", e);
  }
}

/**
 * Flips between light and dark. The page starts in the system theme (set before first paint by
 * the inline script in index.html); a choice that differs from the system is remembered, and
 * flipping back to the system's theme forgets it, so the page follows the system again.
 */
function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  // The inline script also updates the attribute when the system theme changes; mirror it.
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [THEME_ATTRIBUTE],
    });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute(THEME_ATTRIBUTE, next);
    saveOverride(
      overrideFor(next, window.matchMedia(SYSTEM_DARK_QUERY).matches),
    );
  }

  // The button names the theme it switches to, so it reads as an action rather than a state.
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 items-center gap-2 border border-rule px-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      {isDark ? "Light mode" : "Dark mode"}
    </button>
  );
}

export default ThemeToggle;
