import { access, appendFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { outputPaths } from "../config";
import { readJsonFileOrDefault, writeJsonFile } from "../jsonFile";
import type { ArchiveDaySummary, LatestSnapshot, NewsItem } from "../types";
import { countItemLines, formatUtcDate } from "./markdownFormatting";
import { renderArchiveIndex, renderDailyArchiveHeader, renderDailyArchiveRunSection } from "./renderArchive";
import { renderReadme } from "./renderReadme";

const dailyArchiveFileNamePattern = /^(\d{4}-\d{2}-\d{2})\.md$/;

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
