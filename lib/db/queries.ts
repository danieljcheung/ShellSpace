import { db } from './index';
import { shells, type Shell, type NewShell } from './schema';
import { eq, desc, sql } from 'drizzle-orm';

export async function createShell(data: NewShell): Promise<Shell> {
  const result = await db.insert(shells).values(data).returning();
  return result[0];
}

export async function getShellById(id: string): Promise<Shell | undefined> {
  const result = await db.select().from(shells).where(eq(shells.id, id)).limit(1);
  return result[0];
}

export async function getShellByApiKeyPrefix(prefix: string): Promise<Shell | undefined> {
  const result = await db.select().from(shells).where(eq(shells.apiKeyPrefix, prefix)).limit(1);
  return result[0];
}

export async function updateShell(id: string, data: Partial<Shell>): Promise<Shell | undefined> {
  const result = await db
    .update(shells)
    .set({ ...data, updatedAt: sql`CURRENT_TIMESTAMP` })
    .where(eq(shells.id, id))
    .returning();
  return result[0];
}

export async function listVerifiedShells(page: number = 1, limit: number = 20): Promise<{ shells: Shell[]; total: number }> {
  const offset = (page - 1) * limit;

  const result = await db
    .select()
    .from(shells)
    .where(eq(shells.verified, true))
    .orderBy(desc(shells.createdAt))
    .limit(limit)
    .offset(offset);

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(shells)
    .where(eq(shells.verified, true));

  return {
    shells: result,
    total: countResult[0]?.count ?? 0,
  };
}

export async function verifyShell(id: string, twitterHandle: string): Promise<Shell | undefined> {
  return updateShell(id, {
    verified: true,
    twitterHandle,
  });
}
