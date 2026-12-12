-- Cloudflare D1 Schema for REO-LIBERIA Operations
-- Apply with: cf d1 migrations apply <DATABASE_ID> --dir migrations

CREATE TABLE IF NOT EXISTS applicants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  applicant_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  gender TEXT,
  date_of_birth TEXT,
  county TEXT NOT NULL,
  community TEXT,
  school_or_org TEXT NOT NULL,
  education_level TEXT NOT NULL,
  course TEXT NOT NULL,
  cohort TEXT NOT NULL,
  learning_mode TEXT NOT NULL,
  emergency_name TEXT,
  emergency_relation TEXT,
  emergency_phone TEXT,
  referral_source TEXT,
  motivation TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS certificates (
  certificate_id TEXT PRIMARY KEY,
  recipient_name TEXT NOT NULL,
  program TEXT NOT NULL,
  cohort TEXT NOT NULL,
  issue_date TEXT NOT NULL,
  distinction TEXT,
  county TEXT,
  status TEXT DEFAULT 'Verified Active'
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,
  target TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
