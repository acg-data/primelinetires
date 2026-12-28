CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  form TEXT NOT NULL,
  details TEXT NOT NULL CHECK(json_valid(details)),
  attribution TEXT NOT NULL CHECK(json_valid(attribution)),
  qualified INTEGER NOT NULL DEFAULT 0,
  notification TEXT NOT NULL DEFAULT 'stored'
);
CREATE INDEX IF NOT EXISTS submissions_received ON submissions(received_at);
