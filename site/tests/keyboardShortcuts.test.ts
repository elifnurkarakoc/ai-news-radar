import { describe, expect, it } from "vitest";
import { isSearchFocusShortcut, type ShortcutKeyPress, type ShortcutTarget } from "../src/keyboardShortcuts";

const slashKeyPress: ShortcutKeyPress = { key: "/", ctrlKey: false, metaKey: false, altKey: false };

function buildTarget(tagName: string, inputType?: string, isContentEditable = false): ShortcutTarget {
  return { tagName, inputType, isContentEditable };
}

describe("isSearchFocusShortcut", () => {
  it("triggers on a plain slash outside text fields", () => {
    expect(isSearchFocusShortcut(slashKeyPress, undefined)).toBe(true);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("BODY"))).toBe(true);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("BUTTON"))).toBe(true);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("A"))).toBe(true);
  });

  it("still triggers from non-text inputs such as the range radios", () => {
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("INPUT", "radio"))).toBe(true);
  });

  it("does not trigger while typing in text fields", () => {
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("INPUT", "search"))).toBe(false);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("INPUT", "text"))).toBe(false);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("INPUT"))).toBe(false);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("TEXTAREA"))).toBe(false);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("SELECT"))).toBe(false);
    expect(isSearchFocusShortcut(slashKeyPress, buildTarget("DIV", undefined, true))).toBe(false);
  });

  it("ignores other keys and modified slashes", () => {
    expect(isSearchFocusShortcut({ ...slashKeyPress, key: "?" }, undefined)).toBe(false);
    expect(isSearchFocusShortcut({ ...slashKeyPress, metaKey: true }, undefined)).toBe(false);
    expect(isSearchFocusShortcut({ ...slashKeyPress, ctrlKey: true }, undefined)).toBe(false);
    expect(isSearchFocusShortcut({ ...slashKeyPress, altKey: true }, undefined)).toBe(false);
  });
});
