import { outputPaths } from "../config";
import { readJsonFileOrDefault, writeJsonFile } from "../jsonFile";
import type { SourceHealthRegistry, SourceOutcome } from "../types";

export function loadSourceHealth(): Promise<SourceHealthRegistry> {
  return readJsonFileOrDefault<SourceHealthRegistry>(outputPaths.sourceHealth, {});
}

export function saveSourceHealth(sourceHealth: SourceHealthRegistry): Promise<void> {
  return writeJsonFile(outputPaths.sourceHealth, sourceHealth);
}

export function updateSourceHealth(previousHealth: SourceHealthRegistry, sourceOutcomes: SourceOutcome[]): SourceHealthRegistry {
  return Object.fromEntries(
    sourceOutcomes.map((sourceOutcome) => {
      if (sourceOutcome.succeeded) {
        return [sourceOutcome.sourceName, { consecutiveFailures: 0 }];
      }
      const previousFailures = previousHealth[sourceOutcome.sourceName]?.consecutiveFailures ?? 0;
      return [
        sourceOutcome.sourceName,
        { consecutiveFailures: previousFailures + 1, lastErrorMessage: sourceOutcome.errorMessage },
      ];
    }),
  );
}
