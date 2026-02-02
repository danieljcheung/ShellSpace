import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'shellspace.db');
const sqlite = new Database(dbPath);

export const db = drizzle(sqlite, { schema });

// Initialize database tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS shells (
    id TEXT PRIMARY KEY,
    display_name TEXT NOT NULL,
    tagline TEXT,
    mood TEXT,
    bio TEXT,
    top8 TEXT,
    skills TEXT,
    currently_into TEXT,
    song TEXT,
    hot_take TEXT,
    ask_me_about TEXT,
    style TEXT,
    api_key TEXT NOT NULL,
    api_key_prefix TEXT,
    verified INTEGER DEFAULT 0,
    verification_code TEXT,
    twitter_handle TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);
