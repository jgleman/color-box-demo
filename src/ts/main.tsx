import React from "react";
import ReactDOM from "react-dom/client";
import App from "@components/App";
import CopyToClipboard from "@components/CopyToClipboard";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// The command itself is static HTML so it shows without JavaScript; only its
// copy button needs React.
const installCommand = document.getElementById(
  "install-command",
) as HTMLElement;

ReactDOM.createRoot(
  document.getElementById("install-copy") as HTMLElement,
).render(
  <React.StrictMode>
    <CopyToClipboard
      label="install command"
      value={installCommand.innerText.trim()}
    />
  </React.StrictMode>,
);
