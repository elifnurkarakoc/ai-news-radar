import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchDailyNews, fetchDaysIndex } from "./newsData";
import { selectDatesWithinDays, selectNextOlderDates } from "./newsFilters";
import type { DailyNews, DaySummary, NewsItem, SourceStatus, TopicOption } from "./types";

const initialDayCount = 7;
const olderDaysBatchSize = 7;

export type InitialLoadState = "loading" | "ready" | "failed";

function addDailyNews(
  currentDailyNews: ReadonlyMap<string, NewsItem[]>,
  newlyLoadedDailyNews: DailyNews[],
): ReadonlyMap<string, NewsItem[]> {
  const updatedDailyNews = new Map(currentDailyNews);
  for (const dailyNews of newlyLoadedDailyNews) {
    updatedDailyNews.set(dailyNews.date, dailyNews.items);
  }
  return updatedDailyNews;
}

export function useNewsDays() {
  const [availableDays, setAvailableDays] = useState<DaySummary[]>([]);
  const [lastUpdatedAt, setLastUpdatedAt] = useState("");
  const [topics, setTopics] = useState<TopicOption[]>([]);
  const [sourceStatuses, setSourceStatuses] = useState<SourceStatus[]>([]);
  const [itemsByLoadedDate, setItemsByLoadedDate] = useState<ReadonlyMap<string, NewsItem[]>>(new Map());
  const [initialLoadState, setInitialLoadState] = useState<InitialLoadState>("loading");
  const [isLoadingOlderDays, setIsLoadingOlderDays] = useState(false);
  const [olderDaysErrorMessage, setOlderDaysErrorMessage] = useState<string>();

  useEffect(() => {
    let isUnmounted = false;
    async function loadRecentDays() {
      try {
        const daysIndex = await fetchDaysIndex();
        const recentDates = selectDatesWithinDays(daysIndex.days, new Date(), initialDayCount);
        const recentDailyNews = await Promise.all(recentDates.map(fetchDailyNews));
        if (isUnmounted) {
          return;
        }
        setAvailableDays(daysIndex.days);
        setLastUpdatedAt(daysIndex.generatedAt);
        setTopics(daysIndex.topics);
        setSourceStatuses(daysIndex.sourceStatuses);
        setItemsByLoadedDate(addDailyNews(new Map(), recentDailyNews));
        setInitialLoadState("ready");
      } catch {
        if (!isUnmounted) {
          setInitialLoadState("failed");
        }
      }
    }
    void loadRecentDays();
    return () => {
      isUnmounted = true;
    };
  }, []);

  const loadedDates = useMemo(() => new Set(itemsByLoadedDate.keys()), [itemsByLoadedDate]);
  const nextOlderDates = useMemo(
    () => selectNextOlderDates(availableDays, loadedDates, olderDaysBatchSize),
    [availableDays, loadedDates],
  );

  const loadOlderDays = useCallback(async () => {
    if (nextOlderDates.length === 0) {
      return;
    }
    setIsLoadingOlderDays(true);
    setOlderDaysErrorMessage(undefined);
    try {
      const olderDailyNews = await Promise.all(nextOlderDates.map(fetchDailyNews));
      setItemsByLoadedDate((currentDailyNews) => addDailyNews(currentDailyNews, olderDailyNews));
    } catch {
      setOlderDaysErrorMessage("Could not load older days. Please try again.");
    } finally {
      setIsLoadingOlderDays(false);
    }
  }, [nextOlderDates]);

  const loadedItems = useMemo(() => [...itemsByLoadedDate.values()].flat(), [itemsByLoadedDate]);

  return {
    initialLoadState,
    lastUpdatedAt,
    topics,
    sourceStatuses,
    loadedItems,
    loadedDayCount: loadedDates.size,
    totalDayCount: availableDays.length,
    hasOlderDays: nextOlderDates.length > 0,
    isLoadingOlderDays,
    olderDaysErrorMessage,
    loadOlderDays,
  };
}
