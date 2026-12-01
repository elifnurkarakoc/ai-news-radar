import type { ColorTheme } from "../useColorTheme";
import styles from "./ThemeToggle.module.css";

interface ThemeToggleProps {
  activeTheme: ColorTheme;
  onToggle: () => void;
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" className={styles.icon}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" className={styles.icon}>
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  );
}

export function ThemeToggle({ activeTheme, onToggle }: ThemeToggleProps) {
  const isDarkTheme = activeTheme === "dark";
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={isDarkTheme ? "Switch to light theme" : "Switch to dark theme"}
      onClick={onToggle}
    >
      {isDarkTheme ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
