// Runs only for /api/*; every other path is served straight from the static
// build (assets.run_worker_first in wrangler.jsonc).

import { countryCode } from "../src/countries";
import { STORES } from "../src/constants";
import { downloadSource, isDownloadBuild } from "../src/downloads";
import { cleanTranslations, translate, type Ai, type Translation } from "./translate";

interface D1Result<T> {
  results: T[];
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  all<T>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
}
interface Context {
  waitUntil(work: Promise<unknown>): void;
}
interface Env {
  AI: Ai;
  DB: { prepare(sql: string): D1Statement; batch(statements: D1Statement[]): Promise<unknown> };
  ASSETS: { fetch(request: Request): Promise<Response> };
  TURNSTILE_SECRET: string;
  /** e.g. "dishylink.cloudflareaccess.com" */
  ACCESS_TEAM_DOMAIN?: string;
  /** The Access application's audience tag. */
  ACCESS_AUD?: string;
  /** Local `wrangler dev` only, from .dev.vars; honoured for loopback clients alone. */
  ADMIN_DEV_BYPASS?: string;
}

const MAX_TEXT = 500;
const MAX_NAME = 40;
const PLATFORMS = new Set([
  "mac",
  "windows",
  "linux",
  "docker",
  "form",
  "chrome",
  "edge",
  "firefox",
]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

interface StoredTranslation {
  language: string | null;
  translations: string | null;
}
const withTranslations = <T extends StoredTranslation>(review: T) => ({
  ...review,
  translations: review.translations ? JSON.parse(review.translations) : {},
});

async function saveTranslation(env: Env, id: number, translation: Translation): Promise<void> {
  await env.DB.prepare("UPDATE reviews SET language = ?, translations = ? WHERE id = ?")
    .bind(translation.language, JSON.stringify(translation.translations), id)
    .run();
}

async function translateReview(env: Env, id: number, text: string): Promise<Translation> {
  const translation = await translate(env.AI, text);
  await saveTranslation(env, id, translation);
  return translation;
}

async function submit(request: Request, env: Env, context: Context): Promise<Response> {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: "Invalid request." }, 400);

  const stars = Number(body.stars);
  const text = String(body.text ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const name =
    String(body.name ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_NAME) || null;
  const platform = PLATFORMS.has(String(body.platform)) ? String(body.platform) : "form";
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return json({ error: "Pick a star rating." }, 400);
  }
  // "..", typed only to get past the box, is not a comment.
  if (!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(text)) {
    return json({ error: "Write a few words." }, 400);
  }
  if (text.length > MAX_TEXT) {
    return json({ error: `Write up to ${MAX_TEXT} characters.` }, 400);
  }

  let verdict: { success?: boolean };
  try {
    const turnstileResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: String(body.turnstile ?? ""),
          remoteip: request.headers.get("cf-connecting-ip") ?? "",
        }),
      },
    );
    if (!turnstileResponse.ok) return json({ error: "Spam check unavailable. Try again." }, 502);
    verdict = (await turnstileResponse.json()) as { success?: boolean };
  } catch {
    return json({ error: "Spam check unavailable. Try again." }, 502);
  }
  if (!verdict.success) return json({ error: "Spam check failed. Reload and try again." }, 403);

  const { results } = await env.DB.prepare(
    "INSERT INTO reviews (stars, text, name, platform, country) VALUES (?, ?, ?, ?, ?) RETURNING id",
  )
    .bind(stars, text, name, platform, countryCode(body.country))
    .all<{ id: number }>();
  // The review is in either way; one left untranslated is tried again when it is approved.
  context.waitUntil(
    translateReview(env, results[0].id, text).catch((error) => console.error(String(error))),
  );
  return json({ ok: true }, 201);
}

/** This response is public, so it carries a surname's initial and never an email address. */
function publicName(name: string | null): string | null {
  if (!name || name.includes("@")) return null;
  const words = name.split(" ");
  if (words.length === 1) return name;
  return `${words[0].charAt(0).toUpperCase()}${words[0].slice(1)} ${words[words.length - 1].charAt(0).toUpperCase()}.`;
}

async function approved(env: Env): Promise<Response> {
  const { results } = await env.DB.prepare(
    "SELECT id, created_at, stars, text, name, platform, country, language, translations FROM reviews WHERE status = 'approved' ORDER BY created_at DESC",
  ).all<StoredTranslation & { name: string | null }>();
  return json({
    reviews: results.map((review) => ({
      ...withTranslations(review),
      name: publicName(review.name),
    })),
  });
}

/** The country Cloudflare places the visitor in. */
const visitorCountry = (request: Request) =>
  countryCode((request as Request & { cf?: { country?: string } }).cf?.country);

