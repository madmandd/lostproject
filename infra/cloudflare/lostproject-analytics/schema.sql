-- Daily aggregate only. No visitor ID, session ID, IP address, or user-agent is stored.
CREATE TABLE IF NOT EXISTS page_view_daily (
  day_vn TEXT NOT NULL,
  page_path TEXT NOT NULL,
  page_title TEXT NOT NULL,
  referrer_host TEXT NOT NULL DEFAULT 'direct',
  views INTEGER NOT NULL DEFAULT 0 CHECK (views > 0),
  last_seen_at TEXT NOT NULL,
  PRIMARY KEY (day_vn, page_path, referrer_host)
);

CREATE INDEX IF NOT EXISTS idx_page_view_daily_day ON page_view_daily (day_vn);
CREATE INDEX IF NOT EXISTS idx_page_view_daily_page_day ON page_view_daily (page_path, day_vn);
CREATE INDEX IF NOT EXISTS idx_page_view_daily_referrer_day ON page_view_daily (referrer_host, day_vn);
