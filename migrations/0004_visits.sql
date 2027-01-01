-- Daily visit totals kept for good (Malaka 12-31): Cloudflare Web Analytics deletes its own data after 6 months. Totals only, nothing about single visitors.
CREATE TABLE IF NOT EXISTS visits (day TEXT PRIMARY KEY, visits INTEGER NOT NULL, views INTEGER NOT NULL);
-- The same per page, referrer, country and device (kind = pages, refs, countries, devices).
CREATE TABLE IF NOT EXISTS visits_by (day TEXT NOT NULL, kind TEXT NOT NULL, key TEXT NOT NULL, visits INTEGER NOT NULL, views INTEGER NOT NULL, PRIMARY KEY (day, kind, key));
-- Latest Google PageSpeed scores (0 to 100, NULL = not measured), one row per page and device (mobile, desktop).
CREATE TABLE IF NOT EXISTS scores (page TEXT NOT NULL, device TEXT NOT NULL, perf INTEGER, a11y INTEGER, best INTEGER, seo INTEGER, PRIMARY KEY (page, device));
