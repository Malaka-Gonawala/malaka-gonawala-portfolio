-- AI assistant limits: questions per anonymous visitor id per day (vid '*' = all visitors). Rows from earlier days are deleted.
CREATE TABLE IF NOT EXISTS chat_use (day TEXT NOT NULL, vid TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, vid));
-- One random salt per day for the anonymous id; older salts are deleted, so yesterday's ids can't be rebuilt.
CREATE TABLE IF NOT EXISTS salt (day TEXT PRIMARY KEY, s TEXT NOT NULL);
