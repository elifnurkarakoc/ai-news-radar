import styles from "./LoadOlderDaysButton.module.css";

interface LoadOlderDaysButtonProps {
  isLoading: boolean;
  errorMessage: string | undefined;
  onLoadOlderDays: () => void;
}

export function LoadOlderDaysButton({ isLoading, errorMessage, onLoadOlderDays }: LoadOlderDaysButtonProps) {
  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.button}
        onClick={onLoadOlderDays}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? "loading…" : "load older days"}
      </button>
      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
