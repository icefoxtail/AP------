-- Dedicated release database only. Never run on the APMS student database.
CREATE TABLE IF NOT EXISTS release_head (
  singleton INTEGER PRIMARY KEY CHECK(singleton = 1),
  generation INTEGER NOT NULL DEFAULT 0,
  digest TEXT NOT NULL DEFAULT '',
  app TEXT NOT NULL,
  lease TEXT, expires INTEGER,
  event_id TEXT, kind TEXT, envelope TEXT, private_hash TEXT
);
CREATE TABLE IF NOT EXISTS release_history (
  generation INTEGER PRIMARY KEY,
  event_id TEXT NOT NULL UNIQUE,
  kind TEXT NOT NULL CHECK(kind IN ('source','index','rollback')),
  digest TEXT NOT NULL UNIQUE,
  parent TEXT NOT NULL,
  envelope TEXT NOT NULL,
  private_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS release_work (
  generation INTEGER PRIMARY KEY REFERENCES release_history(generation),
  state TEXT NOT NULL CHECK(state IN ('CHECK_STUDENT','REGISTER','GIT_SAVED','DONE','SUPERSEDED')),
  git_sha TEXT, receipt_hash TEXT
);
-- No outbox row is produced by a failed compare-and-swap or a lease update.
CREATE TRIGGER IF NOT EXISTS record_release AFTER UPDATE OF generation ON release_head
BEGIN
  INSERT INTO release_history VALUES
    (NEW.generation,NEW.event_id,NEW.kind,NEW.digest,OLD.digest,NEW.envelope,NEW.private_hash);
  UPDATE release_work SET state = 'SUPERSEDED' WHERE generation = OLD.generation
    AND state IN ('CHECK_STUDENT','REGISTER','GIT_SAVED');
  INSERT INTO release_work(generation,state) VALUES (NEW.generation,'CHECK_STUDENT');
END;
