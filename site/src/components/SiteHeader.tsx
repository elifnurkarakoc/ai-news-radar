import type { ReactNode, RefObject } from "react";
import { formatFullTimestamp, formatUtcClockTime } from "../dateFormatting";
import type { NewsView, SourceStatus } from "../types";
import type { ColorTheme } from "../useColorTheme";
import { RadarLogo } from "./RadarLogo";
import { SearchField } from "./SearchField";
import styles from "./SiteHeader.module.css";
import { SourceFilterChips } from "./SourceFilterChips";
import { ThemeToggle } from "./ThemeToggle";
import { ViewSwitcher } from "./ViewSwitcher";

interface SiteHeaderProps {
  lastUpdatedAt: string;
  signalCountLabel: string | undefined;
  sourceStatuses: SourceStatus[];
  activeTheme: ColorTheme;
  onToggleColorTheme: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  searchQuery: string;
  onSearchQueryChange: (searchQuery: string) => void;
  activeView: NewsView;
  onViewChange: (view: NewsView) => void;
  availableSourceNames: string[];
  itemCountsBySource: ReadonlyMap<string, number>;
  selectedSourceNames: ReadonlySet<string>;
  onToggleSource: (sourceName: string) => void;
  onClearSourceSelection: () => void;
}

function ScanStatusLine({ lastUpdatedAt, signalCountLabel, sourceStatuses }: Pick<SiteHeaderProps, "lastUpdatedAt" | "signalCountLabel" | "sourceStatuses">) {
  if (!lastUpdatedAt) {
    return <p className={styles.scanLine}>scanning…</p>;
  }
  const onlineSourceCount = sourceStatuses.filter((sourceStatus) => sourceStatus.online).length;
  const statusParts: Array<{ key: string; content: ReactNode }> = [
    {
      key: "scan",
      content: (
        <>
          scan{" "}
          <time dateTime={lastUpdatedAt} title={formatFullTimestamp(lastUpdatedAt)}>
            {formatUtcClockTime(lastUpdatedAt)}
          </time>
        </>
      ),
    },
  ];
  if (signalCountLabel) {
    statusParts.push({ key: "signals", content: signalCountLabel });
  }
  if (sourceStatuses.length > 0) {
    statusParts.push({ key: "sources", content: `${onlineSourceCount}/${sourceStatuses.length} sources online` });
  }
  const lastPartIndex = statusParts.length - 1;
  return (
    <p className={styles.scanLine}>
      {statusParts.map((statusPart, partIndex) => (
        <span key={statusPart.key} className={styles.scanPart}>
          {statusPart.content}
          {partIndex < lastPartIndex && " · "}
        </span>
      ))}
    </p>
  );
}

export function SiteHeader(props: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brandRow}>
          <div className={styles.brand}>
            <RadarLogo />
            <div className={styles.brandText}>
              <h1 className={styles.title}>AI News Radar</h1>
              <ScanStatusLine
                lastUpdatedAt={props.lastUpdatedAt}
                signalCountLabel={props.signalCountLabel}
                sourceStatuses={props.sourceStatuses}
              />
            </div>
          </div>
          <ThemeToggle activeTheme={props.activeTheme} onToggle={props.onToggleColorTheme} />
        </div>
        <div className={styles.filters} role="search" aria-label="Filter news">
          <div className={styles.searchRow}>
            <SearchField
              inputRef={props.searchInputRef}
              searchQuery={props.searchQuery}
              onSearchQueryChange={props.onSearchQueryChange}
            />
            <ViewSwitcher activeView={props.activeView} onViewChange={props.onViewChange} />
          </div>
          <SourceFilterChips
            availableSourceNames={props.availableSourceNames}
            itemCountsBySource={props.itemCountsBySource}
            selectedSourceNames={props.selectedSourceNames}
            onToggleSource={props.onToggleSource}
            onClearSelection={props.onClearSourceSelection}
          />
        </div>
      </div>
    </header>
  );
}
