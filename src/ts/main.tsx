import React from "react";
import ReactDOM from "react-dom/client";
import { createPortal } from "react-dom";
import App from "@components/App";
import CopyToClipboard from "@components/CopyToClipboard";
import PlateRail from "@components/PlateRail";
import ThemeToggle from "@components/ThemeToggle";

// The rail renders in the demos' root, through a portal, so its effect runs after the demo
// sections it tracks are in the DOM. Its static list is the no-JavaScript fallback.
const rail = document.getElementById("plate-rail") as HTMLElement;
rail.replaceChildren();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
    {createPortal(<PlateRail />, rail)}
  </React.StrictMode>,
);

// Each install command is static HTML so it shows without JavaScript; only its
// copy button needs React.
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

// The toggle's slot is static HTML in the header; without JavaScript it stays empty and the page
// shows the light theme.
const themeSlot = document.querySelector("[data-theme-toggle]") as HTMLElement;
ReactDOM.createRoot(themeSlot).render(
  <React.StrictMode>
    <ThemeToggle />
  </React.StrictMode>,
);
