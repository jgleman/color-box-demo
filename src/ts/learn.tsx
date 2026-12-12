// Learn page entry (two-page plan). A placeholder until task 16 builds the cards and task 17
// pre-renders them into learn/index.html for this entry to hydrate.
import React from "react";
import ReactDOM from "react-dom/client";
import { mountShared } from "./mountShared";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <p className="mt-8 text-ink-soft" data-learn-mounted>
      Chapters coming soon.
    </p>
  </React.StrictMode>,
);

mountShared();
