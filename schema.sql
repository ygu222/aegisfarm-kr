CREATE TABLE IF NOT EXISTS cattle_stats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sido TEXT NOT NULL,
  sigun TEXT NOT NULL,
  hanwoo_farms INTEGER NOT NULL DEFAULT 0,
  hanwoo_heads INTEGER NOT NULL DEFAULT 0,
  beef_farms INTEGER NOT NULL DEFAULT 0,
  beef_heads INTEGER NOT NULL DEFAULT 0,
  total_farms INTEGER NOT NULL DEFAULT 0,
  total_heads INTEGER NOT NULL DEFAULT 0,
  base_ym TEXT NOT NULL DEFAULT '202612',
  source TEXT NOT NULL DEFAULT 'SEED',
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (sido, sigun)
);

CREATE TABLE IF NOT EXISTS simulation_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  disease_type TEXT NOT NULL,
  target_sigun TEXT NOT NULL,
  affected_farms INTEGER NOT NULL,
  cull_heads INTEGER NOT NULL,
  vaccine_doses INTEGER NOT NULL,
  vials INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ingestion_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ingest_type TEXT NOT NULL,
  source_detail TEXT NOT NULL,
  raw_rows INTEGER NOT NULL DEFAULT 0,
  applied_siguns INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  message TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS weather_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sigun TEXT NOT NULL,
  temp_c REAL,
  humidity INTEGER,
  wind_kmh REAL,
  pm10 REAL,
  pm25 REAL,
  collected_at TEXT NOT NULL DEFAULT (datetime('now'))
);
