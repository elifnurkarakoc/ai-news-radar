import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./App.module.css";
import { LoadOlderDaysButton } from "./components/LoadOlderDaysButton";
import { NewsDaySection } from "./components/NewsDaySection";
import { SiteHeader } from "./components/SiteHeader";
import { describeShortcutTarget, isSearchFocusShortcut } from "./keyboardShortcuts";
import {
  countItemsBySource,
  filterItemsByTopic,
  filterItemsByView,
  filterNewsItems,
  groupItemsByDiscoveryDate,
  keepAvailableSources,
  listSourceNames,
} from "./newsFilters";
import { buildSearchWithTopic, readRequestedTopic, resolveSelectedTopic } from "./topicQuery";
import type { NewsView } from "./types";
import { useColorTheme } from "./useColorTheme";
import { useNewsDays } from "./useNewsDays";

const referenceTimeRefreshMilliseconds = 60 * 1000;

const emptyResultMessages: Record<NewsView, string> = {
  last24Hours: "No signals in the last 24 hours match these filters.",
  lastWeek: "No signals in the last 7 days match these filters.",
  all: "No loaded signals match these filters.",
};

function describeSignalCount(count: number): string {
  return `${count} ${count === 1 ? "signal" : "signals"}`;
}

export function App() {
  const { activeTheme, toggleColorTheme } = useColorTheme();
  const newsDays = useNewsDays();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [requestedTopic, setRequestedTopic] = useState(() => readRequestedTopic(window.location.search));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSourceNames, setSelectedSourceNames] = useState<ReadonlySet<string>>(new Set());
  const [activeView, setActiveView] = useState<NewsView>("last24Hours");
  const [referenceTime, setReferenceTime] = useState(() => new Date());

  useEffect(() => {
    const refreshTimer = window.setInterval(() => setReferenceTime(new Date()), referenceTimeRefreshMilliseconds);
    return () => window.clearInterval(refreshTimer);
  }, []);

  useEffect(() => {
    function focusSearchOnShortcut(event: KeyboardEvent) {
      if (isSearchFocusShortcut(event, describeShortcutTarget(event.target))) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", focusSearchOnShortcut);
    return () => document.removeEventListener("keydown", focusSearchOnShortcut);
  }, []);

  const selectedTopic = resolveSelectedTopic(requestedTopic, newsDays.topics);
  const itemsInSelectedTopic = useMemo(
    () => filterItemsByTopic(newsDays.loadedItems, selectedTopic),
    [newsDays.loadedItems, selectedTopic],
  );
  const itemsInActiveView = useMemo(
    () => filterItemsByView(itemsInSelectedTopic, activeView, referenceTime),
    [itemsInSelectedTopic, activeView, referenceTime],
  );
  const availableSourceNames = useMemo(() => listSourceNames(itemsInSelectedTopic), [itemsInSelectedTopic]);
  const itemCountsBySource = useMemo(() => countItemsBySource(itemsInActiveView), [itemsInActiveView]);
  const visibleDayGroups = useMemo(
    () =>
      groupItemsByDiscoveryDate(
        filterNewsItems(newsDays.loadedItems, {
          selectedTopic,
          searchQuery,
          selectedSourceNames,
          view: activeView,
          referenceTime,
        }),
      ),
    [newsDays.loadedItems, selectedTopic, searchQuery, selectedSourceNames, activeView, referenceTime],
  );
  const visibleItemCount = visibleDayGroups.reduce((total, dayGroup) => total + dayGroup.items.length, 0);
  const isFilteringLoadedDaysOnly =
    activeView === "all" && newsDays.hasOlderDays && (searchQuery.trim() !== "" || selectedSourceNames.size > 0);

  function changeSelectedTopic(topic: string) {
    setRequestedTopic(topic);
    setSelectedSourceNames((currentSelection) =>
      keepAvailableSources(currentSelection, listSourceNames(filterItemsByTopic(newsDays.loadedItems, topic))),
    );
    window.history.replaceState(window.history.state, "", buildSearchWithTopic(window.location.search, topic));
  }

  function toggleSourceSelection(sourceName: string) {
    setSelectedSourceNames((currentSelection) => {
      const updatedSelection = new Set(currentSelection);
      if (updatedSelection.has(sourceName)) {
        updatedSelection.delete(sourceName);
      } else {
        updatedSelection.add(sourceName);
      }
      return updatedSelection;
    });
  }

  return (
    <>
      <a className="skip-link" href="#news-feed">
        Skip to news
      </a>
      <SiteHeader
        lastUpdatedAt={newsDays.lastUpdatedAt}
        signalCountLabel={newsDays.initialLoadState === "ready" ? describeSignalCount(visibleItemCount) : undefined}
        sourceStatuses={newsDays.sourceStatuses}
        activeTheme={activeTheme}
        onToggleColorTheme={toggleColorTheme}
        searchInputRef={searchInputRef}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        activeView={activeView}
        onViewChange={setActiveView}
        topics={newsDays.topics}
        selectedTopic={selectedTopic}
        onTopicChange={changeSelectedTopic}
        availableSourceNames={availableSourceNames}
        itemCountsBySource={itemCountsBySource}
        selectedSourceNames={selectedSourceNames}
        onToggleSource={toggleSourceSelection}
        onClearSourceSelection={() => setSelectedSourceNames(new Set())}
      />
      <main id="news-feed" className={styles.main} tabIndex={-1}>
        {newsDays.initialLoadState === "loading" && (
          <p className={styles.notice} role="status">
            Scanning for signals…
          </p>
        )}
        {newsDays.initialLoadState === "failed" && (
          <p className={styles.notice} role="alert">
            Could not load the news feed. Refresh the page to try again.
          </p>
        )}
        {newsDays.initialLoadState === "ready" && (
          <>
            <p className="visually-hidden" role="status" aria-live="polite">
              {`${describeSignalCount(visibleItemCount)} shown`}
            </p>
            {activeView === "all" && (
              <p className={styles.loadedDaysLine}>
                {newsDays.loadedDayCount}/{newsDays.totalDayCount} days loaded
                {isFilteringLoadedDaysOnly && " · search and filters cover loaded days only"}
              </p>
            )}
            {visibleDayGroups.length === 0 ? (
              <p className={styles.notice}>{emptyResultMessages[activeView]}</p>
            ) : (
              visibleDayGroups.map((dayGroup) => (
                <NewsDaySection key={dayGroup.date} dayGroup={dayGroup} referenceTime={referenceTime} />
              ))
            )}
            {activeView === "all" && newsDays.hasOlderDays && (
              <LoadOlderDaysButton
                isLoading={newsDays.isLoadingOlderDays}
                errorMessage={newsDays.olderDaysErrorMessage}
                onLoadOlderDays={newsDays.loadOlderDays}
              />
            )}
          </>
        )}
      </main>
      <footer className={styles.footer}>
        <p>Updated every 6 hours via GitHub Actions.</p>
      </footer>
    </>
  );
}
