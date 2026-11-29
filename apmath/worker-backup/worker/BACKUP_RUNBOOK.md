# D1 backup and recovery runbook

## Current state (checked against the code on 2026-11-29)

- **No automatic cloud backup runs.** Commit `c5ee76fe5a` (2026-09-14, "Defer R2 backup cron
  on free plan") removed the `0 18 * * *` cron and the `env.D1_BACKUP_WORKFLOW.create()` call.
  The Worker's `scheduled` handler (`index.js`, `export default { scheduled }`) now runs only the
  operation-memo auto-complete, the monthly timetable archive and the scheduled timetable
  activation. Nothing in the Worker code calls `D1_BACKUP_WORKFLOW`, and
  `tests/apmath-d1-backup-workflow.test.js` asserts that the `0 18 * * *` cron stays absent.
- **The `D1BackupWorkflow` is still defined and ships with every Worker deploy**
  (`backup-workflow.js`, re-exported from `index.js`; binding `D1_BACKUP_WORKFLOW`, workflow name
  `ap-math-os-d1-backup` in `wrangler.jsonc`). It runs only when someone triggers it by hand (see
  below). One run exports the `ap-math-os` database through the D1 export API and stores the SQL
  dump plus an adjacent JSON manifest (bookmark, scheduled time, object size, ETag) in the
  private `apmath-d1-backups` R2 bucket, under
  `ap-math-os/daily/<yyyy>/<mm>/ap-math-os_<timestamp>.sql` (`.sql.gz` if the export is gzipped).
- **The only scheduled backup is a local PC job:** `tools/backup-d1.ps1`, registered in the
  Windows Task Scheduler as `WangjiD1Backup` (daily, per the script header). It runs
  `npx wrangler d1 export <db> --remote` for `ap-math-os`, `wangji-eie-os` and `wangji-common-os`
  into `C:\Users\USER\Documents\wangji-db-backups\<yyyy-MM-dd>\<db>.sql`, keeps 30 days, and
  writes `backup.log` in that folder. It needs a Wrangler OAuth login on that PC, and nothing
  alerts anyone when it fails (the script only logs and exits 1).
- D1 Time Travel (point-in-time restore inside Cloudflare) is a separate platform feature, not
  configured in this repository.
- **Needs checking (not visible in the code):** whether the `WangjiD1Backup` task is still
  registered and running, at what time, and the date of the newest dump; whether any R2 dump
  exists after 2026-09-14; the Time Travel retention window on the current plan; whether the
  plan allows another cron trigger.

`D1_BACKUP_API_TOKEN` is still read by the Workflow, and `helpers/figure-reports.js` also uses it
as one of the keys for the daily figure-report limit (`FIGURE_REPORT_SECRET_NAMES`). Rotating the
token therefore also changes that key.

## One-time deployment setup (for the R2 Workflow)

1. Create a Cloudflare API token scoped to this account with D1 read access.
2. Store it as a Worker secret (never commit the value):

   ```powershell
   wrangler secret put D1_BACKUP_API_TOKEN
   ```

3. The Worker (and the Workflow class with it) is deployed by
   `.github/workflows/apms-worker-deploy.yml` when a change under this folder is merged to `main`.

The R2 bucket is private. Do not add a public custom domain or `r2.dev` access.

## Run a cloud backup by hand

```powershell
wrangler workflows trigger ap-math-os-d1-backup
wrangler workflows instances list ap-math-os-d1-backup
```

## Check a backup

R2 Workflow dump:

```powershell
wrangler r2 object get apmath-d1-backups/<object-key> --file backup.sql
```

Local PC dump: open the newest `C:\Users\USER\Documents\wangji-db-backups\<date>\ap-math-os.sql`
and the last lines of `backup.log` (`OK ap-math-os -> ...` or `FAIL ...`).

Confirm that the SQL file is non-empty and contains both schema statements and inserts. For an
R2 dump, the matching `<object-key>.json` manifest identifies its source bookmark.

## Recovery drill (safe target first)

Never test a restore against production. Create a temporary D1 database, take the selected SQL
dump (from R2 or from the local backup folder), import it, and validate row counts and
representative student records:

```powershell
wrangler d1 create ap-math-os-restore-test
wrangler d1 execute ap-math-os-restore-test --remote --file backup.sql
wrangler d1 execute ap-math-os-restore-test --remote --command "SELECT name FROM sqlite_schema WHERE type = 'table' ORDER BY name"
wrangler d1 execute ap-math-os-restore-test --remote --command "SELECT COUNT(*) AS rows FROM students"
```

Delete the temporary database only after the verification results have been saved.
Production recovery requires an explicit maintenance window and approval because
D1 import/export operations can make the database temporarily unavailable.

## Failure response

- R2 Workflow run: inspect the failed Workflow instance and Worker logs. Common causes are an
  expired `D1_BACKUP_API_TOKEN`, missing D1 permission, or R2 quota. Fix the cause and trigger a
  replacement instance with `wrangler workflows trigger ap-math-os-d1-backup`.
- Local PC job: read `backup.log`. Common causes are an expired Wrangler login on that PC
  (`npx wrangler login`), the PC being off or logged out at the scheduled time, or a full disk.
  Run `tools/backup-d1.ps1` again by hand after fixing the cause.
