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
