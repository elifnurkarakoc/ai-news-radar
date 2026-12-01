import { useId } from "react";
import type { NewsView } from "../types";
import styles from "./ViewSwitcher.module.css";

const viewOptions: Array<{ view: NewsView; label: string }> = [
  { view: "last24Hours", label: "24h" },
  { view: "lastWeek", label: "7d" },
  { view: "all", label: "all" },
];

interface ViewSwitcherProps {
  activeView: NewsView;
  onViewChange: (view: NewsView) => void;
}

export function ViewSwitcher({ activeView, onViewChange }: ViewSwitcherProps) {
  const radioGroupName = useId();
  return (
    <fieldset className={styles.switcher}>
      <legend className="visually-hidden">Time range</legend>
      <div className={styles.segments}>
        {viewOptions.map((viewOption) => (
          <label key={viewOption.view} className={styles.segment}>
            <input
              className={styles.radio}
              type="radio"
              name={radioGroupName}
              value={viewOption.view}
              checked={activeView === viewOption.view}
              onChange={() => onViewChange(viewOption.view)}
            />
            <span className={styles.segmentLabel}>{viewOption.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
