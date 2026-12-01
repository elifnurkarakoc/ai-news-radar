import { formatFullTimestamp } from "../dateFormatting";
import { formatRelativeTime } from "../relativeTime";
import { toSafeHttpsUrl } from "../safeUrl";
import { describeScoreUnit } from "../scoreDescription";
import { readSourceColorKey } from "../sourceAppearance";
import type { NewsItem } from "../types";
import styles from "./NewsItemEntry.module.css";

function readDisplayHost(safeUrl: string): string {
  return new URL(safeUrl).hostname.replace(/^www\./, "");
}

interface NewsItemEntryProps {
  item: NewsItem;
  referenceTime: Date;
}

export function NewsItemEntry({ item, referenceTime }: NewsItemEntryProps) {
  const safeItemUrl = toSafeHttpsUrl(item.url);
  const safeDiscussionUrl = toSafeHttpsUrl(item.discussionUrl);
  const hasSeparateDiscussion = safeDiscussionUrl !== undefined && safeDiscussionUrl !== safeItemUrl;

  return (
    <li className={styles.row}>
      <div className={styles.body}>
        <h3 className={styles.title}>
          {safeItemUrl ? (
            <a className={styles.titleLink} href={safeItemUrl} target="_blank" rel="noopener noreferrer">
              {item.title}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className={styles.meta}>
          <span className={styles.source} data-source={readSourceColorKey(item.sourceName)}>
            <span className={styles.dot} aria-hidden="true" />
            {item.sourceName}
          </span>
          {safeItemUrl && <span>{readDisplayHost(safeItemUrl)}</span>}
          <time dateTime={item.publishedAt} title={formatFullTimestamp(item.publishedAt)}>
            {formatRelativeTime(item.publishedAt, referenceTime)}
          </time>
          {hasSeparateDiscussion && (
            <a
              className={styles.discussionLink}
              href={safeDiscussionUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Discuss: ${item.title} (opens in a new tab)`}
            >
              discuss
            </a>
          )}
        </p>
      </div>
      <div
        className={styles.score}
        title={item.score === undefined ? undefined : `${item.score} ${describeScoreUnit(item.score, item.scoreUnit)}`}
      >
        {item.score === undefined ? (
          <span className={styles.scoreMissing} aria-hidden="true">
            —
          </span>
        ) : (
          <>
            {item.score}
            <span className="visually-hidden"> {describeScoreUnit(item.score, item.scoreUnit)}</span>
          </>
        )}
      </div>
    </li>
  );
}
