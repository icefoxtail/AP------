// The public feed syncs KASI's Special Days dataset (data.go.kr/data/15012690).
const KOREAN_HOLIDAY_FEED = 'https://holidays.dist.be';
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

function koreanYear(date) {
  return new Date(date.getTime() + KST_OFFSET_MS).getUTCFullYear();
}

export async function readPublicHolidayDates(env, startDate, endDate) {
  try {
    const { results } = await env.DB.prepare(`
      SELECT dates_json FROM apms_public_holiday_years
      WHERE year BETWEEN ? AND ? ORDER BY year
    `).bind(Number(startDate.slice(0, 4)), Number(endDate.slice(0, 4))).all();
    return results.flatMap(row => JSON.parse(row.dates_json)).filter(date => date >= startDate && date <= endDate);
  } catch (error) {
    console.warn('[public-holidays] unable to read calendar', error.message);
    return [];
  }
}

export function readStaffPublicHolidays(env, now = new Date()) {
  const year = koreanYear(now);
  return readPublicHolidayDates(env, `${year - 1}-01-01`, `${year + 1}-12-31`);
}

async function fetchYearHolidays(year, fetchCalendar) {
  const response = await fetchCalendar(`${KOREAN_HOLIDAY_FEED}/${year}.json`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`feed HTTP ${response.status}`);
  const entries = await response.json();
  if (!Array.isArray(entries) || entries.some(entry => typeof entry?.holiday !== 'boolean')) {
    throw new Error('invalid calendar response');
  }
  const dates = new Set();
  for (const entry of entries) {
    if (!entry.holiday) continue;
    const date = entry.date;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !date.startsWith(`${year}-`) ||
        new Date(`${date}T00:00:00Z`).toJSON()?.slice(0, 10) !== date) {
      throw new Error('invalid holiday date');
    }
    dates.add(date);
  }
  // An unpublished or partial year must not replace the last successful calendar.
  if (!dates.has(`${year}-01-01`) || !dates.has(`${year}-12-25`)) {
    throw new Error('incomplete calendar year');
  }
  return [...dates].sort();
}

export async function refreshPublicHolidayCalendars(env, scheduledAt = new Date(), fetchCalendar = fetch) {
  const currentYear = koreanYear(scheduledAt);
  const refreshedAt = scheduledAt.toISOString();
  return Promise.all([currentYear, currentYear + 1].map(async year => {
    try {
      const dates = await fetchYearHolidays(year, fetchCalendar);
      const saved = await env.DB.prepare(`
        INSERT INTO apms_public_holiday_years(year, dates_json, refreshed_at) VALUES (?, ?, ?)
        ON CONFLICT(year) DO UPDATE SET dates_json = excluded.dates_json, refreshed_at = excluded.refreshed_at
        WHERE excluded.refreshed_at >= apms_public_holiday_years.refreshed_at
          AND CASE WHEN json_valid(apms_public_holiday_years.dates_json)
            THEN NOT EXISTS (
              SELECT value FROM json_each(apms_public_holiday_years.dates_json)
              EXCEPT
              SELECT value FROM json_each(excluded.dates_json)
            )
            ELSE 1 END
      `).bind(year, JSON.stringify(dates), refreshedAt).run();
      if (saved.meta?.changes === 0) return { year, skipped: 'older_or_partial_calendar' };
      return { year, count: dates.length };
    } catch (error) {
      return { year, error: error.message };
    }
  }));
}
