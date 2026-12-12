import React from "react";
import ReactDOM from "react-dom/client";
import Playground from "@components/Playground";
import { mountShared } from "./mountShared";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Playground />
  </React.StrictMode>,
);

mountShared();
