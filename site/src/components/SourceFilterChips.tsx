import { readSourceColorKey } from "../sourceAppearance";
import styles from "./SourceFilterChips.module.css";

interface SourceFilterChipsProps {
  availableSourceNames: string[];
  itemCountsBySource: ReadonlyMap<string, number>;
  selectedSourceNames: ReadonlySet<string>;
  onToggleSource: (sourceName: string) => void;
  onClearSelection: () => void;
}

export function SourceFilterChips({
  availableSourceNames,
  itemCountsBySource,
  selectedSourceNames,
  onToggleSource,
  onClearSelection,
}: SourceFilterChipsProps) {
  if (availableSourceNames.length === 0) {
    return null;
  }
  return (
    <fieldset className={styles.chipGroup}>
      <legend className="visually-hidden">Sources</legend>
      <ul className={styles.chipList}>
        <li>
          <button
            type="button"
            className={styles.chip}
            aria-pressed={selectedSourceNames.size === 0}
            onClick={onClearSelection}
          >
            All sources
          </button>
        </li>
        {availableSourceNames.map((sourceName) => (
          <li key={sourceName}>
            <button
              type="button"
              className={styles.chip}
              data-source={readSourceColorKey(sourceName)}
              aria-pressed={selectedSourceNames.has(sourceName)}
              onClick={() => onToggleSource(sourceName)}
            >
              <span className={styles.dot} aria-hidden="true" />
              {sourceName}
              <span className={styles.count}>
                <span className="visually-hidden">, </span>
                {itemCountsBySource.get(sourceName) ?? 0}
                <span className="visually-hidden"> in this range</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
