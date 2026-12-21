import pg from 'pg';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('DATABASE_URL is required to check the schema.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: databaseUrl });
await client.connect();

try {
  const tables = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    ORDER BY table_name
  `);
  const names = tables.rows.map((row) => row.table_name);

  if (!names.includes('schema_migrations')) {
    console.error('Expected table schema_migrations after migrate.');
    process.exit(1);
  }

  const applied = await client.query(
    'SELECT id FROM schema_migrations ORDER BY id',
  );
  const ids = applied.rows.map((row) => row.id);

  if (!ids.includes('001_infra.sql')) {
    console.error('Expected migration 001_infra.sql to be recorded.');
    process.exit(1);
  }

  console.log(`Schema check passed: ${names.join(', ')}`);
} finally {
  await client.end();
}
