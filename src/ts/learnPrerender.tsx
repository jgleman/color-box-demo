// Server entry for the Learn page: vite.config.ts loads this through Vite's SSR loader and puts
// the markup into learn/index.html, which src/ts/learn.tsx then hydrates.
import { renderToString } from "react-dom/server";
import Learn from "@components/Learn";

// renderToString, not renderToStaticMarkup: hydration needs the text separators it keeps.
export function renderLearn(): string {
  return renderToString(<Learn />);
}
