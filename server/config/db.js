const { createClient } = require('@libsql/client');
const { dbFile: localFile } = require('./paths');

// Par défaut : fichier SQLite, placé hors du dossier de l'app (voir paths.js).
// TURSO_DATABASE_URL (optionnel) : base distante Turso, pour un hébergeur sans disque persistant.
const client = createClient(
  process.env.TURSO_DATABASE_URL
    ? { url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN }
    : { url: `file:${localFile}` }
);

// Petite surcouche pour garder des appels proches de l'ancien better-sqlite3 :
// db.get / db.all / db.run, mais asynchrones (à utiliser avec await).
const db = {
  async get(sql, ...args) {
    const { rows } = await client.execute({ sql, args });
    return rows[0];
  },
  async all(sql, ...args) {
    const { rows } = await client.execute({ sql, args });
    return rows;
  },
  async run(sql, ...args) {
    const { rowsAffected } = await client.execute({ sql, args });
    return { changes: rowsAffected };
  },
};

db.ready = client.batch([
  `CREATE TABLE IF NOT EXISTS users (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    email   TEXT UNIQUE NOT NULL COLLATE NOCASE,
    password TEXT NOT NULL,
    name    TEXT DEFAULT 'Admin',
    created_at TEXT DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS articles (
    id               TEXT PRIMARY KEY,
    title            TEXT NOT NULL,
    slug             TEXT UNIQUE NOT NULL,
    content          TEXT NOT NULL DEFAULT '',
    excerpt          TEXT DEFAULT '',
    meta_title       TEXT DEFAULT '',
    meta_description TEXT DEFAULT '',
    keywords         TEXT DEFAULT '[]',
    image            TEXT DEFAULT '',
    image_alt        TEXT DEFAULT '',
    category         TEXT DEFAULT 'renovation',
    city_tags        TEXT DEFAULT '[]',
    published        INTEGER DEFAULT 0,
    created_at       TEXT DEFAULT (datetime('now')),
    updated_at       TEXT DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id         TEXT PRIMARY KEY,
    nom        TEXT NOT NULL,
    email      TEXT NOT NULL DEFAULT '',
    telephone  TEXT NOT NULL DEFAULT '',
    ville      TEXT NOT NULL DEFAULT '',
    sujet      TEXT NOT NULL,
    message    TEXT NOT NULL DEFAULT '',
    email_sent INTEGER NOT NULL DEFAULT 0,
    done       INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS stats (
    day    TEXT NOT NULL,
    event  TEXT NOT NULL,
    page   TEXT NOT NULL,
    source TEXT NOT NULL,
    count  INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, event, page, source)
  )`,
], 'write').then(() => {
  console.log('✅ Base prête —', process.env.TURSO_DATABASE_URL ? 'Turso' : localFile);
});

module.exports = db;
