CREATE TABLE IF NOT EXISTS leads (
  id bigserial PRIMARY KEY,
  reference text UNIQUE NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  role text NOT NULL DEFAULT '',
  summary text NOT NULL,
  service text NOT NULL DEFAULT '',
  budget text NOT NULL DEFAULT '',
  context text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
