import { httpUserAgent, requestTimeoutMilliseconds } from "./config";

async function fetchSuccessfulResponse(url: string): Promise<Response> {
  const response = await fetch(url, {
    headers: { "User-Agent": httpUserAgent },
    signal: AbortSignal.timeout(requestTimeoutMilliseconds),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText} for ${url}`);
  }
  return response;
}

export async function fetchJson<ResponseBody>(url: string): Promise<ResponseBody> {
  const response = await fetchSuccessfulResponse(url);
  return (await response.json()) as ResponseBody;
}

export async function fetchText(url: string): Promise<string> {
  const response = await fetchSuccessfulResponse(url);
  return response.text();
}
