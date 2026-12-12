import { GLOSSARY, glossaryAnchor, type TermId } from "@util/glossary";
import { GLOSSARY_ID } from "@util/plates";

const sortedIds = (Object.keys(GLOSSARY) as TermId[]).toSorted((a, b) =>
  GLOSSARY[a].term.localeCompare(GLOSSARY[b].term, "en", {
    sensitivity: "base",
  }),
);

/** Every term the page defines, alphabetically; margin notes link here. */
function Glossary() {
  return (
    <section id={GLOSSARY_ID} className="mt-20 max-w-4xl">
      <div className="plate-opener">
        <h2>Glossary</h2>
      </div>
      <dl className="glossary max-w-[68ch]">
        {sortedIds.map((id) => (
          <div key={id} id={glossaryAnchor(id)}>
            <dt>{GLOSSARY[id].term}</dt>
            <dd>{GLOSSARY[id].definition}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Glossary;
