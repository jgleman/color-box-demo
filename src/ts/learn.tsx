import React from "react";
import ReactDOM from "react-dom/client";
import Learn from "@components/Learn";
import { mountShared } from "./mountShared";

// #root holds the build-time render of the same tree (src/ts/learnPrerender.tsx).
ReactDOM.hydrateRoot(
  document.getElementById("root") as HTMLElement,
  <React.StrictMode>
    <Learn />
  </React.StrictMode>,
);

mountShared();
