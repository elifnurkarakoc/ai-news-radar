import { readmeWindowHours, seenUrlRetentionDays } from "./config";
import {
  appendToDailyArchive,
  appendToDailyNewsFile,
  loadLatestSnapshot,
  saveLatestSnapshot,
  writeArchiveIndex,
  writeDaysIndex,
  writeReadme,
} from "./output/writeOutputs";
import { collectFromSources } from "./pipeline/collectNews";
import { removeExpiredSeenUrls, selectUnseenItems } from "./pipeline/deduplicate";
import { mergeItemsWithinWindow } from "./pipeline/recentItems";
import { loadSeenUrls, saveSeenUrls } from "./pipeline/seenStore";
import { loadSourceHealth, saveSourceHealth, updateSourceHealth } from "./pipeline/sourceHealth";
import { newsSources } from "./sources";
import type { DiscoveredNewsItem, LatestSnapshot, SourceOutcome } from "./types";

function logSourceOutcomes(sourceOutcomes: SourceOutcome[]): void {
  for (const sourceOutcome of sourceOutcomes) {
    if (sourceOutcome.succeeded) {
      console.log(`✔ ${sourceOutcome.sourceName}: ${sourceOutcome.itemCount} items`);
    } else {
      console.warn(`✖ ${sourceOutcome.sourceName}: ${sourceOutcome.errorMessage}`);
    }
  }
}

async function runNewsRadar(): Promise<void> {
  const runTime = new Date();
  const sourceNamesInOrder = newsSources.map((source) => source.name);

  const { collectedItems, sourceOutcomes } = await collectFromSources(newsSources);
  logSourceOutcomes(sourceOutcomes);
  if (sourceOutcomes.every((sourceOutcome) => !sourceOutcome.succeeded)) {
    process.exitCode = 1;
  }
  await saveSourceHealth(updateSourceHealth(await loadSourceHealth(), sourceOutcomes));

  const storedSeenUrls = await loadSeenUrls();
  const retainedSeenUrls = removeExpiredSeenUrls(storedSeenUrls, runTime, seenUrlRetentionDays);
  const { unseenItems, updatedSeenUrls } = selectUnseenItems(collectedItems, retainedSeenUrls, runTime);

  if (unseenItems.length === 0) {
    const expiredEntryCount = Object.keys(storedSeenUrls).length - Object.keys(retainedSeenUrls).length;
    if (expiredEntryCount > 0) {
      await saveSeenUrls(retainedSeenUrls);
    }
    console.log(`No new items; outputs left untouched (${expiredEntryCount} expired seen URLs removed).`);
    return;
  }

  const newlyDiscoveredItems: DiscoveredNewsItem[] = unseenItems.map((item) => ({
    ...item,
    discoveredAt: runTime.toISOString(),
  }));
  const previousSnapshot = await loadLatestSnapshot();
  const snapshot: LatestSnapshot = {
    generatedAt: runTime.toISOString(),
    windowHours: readmeWindowHours,
    sourceOutcomes,
    items: mergeItemsWithinWindow(previousSnapshot?.items ?? [], newlyDiscoveredItems, runTime, readmeWindowHours),
  };

  await saveSeenUrls(updatedSeenUrls);
  await saveLatestSnapshot(snapshot);
  await writeReadme(snapshot, sourceNamesInOrder);
  await appendToDailyArchive(unseenItems, sourceNamesInOrder, runTime);
  await writeArchiveIndex();
  await appendToDailyNewsFile(newlyDiscoveredItems, runTime);
  await writeDaysIndex(runTime, sourceOutcomes);

  console.log(`${unseenItems.length} new items; README shows ${snapshot.items.length} items from the last ${readmeWindowHours} hours.`);
}

runNewsRadar().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
