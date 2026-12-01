import { useId } from "react";
import { formatDayHeading } from "../dateFormatting";
import type { NewsDayGroup } from "../types";
import styles from "./NewsDaySection.module.css";
import { NewsItemEntry } from "./NewsItemEntry";

interface NewsDaySectionProps {
  dayGroup: NewsDayGroup;
  referenceTime: Date;
}

export function NewsDaySection({ dayGroup, referenceTime }: NewsDaySectionProps) {
  const headingId = useId();
  const signalCount = dayGroup.items.length;
  return (
    <section className={styles.daySection} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.dayHeading}>
        <span>{formatDayHeading(dayGroup.date)}</span>
        <span className={styles.dayCount}>
          {signalCount} {signalCount === 1 ? "signal" : "signals"}
        </span>
      </h2>
      <ul className={styles.itemList}>
        {dayGroup.items.map((item) => (
          <NewsItemEntry key={`${item.discoveredAt}|${item.url}`} item={item} referenceTime={referenceTime} />
        ))}
      </ul>
    </section>
  );
}
