import type { SourceHealthRegistry } from "../types";

const issueTitlePrefix = "Source failing: ";
const maximumErrorMessageLength = 1_000;

export interface OpenSourceIssue {
  number: number;
  title: string;
}

export interface IssueToOpen {
  sourceName: string;
  title: string;
  body: string;
}

export interface IssueToClose {
  number: number;
  sourceName: string;
  comment: string;
}

export function sourceIssueTitle(sourceName: string): string {
  return `${issueTitlePrefix}${sourceName}`;
}

function sourceNameFromIssueTitle(title: string): string | undefined {
  return title.startsWith(issueTitlePrefix) ? title.slice(issueTitlePrefix.length) : undefined;
}

function formatErrorMessage(errorMessage: string | undefined): string {
  const fenceSafeMessage = (errorMessage ?? "No error message was recorded.").replace(/`/g, "'");
  return fenceSafeMessage.length > maximumErrorMessageLength
    ? `${fenceSafeMessage.slice(0, maximumErrorMessageLength)}…`
    : fenceSafeMessage;
}

export function planSourceIssues(
  sourceHealth: SourceHealthRegistry,
  openIssues: OpenSourceIssue[],
  failureThreshold: number,
  runUrl: string | undefined,
): { issuesToOpen: IssueToOpen[]; issuesToClose: IssueToClose[] } {
  const openIssueSourceNames = new Set(
    openIssues.map((openIssue) => sourceNameFromIssueTitle(openIssue.title)).filter((name) => name !== undefined),
  );

  const issuesToOpen = Object.entries(sourceHealth)
    .filter(([sourceName, health]) => health.consecutiveFailures >= failureThreshold && !openIssueSourceNames.has(sourceName))
    .map(([sourceName, health]) => ({
      sourceName,
      title: sourceIssueTitle(sourceName),
      body: [
        `**${sourceName}** has failed in the last ${health.consecutiveFailures} news runs in a row.`,
        "",
        "Latest error:",
        "",
        "```text",
        formatErrorMessage(health.lastErrorMessage),
        "```",
        "",
        ...(runUrl ? [`Latest run: ${runUrl}`, ""] : []),
        "This issue closes automatically when the source works again.",
      ].join("\n"),
    }));

  const issuesToClose = openIssues.flatMap((openIssue) => {
    const sourceName = sourceNameFromIssueTitle(openIssue.title);
    if (sourceName === undefined) {
      return [];
    }
    const health = sourceHealth[sourceName];
    if (health && health.consecutiveFailures > 0) {
      return [];
    }
    const comment = health
      ? `${sourceName} works again${runUrl ? ` (${runUrl})` : ""}. Closing automatically.`
      : `${sourceName} is no longer collected. Closing automatically.`;
    return [{ number: openIssue.number, sourceName, comment }];
  });

  return { issuesToOpen, issuesToClose };
}
