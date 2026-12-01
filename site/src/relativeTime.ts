const millisecondsPerMinute = 60 * 1000;
const minutesPerHour = 60;
const hoursPerDay = 24;
const daysShownAsRelative = 30;

const absoluteDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatRelativeTime(isoTimestamp: string, referenceTime: Date): string {
  const timestamp = Date.parse(isoTimestamp);
  if (Number.isNaN(timestamp)) {
    return "";
  }
  const elapsedMinutes = Math.floor((referenceTime.getTime() - timestamp) / millisecondsPerMinute);
  if (elapsedMinutes < 1) {
    return "just now";
  }
  if (elapsedMinutes < minutesPerHour) {
    return `${elapsedMinutes}m ago`;
  }
  const elapsedHours = Math.floor(elapsedMinutes / minutesPerHour);
  if (elapsedHours < hoursPerDay) {
    return `${elapsedHours}h ago`;
  }
  const elapsedDays = Math.floor(elapsedHours / hoursPerDay);
  if (elapsedDays < daysShownAsRelative) {
    return `${elapsedDays}d ago`;
  }
  return absoluteDateFormatter.format(new Date(timestamp));
}
