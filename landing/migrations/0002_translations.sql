-- ISO 639-1 code of the language the review was written in; null until it has been translated.
ALTER TABLE reviews ADD COLUMN language TEXT;
-- JSON object of translations keyed by site language, without the one it was written in.
ALTER TABLE reviews ADD COLUMN translations TEXT;
