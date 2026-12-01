export interface ShortcutKeyPress {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}

export interface ShortcutTarget {
  tagName: string;
  inputType?: string;
  isContentEditable: boolean;
}

const nonTextInputTypes = new Set(["button", "checkbox", "radio", "reset", "submit", "image", "range", "color"]);

export function isTextEntryTarget(target: ShortcutTarget | undefined): boolean {
  if (!target) {
    return false;
  }
  if (target.isContentEditable) {
    return true;
  }
  const tagName = target.tagName.toUpperCase();
  if (tagName === "TEXTAREA" || tagName === "SELECT") {
    return true;
  }
  return tagName === "INPUT" && !nonTextInputTypes.has((target.inputType ?? "text").toLowerCase());
}

export function isSearchFocusShortcut(keyPress: ShortcutKeyPress, target: ShortcutTarget | undefined): boolean {
  const hasModifier = keyPress.ctrlKey || keyPress.metaKey || keyPress.altKey;
  return keyPress.key === "/" && !hasModifier && !isTextEntryTarget(target);
}

export function describeShortcutTarget(eventTarget: EventTarget | null): ShortcutTarget | undefined {
  if (!(eventTarget instanceof HTMLElement)) {
    return undefined;
  }
  return {
    tagName: eventTarget.tagName,
    inputType: eventTarget instanceof HTMLInputElement ? eventTarget.type : undefined,
    isContentEditable: eventTarget.isContentEditable,
  };
}
