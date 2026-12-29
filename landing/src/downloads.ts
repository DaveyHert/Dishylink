/** The builds the download card offers, by the ids it gives them. Clicks on anything else are not counted. */
export const DOWNLOAD_BUILDS: Record<string, readonly string[]> = {
  macos: ["arm64", "x64"],
  windows: ["universal", "x64", "arm64"],
  web: ["chrome", "edge", "firefox"],
};

export const isDownloadBuild = (platform: unknown, build: unknown): boolean =>
  typeof platform === "string" &&
  typeof build === "string" &&
  Object.hasOwn(DOWNLOAD_BUILDS, platform) &&
  DOWNLOAD_BUILDS[platform].includes(build);

/** Session storage key for the site that sent a visitor here, set on the first page they open. */
export const REFERRER_KEY = "referrer";

/** One site sends visitors from several hosts, and its Android app from a package name. */
const SOURCES: [pattern: RegExp, source: string][] = [
  [/(^|\.)youtube(\.|$)|^youtu\.be$/, "youtube.com"],
  [/(^|\.)reddit(\.|$)/, "reddit.com"],
  [/(^|\.)google(\.|$)|quicksearchbox$/, "google.com"],
  [/(^|\.)bing\.com$/, "bing.com"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo.com"],
  [/(^|\.)yahoo\.com$/, "yahoo.com"],
  [/(^|\.)facebook(\.|$)/, "facebook.com"],
  [/(^|\.)instagram(\.|$)/, "instagram.com"],
  [/^t\.co$|(^|\.)(x|twitter)\.com$/, "x.com"],
  [/(^|\.)github\.com$/, "github.com"],
];

/** The site a referring host belongs to, or empty when there is none worth keeping. */
export function downloadSource(host: unknown): string {
  if (typeof host !== "string") return "";
  const name = host.trim().toLowerCase();
  if (name.length > 60 || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(name)) return "";
  if (/(^|\.)dishylink\.com$/.test(name)) return "";
  return SOURCES.find(([pattern]) => pattern.test(name))?.[1] ?? name.replace(/^(www|m)\./, "");
}
