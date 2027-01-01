-- Contact form limits (Malaka 2027-01-01): a 6-digit code by email before a message is sent, and 3 messages a week per address.
-- id and who are codes made from the email address and, for one day, the IP address; neither is stored as it is (src/code.js).
CREATE TABLE IF NOT EXISTS form_code (id TEXT NOT NULL, who TEXT NOT NULL, code TEXT NOT NULL, at INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS form_sent (id TEXT NOT NULL, at INTEGER NOT NULL);
