// Design mock (two-page plan, task 4): the showcase page, now rendering the real playground as
// tasks 9-12 build it. Dev server only; delete at task 14.
import ReactDOM from "react-dom/client";
import "@/css/index.css";
import Playground from "@components/Playground";
import { SiteFooter, SiteHeader } from "./SiteShell";

function Showcase() {
  return (
    <>
      <SiteHeader
        current="library"
        lede="A JavaScript and TypeScript library for working with colors. Pick a color; every panel below shows what color-box does with it."
      />
      <main>
        <Playground />
      </main>
      <SiteFooter />
    </>
  );
}

// No StrictMode: dev runs memos twice and doubles the plane's cost.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Showcase />,
);
