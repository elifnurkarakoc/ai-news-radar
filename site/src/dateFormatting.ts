const dayHeadingFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const fullTimestampFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

export function formatDayHeading(date: string): string {
  return dayHeadingFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function formatFullTimestamp(isoTimestamp: string): string {
  const timestamp = Date.parse(isoTimestamp);
  return Number.isNaN(timestamp) ? "" : fullTimestampFormatter.format(new Date(timestamp));
}

export function formatUtcClockTime(isoTimestamp: string): string {
  const timestamp = Date.parse(isoTimestamp);
  return Number.isNaN(timestamp) ? "" : `${new Date(timestamp).toISOString().slice(11, 16)} UTC`;
}
