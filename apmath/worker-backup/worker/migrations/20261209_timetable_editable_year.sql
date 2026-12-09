CREATE UNIQUE INDEX IF NOT EXISTS idx_timetable_versions_editable_year
ON timetable_versions(school_year)
WHERE status IN ('draft', 'scheduled');
