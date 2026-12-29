-- AI assistant results per day (Malaka 12-29): how many questions ended how, by language and by the page they were about ('' = no AI call). No question text, no visitor id. Rows older than 12 months are deleted.
CREATE TABLE IF NOT EXISTS chat_log (day TEXT NOT NULL, lang TEXT NOT NULL, kind TEXT NOT NULL, page TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, lang, kind, page));
