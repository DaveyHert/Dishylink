-- ISO 3166-1 code of the country the reviewer chose to show; null when they showed none.
ALTER TABLE reviews ADD COLUMN country TEXT;
