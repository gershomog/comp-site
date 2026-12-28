type Entry = { count: number; resetAt: number };

const entries = new Map<string, Entry>();

/** Counts one attempt and says whether it is allowed. Kept in memory, which suits a single server. */
export function checkRateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  if (entries.size > 10_000) for (const [k, e] of entries) if (e.resetAt < now) entries.delete(k);
  let entry = entries.get(key);
  if (!entry || entry.resetAt < now) entries.set(key, (entry = { count: 0, resetAt: now + windowMs }));
  entry.count++;
  return entry.count <= limit;
}

export function clearRateLimit(key: string): void {
  entries.delete(key);
}

/**
 * Identifies the visitor by address. Visitors can fake X-Forwarded-For, so it only counts when our own
 * proxy sets it, and then only the last entry. Otherwise everyone shares one key.
 */
export function clientKey(headers: Headers): { key: string; shared: boolean } {
  const address = headers.get('x-forwarded-for')?.split(',').at(-1)?.trim();
  return process.env.TRUST_PROXY === '1' && address ? { key: address, shared: false } : { key: 'shared', shared: true };
}

/** Public forms: 10 submissions per visitor in 10 minutes. */
export function allowSubmission(form: string, headers: Headers): boolean {
  const { key, shared } = clientKey(headers);
  return checkRateLimit(`${form}:${key}`, shared ? 100 : 10, 10 * 60 * 1000);
}