async function countDownload(request: Request, env: Env): Promise<Response> {
  // Only a click on our own page counts, not a request sent from elsewhere.
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return json({ error: "Not authorised." }, 403);
  }
  const { platform, build, referrer } = ((await request.json().catch(() => null)) ?? {}) as {
    platform?: unknown;
    build?: unknown;
    referrer?: unknown;
  };
  if (!isDownloadBuild(platform, build)) return json({ error: "Unknown download." }, 400);
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO download_clicks (day, platform, build, clicks) VALUES (date('now'), ?, ?, 1) ON CONFLICT (day, platform, build) DO UPDATE SET clicks = clicks + 1",
    ).bind(platform, build),
    env.DB.prepare(
      "INSERT INTO download_origins (day, country, source, clicks) VALUES (date('now'), ?, ?, 1) ON CONFLICT (day, country, source) DO UPDATE SET clicks = clicks + 1",
    ).bind(visitorCountry(request) ?? "", downloadSource(referrer)),
  ]);
  return new Response(null, { status: 204 });
}

const CLICKS_BY_PERIOD = `
  SUM(CASE WHEN day = date('now') THEN clicks ELSE 0 END) AS today,
  SUM(CASE WHEN day > date('now', '-7 days') THEN clicks ELSE 0 END) AS week,
  SUM(CASE WHEN day > date('now', '-30 days') THEN clicks ELSE 0 END) AS month,
  SUM(clicks) AS total`;

async function downloadCounts(env: Env): Promise<Response> {
  const [downloads, countries, sources] = await Promise.all(
    [
      `SELECT platform, build, MIN(day) AS since, ${CLICKS_BY_PERIOD} FROM download_clicks GROUP BY platform, build`,
      `SELECT country AS origin, ${CLICKS_BY_PERIOD} FROM download_origins WHERE country != '' GROUP BY country`,
      `SELECT source AS origin, ${CLICKS_BY_PERIOD} FROM download_origins WHERE source != '' GROUP BY source`,
    ].map((sql) => env.DB.prepare(sql).all()),
  );
  return json({
    downloads: downloads.results,
    countries: countries.results,
    sources: sources.results,
  });
}

const listingId = (store: string) => STORES[store]?.split("/").at(-1);

/** From the developer dashboard on 2026-12-29. The public listing rounds down to the thousand. */
const CHROME_USERS = 3544;

/** Neither store lets a page on another site read it, so the dashboard asks through here. */
async function storeUsers(): Promise<Response> {
  const read = (url: string) =>
    fetch(url, {
      headers: { "user-agent": "Mozilla/5.0" },
      cf: { cacheTtl: 3600, cacheEverything: true },
    } as RequestInit).then((response) =>
      response.ok ? response.text() : Promise.reject(new Error(`${url}: ${response.status}`)),
    );
  const chrome = listingId("chrome");
  const [chromePage, edgeDetails] = await Promise.allSettled([
    read(`https://chromewebstore.google.com/detail/${chrome}?hl=en`),
    read(
      `https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/${listingId("edge")}`,
    ),
  ]);
  // The Chrome Web Store has no API; the count follows the category in the listing's own data.
  const chromeUsers =
    chromePage.status === "fulfilled"
      ? chromePage.value.match(
          new RegExp(`"${chrome}","https[\\s\\S]{0,1500}?\\],\\d+,\\d+,(\\d+),`),
        )?.[1]
      : undefined;
  let edgeUsers: unknown;
  try {
    if (edgeDetails.status === "fulfilled") {
      edgeUsers = JSON.parse(edgeDetails.value).activeInstallCount;
    }
  } catch {
    edgeUsers = undefined;
  }
  return json({
    chrome: Math.max(CHROME_USERS, Number(chromeUsers ?? 0)),
    edge: typeof edgeUsers === "number" ? edgeUsers : null,
  });
}

