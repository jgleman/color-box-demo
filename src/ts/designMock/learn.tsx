// Design mock (two-page plan, task 4): the Learn page. Dev server only; delete at task 16.
import ReactDOM from "react-dom/client";
import "@/css/index.css";
import { formatColor, toGamut } from "@jgleman/color-box";
import PickerPlane from "@components/ColorPicker/PickerPlane";
import { type OklchValue, toColor } from "@components/ColorPicker/oklch";
import { useDisplayGamut } from "@util/useDisplayGamut";
import { BrowserCheck, type BrowserTest } from "./BrowserCheck";
import { ConceptCard } from "./ConceptCard";
import PlaneKey from "@components/ColorPicker/PlaneKey";
import { SiteFooter, SiteHeader } from "./SiteShell";

const CHAPTERS = [
  { number: 1, title: "How screens make color", cards: [] },
  { number: 2, title: "Color spaces", cards: [] },
  { number: 3, title: "Lightness, chroma and hue", cards: [] },
  {
    number: 4,
    title: "Gamut",
    cards: [
      { id: "gamut", title: "Gamut" },
      { id: "gamut-mapping", title: "Gamut mapping" },
      { id: "wide-gamut", title: "Wide gamut" },
    ],
  },
  { number: 5, title: "Opacity, luminance and contrast", cards: [] },
  { number: 6, title: "Mixing and interpolation", cards: [] },
];
const CURRENT_CHAPTER = 4;
const CURRENT_CARD = "gamut";

const EXAMPLE: OklchValue = { lightness: 0.85, chroma: 0.31, hue: 145 };

const GAMUT_CHECKS: BrowserTest[] = [
  {
    label: "Your screen reports Display P3 or wider",
    test: () => window.matchMedia("(color-gamut: p3)").matches,
  },
  {
    label: "This browser understands color(display-p3 …)",
    test: () => CSS.supports("color", "color(display-p3 1 0 0)"),
  },
];

function Draft({ children }: { children: string }) {
  return (
    <span className="border border-dashed border-rule-soft px-1 text-ink-soft">
      Draft: {children}
    </span>
  );
}

/** The chapter list; the current chapter opens to its cards. */
function ChapterRail() {
  return (
    <nav
      aria-label="Chapters"
      className="border-b border-rule px-5 py-4 md:px-12 lg:border-r lg:border-b-0 lg:py-8 lg:pr-4"
    >
      <div className="lg:sticky lg:top-8">
        {/* Phones: one line naming where you are; the list opens on demand. */}
        <details className="lg:hidden">
          <summary className="cursor-pointer text-sm">
            <span className="font-mono text-xs font-semibold tracking-[0.12em] text-ink-soft">
              CHAPTER {CURRENT_CHAPTER}
            </span>{" "}
            <span className="font-semibold text-accent">
              {CHAPTERS[CURRENT_CHAPTER - 1].title}
            </span>
          </summary>
          <div className="mt-3">
            <ChapterList />
          </div>
        </details>
        <div className="hidden lg:block">
          <p className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-ink-soft">
            CHAPTERS
          </p>
          <ChapterList />
        </div>
      </div>
    </nav>
  );
}

