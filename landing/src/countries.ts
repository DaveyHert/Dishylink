// The countries a reviewer can pick, as ISO 3166-1 codes plus XK, the code in common use
// for Kosovo. Each has a flag at /flags/<code>.svg. The Worker checks submissions against
// this list too, so nothing here may depend on Astro.

export const COUNTRIES =
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(
    " ",
  );

const known = new Set(COUNTRIES);

/** The code when it is one of ours. Cloudflare also answers XX (unknown) and T1 (Tor). */
export const countryCode = (value: unknown): string | null =>
  typeof value === "string" && known.has(value) ? value : null;

export const flagPath = (code: string) => `/flags/${code.toLowerCase()}.svg`;

/** Names countries in the language given, e.g. "Deutschland" for DE in German. */
export const countryNames = (language: string) => {
  const names = new Intl.DisplayNames(language, { type: "region" });
  return (code: string) => names.of(code) ?? code;
};
