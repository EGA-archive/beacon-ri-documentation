import ZoomImage from "../ZoomImage/ZoomImage";
import styles from "./EntryTypesSchema.module.css";

const DIR = "/images/data-model";

/**
 * Enlarged cards are fitted to the screen but never wider than 60rem (team,
 * 2026-12-09): the short cards (Analyses, Runs, Datasets) then show their list
 * text at ~16px, the page's text size (it is ~64 units tall on 3791-wide
 * cards), instead of filling the screen; the tall cards fit the screen's
 * height as before.
 */
const ZOOM_MAX_WIDTH = "60rem";

/**
 * The seven entry types (designer's SVGs, 2026-12-07, five updated 2026-12-09).
 * `column` balances the two columns by the cards' heights (all are ~3791
 * wide): left Individuals 4965 + Runs 1348 + Cohorts 5900 = 12213, right
 * Biosamples 4063 + Analyses 1404 + Genomic Variations 4801 + Datasets 1630 =
 * 11898. `order` is the reading
 * order when there's a single column.
 */
const TYPES = [
  { key: "individuals", column: "left", order: 1, alt: "Individuals entry type: the required fields id and sex, then the optional fields and nested objects, each with its data type" },
  { key: "biosamples", column: "right", order: 2, alt: "Biosamples entry type: the required fields id, biosampleStatus and sampleOriginType, then the optional fields and nested objects, each with its data type" },
  { key: "genomic-variations", column: "right", order: 5, alt: "Genomic Variations entry type: the required fields variation and variantInternalId, then the optional fields and nested objects, each with its data type" },
  { key: "cohorts", column: "left", order: 7, alt: "Cohorts entry type: the required fields id, name and cohortType, then the optional fields and nested objects, each with its data type" },
  { key: "runs", column: "left", order: 3, alt: "Runs entry type: the required fields id, biosampleId and runDate, then the optional fields, each with its data type" },
  { key: "analyses", column: "right", order: 4, alt: "Analyses entry type: the required fields id, analysisDate and pipelineName, then the optional fields, each with its data type" },
  { key: "datasets", column: "right", order: 6, alt: "Datasets entry type: the required fields id and name, then the optional fields, each with its data type" },
];

/**
 * Schema 2 of Data Models › Default Beacon v2 Model, rebuilt from one SVG per
 * entry type (2026-12-07): two balanced columns that end at about the same
 * height, one column on phones (in reading order).
 * Each card enlarges on click; one hint line for all.
 */
export default function EntryTypesSchema() {
  const card = (t: (typeof TYPES)[number]) => (
    <div key={t.key} id={`entry-type-${t.key}`} className={styles.card} style={{ order: t.order }}>
      <ZoomImage src={`${DIR}/entry-type-${t.key}.svg`} alt={t.alt} hint={false} zoomMaxWidth={ZOOM_MAX_WIDTH} />
    </div>
  );
  return (
    <figure className={styles.schema}>
      <div className={styles.grid}>
        {(["left", "right"] as const).map((column) => (
          <div key={column} className={styles.column}>
            {TYPES.filter((t) => t.column === column)
              .sort((a, b) => a.order - b.order)
              .map(card)}
          </div>
        ))}
      </div>
      <figcaption className={styles.footer}>
        <img
          className={styles.credits}
          src={`${DIR}/entry-types-logos.svg`}
          alt="Global Alliance for Genomics and Health, European Genome-phenome Archive and Centre for Genomic Regulation"
          loading="lazy"
        />
        <span className={styles.hint}>Click a card to enlarge it</span>
      </figcaption>
    </figure>
  );
}
