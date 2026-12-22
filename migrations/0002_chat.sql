-- AI assistant limits: questions per anonymous visitor id per day (vid '*' = all visitors). Rows from earlier days are deleted, like the salts.
CREATE TABLE chat_use (day TEXT NOT NULL, vid TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, vid));
