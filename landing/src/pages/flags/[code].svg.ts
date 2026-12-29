import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";
import { COUNTRIES } from "../../countries";

export const getStaticPaths = () =>
  COUNTRIES.map((code) => ({ params: { code: code.toLowerCase() } }));

export const GET: APIRoute = async ({ params }) =>
  new Response(await readFile(`node_modules/flag-icons/flags/4x3/${params.code}.svg`, "utf8"), {
    headers: { "content-type": "image/svg+xml" },
  });
