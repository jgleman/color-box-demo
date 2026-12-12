import { DEMO_PLATES, plateNumber, type PlateId } from "@util/plates";

/** A numbered plate's heading: number, title and rule, read from `plates.ts`. */
function PlateOpener({ id }: { id: PlateId }) {
  const plate = DEMO_PLATES.find((entry) => entry.id === id);
  if (!plate) throw new Error(`No plate with id "${id}"`);

  return (
    <div className="plate-opener">
      <span className="plate-number" aria-hidden="true">
        {plateNumber(id)}
      </span>
      <h2>{plate.title}</h2>
    </div>
  );
}

export default PlateOpener;
