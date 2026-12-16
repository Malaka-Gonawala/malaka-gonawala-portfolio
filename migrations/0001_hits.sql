-- First-party visit count: one row per page view, no IP and no cookie.
-- vid = SHA-256(IP + UA + day + that day's salt); unique visitors = COUNT(DISTINCT vid) per day.
CREATE TABLE hits (day TEXT NOT NULL, path TEXT NOT NULL, lang TEXT, ref TEXT, vid TEXT NOT NULL);
CREATE INDEX hits_day ON hits (day);
-- One random salt per day; older salts are deleted, so yesterday's ids can't be rebuilt.
CREATE TABLE salt (day TEXT PRIMARY KEY, s TEXT NOT NULL);
