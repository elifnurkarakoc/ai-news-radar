import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { sourceFailureIssueLabel, sourceFailureIssueThreshold } from "./config";
import { loadSourceHealth } from "./pipeline/sourceHealth";
import { type OpenSourceIssue, planSourceIssues } from "./pipeline/sourceIssues";

const runCommand = promisify(execFile);

async function runGitHubCli(commandArguments: string[]): Promise<string> {
  const { stdout } = await runCommand("gh", commandArguments);
  return stdout;
}

function currentRunUrl(): string | undefined {
  const { GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID } = process.env;
  return GITHUB_SERVER_URL && GITHUB_REPOSITORY && GITHUB_RUN_ID
    ? `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`
    : undefined;
}

async function syncSourceIssues(): Promise<void> {
  const openIssues = JSON.parse(
    await runGitHubCli([
      "issue", "list",
      "--label", sourceFailureIssueLabel,
      "--state", "open",
      "--limit", "100",
      "--json", "number,title",
    ]),
  ) as OpenSourceIssue[];

  const { issuesToOpen, issuesToClose } = planSourceIssues(
    await loadSourceHealth(),
    openIssues,
    sourceFailureIssueThreshold,
    currentRunUrl(),
  );

  if (issuesToOpen.length > 0) {
    await runGitHubCli([
      "label", "create", sourceFailureIssueLabel,
      "--color", "D93F0B",
      "--description", "A news source keeps failing",
      "--force",
    ]);
  }
  for (const issueToOpen of issuesToOpen) {
    await runGitHubCli([
      "issue", "create",
      "--title", issueToOpen.title,
      "--body", issueToOpen.body,
      "--label", sourceFailureIssueLabel,
    ]);
    console.log(`Opened an issue for ${issueToOpen.sourceName}.`);
  }
  for (const issueToClose of issuesToClose) {
    await runGitHubCli(["issue", "close", String(issueToClose.number), "--comment", issueToClose.comment]);
    console.log(`Closed issue #${issueToClose.number} for ${issueToClose.sourceName}.`);
  }
  if (issuesToOpen.length === 0 && issuesToClose.length === 0) {
    console.log("No source issues to open or close.");
  }
}

syncSourceIssues().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
