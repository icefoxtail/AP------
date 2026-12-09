CREATE TABLE IF NOT EXISTS apms_public_holiday_years (
  year INTEGER PRIMARY KEY,
  dates_json TEXT NOT NULL,
  refreshed_at TEXT NOT NULL
);
