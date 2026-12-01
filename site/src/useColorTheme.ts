import { useCallback, useEffect, useState } from "react";

export type ColorTheme = "light" | "dark";

const storedThemeKey = "ai-news-radar:color-theme";
const lightSchemeQuery = "(prefers-color-scheme: light)";

function readStoredTheme(): ColorTheme | undefined {
  try {
    const storedTheme = localStorage.getItem(storedThemeKey);
    return storedTheme === "light" || storedTheme === "dark" ? storedTheme : undefined;
  } catch {
    return undefined;
  }
}

function readSystemTheme(): ColorTheme {
  return window.matchMedia(lightSchemeQuery).matches ? "light" : "dark";
}

export function useColorTheme() {
  const [storedTheme, setStoredTheme] = useState<ColorTheme | undefined>(readStoredTheme);
  const [systemTheme, setSystemTheme] = useState<ColorTheme>(readSystemTheme);
  const activeTheme = storedTheme ?? systemTheme;

  useEffect(() => {
    const lightSchemeMediaQuery = window.matchMedia(lightSchemeQuery);
    const updateSystemTheme = () => setSystemTheme(lightSchemeMediaQuery.matches ? "light" : "dark");
    lightSchemeMediaQuery.addEventListener("change", updateSystemTheme);
    return () => lightSchemeMediaQuery.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    if (storedTheme) {
      document.documentElement.dataset.theme = storedTheme;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [storedTheme]);

  const toggleColorTheme = useCallback(() => {
    const nextTheme: ColorTheme = activeTheme === "dark" ? "light" : "dark";
    setStoredTheme(nextTheme);
    try {
      localStorage.setItem(storedThemeKey, nextTheme);
    } catch {
      return;
    }
  }, [activeTheme]);

  return { activeTheme, toggleColorTheme };
}
