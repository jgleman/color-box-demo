// Mounts the React parts of the shared header (src/ts/Util/siteShell.ts) on either page: the
// theme button and the copy buttons beside each install command. Everything else in the header
// is static HTML.
import React from "react";
import ReactDOM from "react-dom/client";
import CopyToClipboard from "@components/CopyToClipboard";
import ThemeToggle from "@components/ThemeToggle";

export function mountShared() {
  // Each install command is static HTML so it shows without JavaScript; only its copy button
  // needs React.
  document.querySelectorAll("[data-install]").forEach((install) => {
    const command = install.querySelector("code") as HTMLElement;
    const copySlot = install.querySelector("span") as HTMLElement;

    ReactDOM.createRoot(copySlot).render(
      <React.StrictMode>
        <CopyToClipboard
          label="install command"
          value={command.innerText.trim()}
        />
      </React.StrictMode>,
    );
  });

  // Without JavaScript the toggle's slot stays empty and the page follows the system theme.
  const themeSlot = document.querySelector(
    "[data-theme-toggle]",
  ) as HTMLElement;
  ReactDOM.createRoot(themeSlot).render(
    <React.StrictMode>
      <ThemeToggle />
    </React.StrictMode>,
  );
}
