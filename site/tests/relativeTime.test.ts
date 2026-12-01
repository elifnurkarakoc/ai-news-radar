import { describe, expect, it } from "vitest";
import { formatRelativeTime } from "../src/relativeTime";

const referenceTime = new Date("2026-12-01T12:00:00Z");

describe("formatRelativeTime", () => {
  it.each([
    ["2026-12-01T11:59:30Z", "just now"],
    ["2026-12-01T12:05:00Z", "just now"],
    ["2026-12-01T11:59:00Z", "1m ago"],
    ["2026-12-01T11:01:00Z", "59m ago"],
    ["2026-12-01T11:00:00Z", "1h ago"],
    ["2026-12-01T10:00:00Z", "2h ago"],
    ["2026-11-30T12:00:01Z", "23h ago"],
    ["2026-11-30T12:00:00Z", "1d ago"],
    ["2026-11-02T12:00:00Z", "29d ago"],
  ])("formats %s as %j", (isoTimestamp, expectedText) => {
    expect(formatRelativeTime(isoTimestamp, referenceTime)).toBe(expectedText);
  });

  it("falls back to an absolute en-US date after 30 days", () => {
    expect(formatRelativeTime("2026-11-01T12:00:00Z", referenceTime)).toBe("Nov 1, 2026");
    expect(formatRelativeTime("2025-03-15T00:00:00Z", referenceTime)).toBe("Mar 15, 2025");
  });

  it("returns an empty string for an unparsable timestamp", () => {
    expect(formatRelativeTime("not a date", referenceTime)).toBe("");
  });
});
