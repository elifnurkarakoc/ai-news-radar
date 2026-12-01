import { useId, type RefObject } from "react";
import styles from "./SearchField.module.css";

interface SearchFieldProps {
  inputRef: RefObject<HTMLInputElement | null>;
  searchQuery: string;
  onSearchQueryChange: (searchQuery: string) => void;
}

export function SearchField({ inputRef, searchQuery, onSearchQueryChange }: SearchFieldProps) {
  const inputId = useId();
  const hintId = useId();
  return (
    <div className={styles.searchBox}>
      <label className="visually-hidden" htmlFor={inputId}>
        Search headlines
      </label>
      <span className={styles.slash} aria-hidden="true">
        /
      </span>
      <input
        ref={inputRef}
        id={inputId}
        className={styles.input}
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            onSearchQueryChange("");
          }
        }}
        placeholder="Search signals"
        autoComplete="off"
        spellCheck={false}
        aria-describedby={hintId}
      />
      <kbd className={styles.escapeHint} aria-hidden="true">
        esc
      </kbd>
      <span id={hintId} className="visually-hidden">
        Matches headlines containing every word. Press slash to focus, Escape to clear.
      </span>
    </div>
  );
}
