import type { ReactNode, RefObject } from "react";
import { formatFullTimestamp, formatUtcClockTime } from "../dateFormatting";
import { allTopicsSelection } from "../newsFilters";
import type { NewsView, SourceStatus, TopicOption } from "../types";
import type { ColorTheme } from "../useColorTheme";
import { RadarLogo } from "./RadarLogo";
import { SearchField } from "./SearchField";
import { type SegmentOption, SegmentedControl } from "./SegmentedControl";
import styles from "./SiteHeader.module.css";
import { SourceFilterChips } from "./SourceFilterChips";
import { ThemeToggle } from "./ThemeToggle";

const viewOptions: ReadonlyArray<SegmentOption<NewsView>> = [
  { value: "last24Hours", label: "24h" },
  { value: "lastWeek", label: "7d" },
  { value: "all", label: "all" },
];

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
  topics: TopicOption[];
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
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
              <h1 className={styles.title}>Dev Radar</h1>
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
            <SegmentedControl
              legend="Time range"
              options={viewOptions}
              selectedValue={props.activeView}
              onChange={props.onViewChange}
            />
          </div>
          {props.topics.length > 0 && (
            <div className={styles.topicRow}>
              <SegmentedControl
                legend="Topic"
                options={[
                  ...props.topics.map((topic) => ({ value: topic.id, label: topic.label })),
                  { value: allTopicsSelection, label: "All" },
                ]}
                selectedValue={props.selectedTopic}
                onChange={props.onTopicChange}
              />
            </div>
          )}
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
