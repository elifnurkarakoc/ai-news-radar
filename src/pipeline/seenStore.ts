import { outputPaths } from "../config";
import { readJsonFileOrDefault, writeJsonFile } from "../jsonFile";
import type { SeenUrlRegistry } from "../types";

export function loadSeenUrls(): Promise<SeenUrlRegistry> {
  return readJsonFileOrDefault<SeenUrlRegistry>(outputPaths.seenUrls, {});
}

export function saveSeenUrls(seenUrls: SeenUrlRegistry): Promise<void> {
  return writeJsonFile(outputPaths.seenUrls, seenUrls);
}
