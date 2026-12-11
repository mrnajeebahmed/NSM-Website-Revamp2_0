CREATE TABLE IF NOT EXISTS request_hits (
  bucket text NOT NULL,
  hit_at timestamptz NOT NULL DEFAULT statement_timestamp()
);
CREATE INDEX IF NOT EXISTS request_hits_bucket_time ON request_hits (bucket, hit_at);
CREATE INDEX IF NOT EXISTS request_hits_time ON request_hits (hit_at);
