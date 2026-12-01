const trackingParameterNames = new Set(["fbclid", "gclid", "mc_cid", "mc_eid", "ref", "ref_src", "igshid"]);

function isTrackingParameter(parameterName: string): boolean {
  const lowercaseName = parameterName.toLowerCase();
  return lowercaseName.startsWith("utm_") || trackingParameterNames.has(lowercaseName);
}

export function normalizeUrl(rawUrl: string): string {
  const trimmedUrl = rawUrl.trim();
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(trimmedUrl);
  } catch {
    return trimmedUrl.toLowerCase();
  }

  const protocol = parsedUrl.protocol === "http:" ? "https:" : parsedUrl.protocol;
  const hostWithoutWww = parsedUrl.host.toLowerCase().replace(/^www\./, "");
  const pathWithoutTrailingSlash = parsedUrl.pathname.replace(/\/+$/, "");
  const sortedRemainingParameters = [...parsedUrl.searchParams.entries()]
    .filter(([parameterName]) => !isTrackingParameter(parameterName))
    .sort(([firstName], [secondName]) => (firstName < secondName ? -1 : firstName > secondName ? 1 : 0));
  const queryString = new URLSearchParams(sortedRemainingParameters).toString();

  return `${protocol}//${hostWithoutWww}${pathWithoutTrailingSlash}${queryString ? `?${queryString}` : ""}`;
}
