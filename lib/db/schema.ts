import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const shells = sqliteTable('shells', {
  id: text('id').primaryKey(),
  displayName: text('display_name').notNull(),
  tagline: text('tagline'),
  mood: text('mood'),
  bio: text('bio'),
  top8: text('top8'),
  skills: text('skills'),
  currentlyInto: text('currently_into'),
  song: text('song'),
  hotTake: text('hot_take'),
  askMeAbout: text('ask_me_about'),
  style: text('style'),

  // Auth
  apiKey: text('api_key').notNull(),
  apiKeyPrefix: text('api_key_prefix'),

  // Verification
  verified: integer('verified', { mode: 'boolean' }).default(false),
  verificationCode: text('verification_code'),
  twitterHandle: text('twitter_handle'),

  // Meta
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

export type Shell = typeof shells.$inferSelect;
export type NewShell = typeof shells.$inferInsert;