// Cloudflare Access already blocks unauthenticated requests at the edge; the
// token is still checked here so a misconfigured Access policy fails closed.
async function isAdmin(request: Request, env: Env): Promise<boolean> {
  // `wrangler dev` reports the production hostname, so the guard is the client
  // IP, which Cloudflare sets itself in production and a caller cannot forge.
  const ip = request.headers.get("cf-connecting-ip");
  if (env.ADMIN_DEV_BYPASS === "1" && (ip === "127.0.0.1" || ip === "::1")) return true;
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [head, payload, signature] = parts;
  if (!head || !payload || !signature) return false;
  const decode = (part: string) =>
    Uint8Array.from(atob(part.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  try {
    const header = JSON.parse(new TextDecoder().decode(decode(head))) as { kid?: unknown };
    if (typeof header.kid !== "string" || !header.kid) return false;
    const claims = JSON.parse(new TextDecoder().decode(decode(payload))) as {
      aud?: string | string[];
      exp?: unknown;
      nbf?: unknown;
      iss?: unknown;
    };

    const certsResponse = await fetch(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`);
    if (!certsResponse.ok) return false;
    const { keys } = (await certsResponse.json()) as { keys?: (JsonWebKey & { kid?: string })[] };
    const jwk = Array.isArray(keys) ? keys.find((k) => k.kid === header.kid) : undefined;
    if (!jwk) return false;
    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      decode(signature),
      new TextEncoder().encode(`${head}.${payload}`),
    );
    const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    const nowSec = Date.now() / 1000;
    const expValid = typeof claims.exp === "number" && claims.exp > nowSec;
    const nbfValid =
      claims.nbf === undefined || (typeof claims.nbf === "number" && claims.nbf <= nowSec);
    return (
      valid &&
      audiences.includes(env.ACCESS_AUD) &&
      claims.iss === `https://${env.ACCESS_TEAM_DOMAIN}` &&
      expValid &&
      nbfValid
    );
  } catch {
    return false;
  }
}

/** Saves the translations sent with the review's id, or makes new ones when none are sent. */
async function adminTranslate(request: Request, env: Env): Promise<Response> {
  const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  if (!Number.isSafeInteger(body.id)) return json({ error: "Pick a review." }, 400);
  const id = body.id as number;
  const { results } = await env.DB.prepare("SELECT text, language FROM reviews WHERE id = ?")
    .bind(id)
    .all<{ text: string; language: string | null }>();
  if (results.length === 0) return json({ error: "Not found." }, 404);
  const [{ text, language }] = results;
  if (!text) return json({ error: "There is no comment to translate." }, 400);

  if (body.translations === undefined) {
    return translateReview(env, id, text).then(
      (translation) => json(translation),
      () => json({ error: "Couldn’t translate that. Try again." }, 502),
    );
  }
  if (!language) return json({ error: "Translate it first." }, 400);
  const translation = { language, translations: cleanTranslations(body.translations, language) };
  await saveTranslation(env, id, translation);
  return json(translation);
}

async function admin(
  request: Request,
  env: Env,
  context: Context,
  pathname: string,
): Promise<Response> {
  if (!(await isAdmin(request, env))) return json({ error: "Not authorised." }, 403);
  if (request.method === "GET" && pathname === "/api/admin/reviews") {
    const { results } = await env.DB.prepare(
      "SELECT id, created_at, stars, text, name, platform, country, status, language, translations FROM reviews ORDER BY created_at DESC, id DESC",
    ).all<StoredTranslation>();
    return json({ reviews: results.map(withTranslations) });
  }
  if (request.method === "GET" && pathname === "/api/admin/downloads") return downloadCounts(env);
  if (request.method === "GET" && pathname === "/api/admin/stores") return storeUsers();
  if (request.method === "POST") {
    // The Access cookie rides along on requests other sites make, so only our own page may write.
    if (request.headers.get("sec-fetch-site") !== "same-origin") {
      return json({ error: "Not authorised." }, 403);
    }
    if (pathname === "/api/admin/translations") return adminTranslate(request, env);
    if (pathname !== "/api/admin/reviews") return json({ error: "Not found." }, 404);
    const { ids, status } = ((await request.json().catch(() => null)) ?? {}) as {
      ids?: unknown;
      status?: unknown;
    };
    if (status !== "approved" && status !== "rejected" && status !== "pending") {
      return json({ error: "Unknown status." }, 400);
    }
    if (!Array.isArray(ids) || ids.length === 0 || !ids.every(Number.isSafeInteger)) {
      return json({ error: "Pick at least one review." }, 400);
    }
    // One JSON parameter, because D1 allows only 100 bound values per query.
    await env.DB.prepare(
      "UPDATE reviews SET status = ? WHERE id IN (SELECT value FROM json_each(?))",
    )
      .bind(status, JSON.stringify(ids))
      .run();
    if (status === "approved") {
      const { results } = await env.DB.prepare(
        "SELECT id, text FROM reviews WHERE language IS NULL AND text != '' AND id IN (SELECT value FROM json_each(?))",
      )
        .bind(JSON.stringify(ids))
        .all<{ id: number; text: string }>();
      context.waitUntil(
        Promise.allSettled(results.map((review) => translateReview(env, review.id, review.text))),
      );
    }
    return json({ ok: true });
  }
  return json({ error: "Not found." }, 404);
}

export default {
  async fetch(request: Request, env: Env, context: Context): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/reviews") {
      if (request.method === "POST") return submit(request, env, context);
      if (request.method === "GET") return approved(env);
    }
    // Only fills in the form's country box; it is saved with a review if left there.
    if (pathname === "/api/country" && request.method === "GET") {
      return json({ country: visitorCountry(request) });
    }
    if (pathname === "/api/downloads" && request.method === "POST") {
      return countDownload(request, env);
    }
    if (
      pathname === "/api/admin/reviews" ||
      pathname === "/api/admin/translations" ||
      pathname === "/api/admin/downloads" ||
      pathname === "/api/admin/stores"
    ) {
      return admin(request, env, context, pathname);
    }
    if (pathname.startsWith("/api/")) return json({ error: "Not found." }, 404);
    return env.ASSETS.fetch(request);
  },
};
