async function fetchStars(): Promise<number | null> {
  try {
    const response = await fetch("https://api.github.com/repos/DaveyHert/dishylink", {
      headers: { accept: "application/vnd.github+json" },
    });
    if (!response.ok) return null;
    const { stargazers_count: stars } = await response.json();
    return typeof stars === "number" ? stars : null;
  } catch {
    return null;
  }
}

// Asked once a build, failed or not: every page has the nav, and GitHub answers 60
// requests an hour from one address.
let stars: ReturnType<typeof fetchStars> | undefined;

/** Null when GitHub did not answer. */
export const githubStars = () => (stars ??= fetchStars());

/** 446, 1k, 1.1k. Cut rather than rounded, so 1k is never shown before the thousandth. */
export const shortCount = (count: number, language: string) =>
  count < 1000
    ? String(count)
    : `${(Math.floor(count / 100) / 10).toLocaleString(language, { maximumFractionDigits: 1 })}k`;
