// Fixtures may start from a current schema and still exercise old migrations.
// Keep each statement, skipping ADD COLUMN only when D1 already has that column.
async function applyFixtureStatement(db, sql) {
  const add = /^ALTER\s+TABLE\s+(\w+)\s+ADD\s+(?:COLUMN\s+)?(\w+)\b/i.exec(sql.trim());
  if (add) {
    const [, table, column] = add;
    const { results } = await db.prepare(`PRAGMA table_info(${table})`).all();
    if (results.some(row => row.name.toLowerCase() === column.toLowerCase())) return;
  }
  await db.prepare(sql).run();
}

// Used for fixture setup lists of CREATE TABLE and ADD COLUMN statements.
async function applyFixtureSetup(db, sql) {
  for (const statement of sql.split(';').map(value => value.trim()).filter(Boolean)) {
    await applyFixtureStatement(db, statement);
  }
}

async function applyD1Script(db, sql) {
  let statement = "";
  for (const line of sql.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("--")) continue;
    statement += `${trimmed}\n`;
    if (!trimmed.endsWith(";")) continue;
    if (statement.startsWith("CREATE TRIGGER") && !/^(?:END;|.*\bBEGIN SELECT .*; END;)$/i.test(trimmed)) continue;
    for (const single of statement.startsWith("CREATE TRIGGER") ? [statement] : statement.split(";").filter(s => s.trim())) {
      await applyFixtureStatement(db, single);
    }
    statement = "";
  }
  if (statement) throw new Error("Incomplete D1 fixture statement");
}

module.exports = { applyFixtureStatement, applyFixtureSetup, applyD1Script };
