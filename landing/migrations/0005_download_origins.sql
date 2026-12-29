-- Where download clicks come from, as daily totals. Empty when the country or the referring site is not known.
CREATE TABLE download_origins (
  day TEXT NOT NULL,
  country TEXT NOT NULL,
  source TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, country, source)
) WITHOUT ROWID;
