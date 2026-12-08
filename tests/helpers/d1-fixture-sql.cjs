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

module.exports = { applyFixtureStatement, applyFixtureSetup };
