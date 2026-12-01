import { access, appendFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { outputPaths, topicDefinitions, topicIds } from "../config";
import { readJsonFileOrDefault, writeJsonFile } from "../jsonFile";
import type {
  ArchiveDaySummary,
  DailyNewsFile,
  DaysIndexFile,
  DiscoveredNewsItem,
  LatestSnapshot,
  NewsItem,
  SourceOutcome,
} from "../types";
import { countItemLines, formatUtcDate } from "./markdownFormatting";
import { renderArchiveIndex, renderDailyArchiveHeader, renderDailyArchiveRunSection } from "./renderArchive";
import { renderReadme } from "./renderReadme";

const dailyArchiveFileNamePattern = /^(\d{4}-\d{2}-\d{2})\.md$/;
const dailyNewsFileNamePattern = /^(\d{4}-\d{2}-\d{2})\.json$/;

export function loadLatestSnapshot(): Promise<LatestSnapshot | undefined> {
  return readJsonFileOrDefault<LatestSnapshot | undefined>(outputPaths.latestSnapshot, undefined);
}

export function saveLatestSnapshot(snapshot: LatestSnapshot): Promise<void> {
  return writeJsonFile(outputPaths.latestSnapshot, snapshot);
}

export async function writeReadme(snapshot: LatestSnapshot, sourceNamesInOrder: string[]): Promise<void> {
  await writeFile(outputPaths.readme, renderReadme(snapshot, sourceNamesInOrder), "utf8");
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function appendToDailyArchive(newItems: NewsItem[], sourceNamesInOrder: string[], runTime: Date): Promise<void> {
  await mkdir(outputPaths.archiveDirectory, { recursive: true });
  const archiveDate = formatUtcDate(runTime);
  const dailyArchivePath = join(outputPaths.archiveDirectory, `${archiveDate}.md`);
  if (!(await fileExists(dailyArchivePath))) {
    await writeFile(dailyArchivePath, renderDailyArchiveHeader(archiveDate), "utf8");
  }
  await appendFile(dailyArchivePath, renderDailyArchiveRunSection(newItems, sourceNamesInOrder, runTime), "utf8");
}

async function summarizeArchiveDays(): Promise<ArchiveDaySummary[]> {
  const archiveFileNames = await readdir(outputPaths.archiveDirectory);
  const daySummaries: ArchiveDaySummary[] = [];
  for (const fileName of archiveFileNames) {
    const archiveDate = dailyArchiveFileNamePattern.exec(fileName)?.[1];
    if (!archiveDate) {
      continue;
    }
    const dailyArchiveMarkdown = await readFile(join(outputPaths.archiveDirectory, fileName), "utf8");
    daySummaries.push({ date: archiveDate, itemCount: countItemLines(dailyArchiveMarkdown) });
  }
  return daySummaries;
}

export async function writeArchiveIndex(): Promise<void> {
  await writeFile(outputPaths.archiveIndex, renderArchiveIndex(await summarizeArchiveDays()), "utf8");
}

export async function appendToDailyNewsFile(newItems: DiscoveredNewsItem[], runTime: Date): Promise<void> {
  const newsDate = formatUtcDate(runTime);
  const dailyNewsPath = join(outputPaths.dailyNewsDirectory, `${newsDate}.json`);
  const existingDailyNews = await readJsonFileOrDefault<DailyNewsFile>(dailyNewsPath, { date: newsDate, items: [] });
  const updatedDailyNews: DailyNewsFile = { date: newsDate, items: [...existingDailyNews.items, ...newItems] };
  await writeJsonFile(dailyNewsPath, updatedDailyNews);
}

async function summarizeDailyNewsFiles(): Promise<ArchiveDaySummary[]> {
  const dailyNewsFileNames = await readdir(outputPaths.dailyNewsDirectory);
  const daySummaries: ArchiveDaySummary[] = [];
  for (const fileName of dailyNewsFileNames) {
    const newsDate = dailyNewsFileNamePattern.exec(fileName)?.[1];
    if (!newsDate) {
      continue;
    }
    const dailyNews = await readJsonFileOrDefault<DailyNewsFile>(join(outputPaths.dailyNewsDirectory, fileName), {
      date: newsDate,
      items: [],
    });
    daySummaries.push({ date: newsDate, itemCount: dailyNews.items.length });
  }
  return daySummaries.sort((first, second) => second.date.localeCompare(first.date));
}

export async function writeDaysIndex(runTime: Date, sourceOutcomes: SourceOutcome[]): Promise<void> {
  const daysIndex: DaysIndexFile = {
    generatedAt: runTime.toISOString(),
    topics: topicIds.map((topic) => ({ id: topic, label: topicDefinitions[topic].label })),
    sourceStatuses: sourceOutcomes.map((sourceOutcome) => ({
      sourceName: sourceOutcome.sourceName,
      online: sourceOutcome.succeeded,
    })),
    days: await summarizeDailyNewsFiles(),
  };
  await writeJsonFile(outputPaths.daysIndex, daysIndex);
}
