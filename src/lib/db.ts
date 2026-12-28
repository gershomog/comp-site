import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import Database from 'better-sqlite3';

/** Each entry upgrades the database by one version. Only ever add to the end. */
const migrations = [
  `
  CREATE TABLE positions (
    id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, department TEXT NOT NULL,
    location TEXT NOT NULL, job_type TEXT NOT NULL, description TEXT NOT NULL, requirements TEXT NOT NULL,
    is_open INTEGER NOT NULL, is_sample INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
  );
  CREATE TABLE applications (
    id INTEGER PRIMARY KEY, position_id INTEGER REFERENCES positions(id) ON DELETE SET NULL,
    position_title TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, link TEXT, message TEXT,
    resume_file TEXT NOT NULL UNIQUE, resume_name TEXT NOT NULL, consent_at TEXT NOT NULL, created_at TEXT NOT NULL
  );
  CREATE TABLE messages (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, subject TEXT NOT NULL,
    body TEXT NOT NULL, handled INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
  );
  CREATE TABLE admins (
    id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL
  );
  CREATE TABLE sessions (
    token_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  `,
];

// Kept on globalThis so that reloading code during development does not open a new connection each time.
const store = globalThis as unknown as { siteDb?: Database.Database };

export function dataDir(): string {
  return resolve(/* turbopackIgnore: true */ process.env.DATA_DIR || './data');
}

/** Opens the database on first use, creating or upgrading it when needed. */
export function getDb(): Database.Database {
  if (store.siteDb) return store.siteDb;
  mkdirSync(dataDir(), { recursive: true });
  const db = new Database(join(dataDir(), 'site.db'));
  db.pragma('busy_timeout = 5000');
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.transaction(() => {
    const version = db.pragma('user_version', { simple: true }) as number;
    migrations.slice(version).forEach((sql) => db.exec(sql));
    db.pragma(`user_version = ${migrations.length}`);
  }).immediate();
  store.siteDb = db;
  return db;
}

export function closeDb(): void {
  store.siteDb?.close();
  store.siteDb = undefined;
}
