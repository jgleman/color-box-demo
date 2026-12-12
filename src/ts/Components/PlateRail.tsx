import { useEffect, useState } from "react";
import {
  DEMO_PLATES,
  EXAMPLE_ID,
  GLOSSARY_ID,
  INSTALL_ID,
  plateNumber,
} from "@util/plates";

// A section becomes current when it crosses a thin band 20-30% down the viewport, roughly
// where the eye lands after scrolling, so the rail follows the heading the reader is on.
const READING_BAND = "-20% 0px -70% 0px";

interface RailEntry {
  id: string;
  number: string;
  title: string;
}

const entries: RailEntry[] = [
  { id: EXAMPLE_ID, number: "00", title: "Example" },
  ...DEMO_PLATES.map((plate) => ({
    id: plate.id,
    number: plateNumber(plate.id),
    title: plate.title,
  })),
  { id: GLOSSARY_ID, number: "", title: "Glossary" },
  { id: INSTALL_ID, number: "", title: "Install" },
];

/**
 * The plate-numbered contents rail. It replaces the static fallback list in index.html and marks
 * the plate being read with aria-current.
 */
function PlateRail() {
  const [currentId, setCurrentId] = useState(EXAMPLE_ID);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (observed) => {
        const crossing = observed.find((entry) => entry.isIntersecting);
        if (crossing) setCurrentId(crossing.target.id);
      },
      { rootMargin: READING_BAND },
    );

    entries.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <ol className="plate-rail">
      {entries.map(({ id, number, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === currentId ? "location" : undefined}
          >
            <span className="plate-rail-number">{number}</span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default PlateRail;
