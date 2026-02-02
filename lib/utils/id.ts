import { nanoid } from 'nanoid';

export function generateShellId(): string {
  return nanoid(12);
}

export function generateVerificationCode(): string {
  return `SHELL-${nanoid(8).toUpperCase()}`;
}

export function generateApiKey(): string {
  return `sk_shell_${nanoid(32)}`;
}

export function getApiKeyPrefix(apiKey: string): string {
  return apiKey.substring(0, 16);
}
