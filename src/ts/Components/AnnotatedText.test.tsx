import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import AnnotatedText from "./AnnotatedText";
import Glossary from "./Glossary";
import { GLOSSARY, glossaryAnchor } from "@util/glossary";

describe("AnnotatedText", () => {
  const markup = renderToStaticMarkup(
    <AnnotatedText terms={["gamut", "chroma"]}>
      <p>Body text</p>
    </AnnotatedText>,
  );

  it("keeps the text and defines each term in order", () => {
    expect(markup).toContain("<p>Body text</p>");
    expect(markup.indexOf("Gamut")).toBeLessThan(markup.indexOf("Chroma"));
    expect(markup).toContain(GLOSSARY.chroma.definition);
  });

  it("links each note to an entry the glossary renders", () => {
    const glossary = renderToStaticMarkup(<Glossary />);
    for (const id of ["gamut", "chroma"] as const) {
      expect(markup).toContain(`href="#${glossaryAnchor(id)}"`);
      expect(glossary).toContain(`id="${glossaryAnchor(id)}"`);
    }
  });
});

describe("Glossary", () => {
  const glossary = renderToStaticMarkup(<Glossary />);

  it("lists every term alphabetically, ignoring case", () => {
    const terms = [...glossary.matchAll(/<dt>([^<]+)<\/dt>/g)].map((m) => m[1]);
    expect(terms).toHaveLength(Object.keys(GLOSSARY).length);
    expect(terms).toEqual(
      terms.toSorted((a, b) =>
        a.localeCompare(b, "en", { sensitivity: "base" }),
      ),
    );
  });
});
