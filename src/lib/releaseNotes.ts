import type { SupportedLocale } from "@core/i18n/locale";
// The same files the website's /changelog pages render, so the app and the site
// can never tell a release differently.
import english from "../../CHANGELOG.md?raw";
import spanish from "../../landing/src/content/changelog/es.md?raw";
import french from "../../landing/src/content/changelog/fr.md?raw";
import german from "../../landing/src/content/changelog/de.md?raw";
import portuguese from "../../landing/src/content/changelog/pt.md?raw";
import japanese from "../../landing/src/content/changelog/ja.md?raw";

const SOURCES: Record<SupportedLocale, string> = {
  en: english,
  es: spanish,
  fr: french,
  de: german,
  pt: portuguese,
  ja: japanese,
};

export interface ReleaseNoteItem {
  text: string;
  bullet: boolean;
}

export interface ReleaseNoteSection {
  title: string | null;
  items: ReleaseNoteItem[];
}

export interface ReleaseNotes {
  version: string;
  date: string;
  sections: ReleaseNoteSection[];
}

const RELEASE_HEADING = /^## \[(.+?)\]\s*-\s*(.+)$/;
const SECTION_HEADING = /^### (.+)$/;
const BULLET = /^- (.*)$/;
const CONTINUATION = /^\s{2,}(\S.*)$/;

/** Reads the changelog's subset of Markdown: release and section headings,
 *  bullets wrapped onto indented lines, and the odd plain paragraph. */
export function parseChangelog(markdown: string): ReleaseNotes[] {
  const releases: ReleaseNotes[] = [];
  let release: ReleaseNotes | null = null;
  let section: ReleaseNoteSection | null = null;
  let item: ReleaseNoteItem | null = null;

  const currentSection = (): ReleaseNoteSection | null => {
    if (!release) return null;
    if (!section) {
      section = { title: null, items: [] };
      release.sections.push(section);
    }
    return section;
  };

  for (const line of markdown.split(/\r?\n/)) {
    const releaseMatch = RELEASE_HEADING.exec(line);
    if (releaseMatch) {
      release = { version: releaseMatch[1], date: releaseMatch[2].trim(), sections: [] };
      releases.push(release);
      section = null;
      item = null;
      continue;
    }
    if (!release) continue;

    const sectionMatch = SECTION_HEADING.exec(line);
    if (sectionMatch) {
      section = { title: sectionMatch[1].trim(), items: [] };
      release.sections.push(section);
      item = null;
      continue;
    }

    if (line.trim() === "") {
      item = null;
      continue;
    }

    const bulletMatch = BULLET.exec(line);
    if (bulletMatch) {
      item = { text: bulletMatch[1].trim(), bullet: true };
      currentSection()?.items.push(item);
      continue;
    }

    const continuationMatch = CONTINUATION.exec(line);
    if (continuationMatch && item) {
      item.text += ` ${continuationMatch[1].trim()}`;
      continue;
    }

    if (item && !item.bullet) {
      item.text += ` ${line.trim()}`;
      continue;
    }
    item = { text: line.trim(), bullet: false };
    currentSection()?.items.push(item);
  }
  return releases;
}

function versionParts(version: string): number[] {
  return version.split(".").map((part) => Number.parseInt(part, 10) || 0);
}

/** Whether `version` came out after `than`; a missing part counts as 0, so "1.3"
 *  and "1.3.0" are the same release. */
export function isNewerRelease(version: string, than: string): boolean {
  const a = versionParts(version);
  const b = versionParts(than);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const difference = (a[i] ?? 0) - (b[i] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  return false;
}

// "(#110)" or "(#114, #116, #125)": pull request numbers, which mean something
// on GitHub and the website but are neither readable nor clickable in the app.
const PULL_REQUEST_REFERENCES = /\s*\(#\d+(?:,\s*#\d+)*\)/g;

function withoutPullRequestReferences(releases: ReleaseNotes[]): ReleaseNotes[] {
  return releases.map((release) => ({
    ...release,
    sections: release.sections.map((section) => ({
      ...section,
      items: section.items.map((item) => ({
        ...item,
        text: item.text.replace(PULL_REQUEST_REFERENCES, ""),
      })),
    })),
  }));
}

const parsed = new Map<SupportedLocale, ReleaseNotes[]>();

/** Every release after `lastSeen`, newest first, in `locale`. All of them when
 *  `lastSeen` is null: an upgrade from before the notes were shown. */
export function releaseNotesSince(
  lastSeen: string | null,
  locale: SupportedLocale,
): ReleaseNotes[] {
  let releases = parsed.get(locale);
  if (!releases) {
    releases = withoutPullRequestReferences(parseChangelog(SOURCES[locale]));
    parsed.set(locale, releases);
  }
  return lastSeen === null
    ? releases
    : releases.filter((release) => isNewerRelease(release.version, lastSeen));
}
