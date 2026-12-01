import styles from "./RadarLogo.module.css";

export function RadarLogo() {
  return (
    <svg className={styles.logo} viewBox="0 0 40 40" width="36" height="36" aria-hidden="true" focusable="false">
      <path className={styles.sweep} d="M20 20 L20 3 A17 17 0 0 1 34.72 11.5 Z" />
      <circle className={styles.ring} cx="20" cy="20" r="17" />
      <circle className={styles.ring} cx="20" cy="20" r="10" />
      <circle className={styles.center} cx="20" cy="20" r="1.6" />
      <circle className={styles.dotHackerNews} cx="27" cy="9.5" r="2.2" />
      <circle className={styles.dotSimonWillison} cx="9" cy="24" r="2.2" />
      <circle className={styles.dotHuggingFace} cx="26" cy="30" r="2.2" />
    </svg>
  );
}
