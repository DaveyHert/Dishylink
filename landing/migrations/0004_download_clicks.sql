-- Clicks on the site's download buttons, one row per UTC day and build. Nothing about the visitor.
CREATE TABLE download_clicks (
  day TEXT NOT NULL,
  platform TEXT NOT NULL,
  build TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, platform, build)
) WITHOUT ROWID;
