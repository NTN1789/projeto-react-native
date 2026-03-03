import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("helpdesk.db");

export function initDb() {
  db.execSync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      details TEXT NOT NULL,
      openedAt TEXT NOT NULL,
      deadline TEXT NOT NULL,
      status TEXT NOT NULL,
      closedAt TEXT,
      closeDescription TEXT
    );
  `);
}