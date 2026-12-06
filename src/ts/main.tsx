import React from "react";
import ReactDOM from "react-dom/client";
import App from "@components/App";
import CopyToClipboard from "@components/CopyToClipboard";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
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
