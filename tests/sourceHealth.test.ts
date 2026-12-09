import { describe, expect, it } from "vitest";
import { updateSourceHealth } from "../src/pipeline/sourceHealth";
import { planSourceIssues, sourceIssueTitle } from "../src/pipeline/sourceIssues";

const runUrl = "https://github.com/owner/repo/actions/runs/1";

describe("updateSourceHealth", () => {
  it("counts consecutive failures and resets them after a success", () => {
    const afterFirstFailure = updateSourceHealth({}, [
      { sourceName: "arXiv", succeeded: false, errorMessage: "HTTP 503" },
      { sourceName: "Lobsters", succeeded: true, itemCount: 3 },
    ]);
    expect(afterFirstFailure).toEqual({
      arXiv: { consecutiveFailures: 1, lastErrorMessage: "HTTP 503" },
      Lobsters: { consecutiveFailures: 0 },
    });

    const afterSecondFailure = updateSourceHealth(afterFirstFailure, [
      { sourceName: "arXiv", succeeded: false, errorMessage: "timeout" },
    ]);
    expect(afterSecondFailure.arXiv).toEqual({ consecutiveFailures: 2, lastErrorMessage: "timeout" });

    const afterRecovery = updateSourceHealth(afterSecondFailure, [{ sourceName: "arXiv", succeeded: true, itemCount: 10 }]);
    expect(afterRecovery.arXiv).toEqual({ consecutiveFailures: 0 });
  });

  it("drops sources that are no longer collected", () => {
    const health = updateSourceHealth({ Removed: { consecutiveFailures: 4 } }, [
      { sourceName: "arXiv", succeeded: true, itemCount: 1 },
    ]);
    expect(Object.keys(health)).toEqual(["arXiv"]);
  });
});

describe("planSourceIssues", () => {
  it("opens an issue only once a source reaches the failure threshold", () => {
    const { issuesToOpen } = planSourceIssues(
      {
        arXiv: { consecutiveFailures: 2, lastErrorMessage: "HTTP 503" },
        Lobsters: { consecutiveFailures: 1, lastErrorMessage: "timeout" },
      },
      [],
      2,
      runUrl,
    );
    expect(issuesToOpen.map((issue) => issue.title)).toEqual([sourceIssueTitle("arXiv")]);
    expect(issuesToOpen[0]!.body).toContain("HTTP 503");
    expect(issuesToOpen[0]!.body).toContain(runUrl);
  });

  it("does not open a second issue for a source that already has one", () => {
    const { issuesToOpen, issuesToClose } = planSourceIssues(
      { arXiv: { consecutiveFailures: 5, lastErrorMessage: "HTTP 503" } },
      [{ number: 7, title: sourceIssueTitle("arXiv") }],
      2,
      runUrl,
    );
    expect(issuesToOpen).toEqual([]);
    expect(issuesToClose).toEqual([]);
  });

  it("closes issues for recovered or removed sources and ignores unrelated issues", () => {
    const { issuesToClose } = planSourceIssues(
      { arXiv: { consecutiveFailures: 0 } },
      [
        { number: 7, title: sourceIssueTitle("arXiv") },
        { number: 8, title: sourceIssueTitle("Removed") },
        { number: 9, title: "Some other issue" },
      ],
      2,
      runUrl,
    );
    expect(issuesToClose.map((issue) => issue.number)).toEqual([7, 8]);
    expect(issuesToClose[0]!.comment).toContain("works again");
    expect(issuesToClose[1]!.comment).toContain("no longer collected");
  });

  it("keeps an external error message from breaking out of its code block", () => {
    const { issuesToOpen } = planSourceIssues(
      { arXiv: { consecutiveFailures: 2, lastErrorMessage: "```\n**injected**" + "x".repeat(2_000) } },
      [],
      2,
      undefined,
    );
    const body = issuesToOpen[0]!.body;
    expect(body.match(/```/g)).toHaveLength(2);
    expect(body.length).toBeLessThan(1_500);
    expect(body).not.toContain("Latest run:");
  });
});