function ChapterList() {
  return (
    <>
      <ol className="plate-rail">
        {CHAPTERS.map((chapter) => {
          const isCurrent = chapter.number === CURRENT_CHAPTER;
          return (
            <li key={chapter.number}>
              <a
                href={`#chapter-${chapter.number}`}
                aria-current={isCurrent ? "location" : undefined}
              >
                <span className="plate-rail-number">{chapter.number}</span>
                {chapter.title}
              </a>
              {isCurrent ? (
                <ol className="mb-2 ml-[3.5rem] border-l border-rule-soft pl-3 text-sm">
                  {chapter.cards.map((card, i) => (
                    <li key={card.id}>
                      <a
                        href={`#${card.id}`}
                        className={`block py-1 no-underline hover:underline ${card.id === CURRENT_CARD ? "font-semibold text-ink" : "text-ink-soft"}`}
                      >
                        <span className="mr-2 font-mono text-xs tabular-nums">
                          {chapter.number}.{i + 1}
                        </span>
                        {card.title}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 border-t border-rule-soft pt-3 text-sm">
        <a href="#index" className="text-accent underline">
          A&ndash;Z index
        </a>
      </p>
    </>
  );
}

/** The showcase picker's plane as a still figure: one slice of OKLCH with both edges. */
function GamutFigure() {
  const displayGamut = useDisplayGamut();
  return (
    <>
      <div className="border border-rule">
        <PickerPlane value={EXAMPLE} displayGamut={displayGamut} />
      </div>
      <PlaneKey value={EXAMPLE} />
      <figcaption className="mt-2 text-xs text-ink-soft">
        OKLCH at hue 145 (green): lightness up, chroma across.
      </figcaption>
    </>
  );
}

function MappingFigure() {
  const displayGamut = useDisplayGamut();
  const color = toColor(EXAMPLE);
  const mapped = toGamut(color, "srgb");
  return (
    <>
      <div className="border border-rule">
        <div className="grid grid-cols-2 border-b border-rule px-2 py-1 text-xs text-ink-soft">
          <span>Display P3</span>
          <span className="pl-2">Mapped to sRGB</span>
        </div>
        <div className="flex h-28 forced-color-adjust-none">
          <div
            className="flex-1 border-r border-rule"
            style={{ background: formatColor(color) }}
          />
          <div className="flex-1" style={{ background: formatColor(mapped) }} />
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-ink-soft">
        Same lightness and hue; less chroma.
        {displayGamut === "srgb" ? (
          <>
            {" "}
            <Draft>
              Your screen can&rsquo;t show the Display P3 color, so both halves
              look the same here.
            </Draft>
          </>
        ) : null}
      </figcaption>
    </>
  );
}

function Learn() {
  return (
    <>
      <SiteHeader
        current="learn"
        lede="A JavaScript and TypeScript library for working with colors. Learn about color explains how browsers handle color, one concept at a time."
      />
      <div className="lg:grid lg:grid-cols-[17rem_1fr]">
        <ChapterRail />
        <main className="min-w-0 px-5 py-10 md:px-12 lg:py-8">
          <div className="max-w-5xl">
            <h1 className="font-display text-[2.75rem] leading-none font-extrabold uppercase">
              Learn about color
            </h1>
            <p className="mt-4 max-w-[68ch] text-lg text-pretty">
              <Draft>
                How browsers handle color, in six short chapters. Every concept
                has its own link, a picture of the idea, and what CSS and
                color-box offer for it.
              </Draft>
            </p>

            <section
              id="chapter-4"
              aria-labelledby="chapter-4-title"
              className="mt-16"
            >
              <div className="plate-opener">
                <span className="plate-number" aria-hidden="true">
                  4
                </span>
                <h2 id="chapter-4-title">Gamut</h2>
              </div>
              <div className="space-y-16">
                <ConceptCard
                  id="gamut"
                  index="4.1"
                  title="Gamut"
                  show={<GamutFigure />}
                  explain={
                    <>
                      <p>
                        A gamut is the range of colors a color space, or a
                        screen, can produce. Display P3 reaches more vivid
                        colors than sRGB, so some P3 colors have no exact sRGB
                        equivalent.
                      </p>
                      <p>
                        <Draft>
                          In the figure, every color inside the solid line fits
                          sRGB; inside the dashed line, Display P3. The faded
                          part is past what your screen shows.
                        </Draft>
                      </p>
                    </>
                  }
                  inCss={
                    <>
                      <code className="font-mono text-[0.9em]">
                        color(display-p3 0 1 0)
                      </code>{" "}
                      writes a Display P3 color, and{" "}
                      <code className="font-mono text-[0.9em]">
                        @media (color-gamut: p3)
                      </code>{" "}
                      asks whether the screen can show it.{" "}
                      <Draft>dated support line, fact-checked at task 22</Draft>
                    </>
                  }
                  yourBrowser={<BrowserCheck checks={GAMUT_CHECKS} />}
                  inColorBox={
                    <>
                      <code className="font-mono text-[0.9em]">
                        inGamut(color, &quot;display-p3&quot;)
                      </code>{" "}
                      checks a color;{" "}
                      <code className="font-mono text-[0.9em]">
                        toGamut(color, &quot;srgb&quot;)
                      </code>{" "}
                      brings it inside.{" "}
                      <a
                        className="text-accent underline"
                        href="mock-showcase.html#gamut"
                      >
                        Try it in the Gamut panel
                      </a>
                    </>
                  }
                />
                <ConceptCard
                  id="gamut-mapping"
                  index="4.2"
                  title="Gamut mapping"
                  show={<MappingFigure />}
                  explain={
                    <p>
                      Turning a color outside a gamut into one inside it with
                      the least noticeable change. CSS Color 4&rsquo;s methods
                      do it mostly by lowering chroma.
                    </p>
                  }
                />
              </div>
            </section>
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Learn />,
);
