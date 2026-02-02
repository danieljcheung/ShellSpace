import CryptoJS from 'crypto-js';
import { getShellByApiKeyPrefix } from '@/lib/db/queries';
import { getApiKeyPrefix } from '@/lib/utils/id';

export function hashApiKey(apiKey: string): string {
  return CryptoJS.SHA256(apiKey).toString();
}

export function verifyApiKey(apiKey: string, hashedKey: string): boolean {
  return hashApiKey(apiKey) === hashedKey;
}

export async function validateApiKey(authHeader: string | null): Promise<{ valid: boolean; shellId?: string }> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { valid: false };
  }

  const apiKey = authHeader.substring(7);
  if (!apiKey.startsWith('sk_shell_')) {
    return { valid: false };
  }

  const prefix = getApiKeyPrefix(apiKey);
  const shell = await getShellByApiKeyPrefix(prefix);

  if (!shell) {
    return { valid: false };
  }

  if (!verifyApiKey(apiKey, shell.apiKey)) {
    return { valid: false };
  }

  return { valid: true, shellId: shell.id };
}
