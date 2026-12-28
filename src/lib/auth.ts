import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import { getDb } from './db';

export type Admin = { id: number; email: string };

export const SESSION_COOKIE = 'admin_session';
export const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

// One of the settings OWASP recommends for scrypt. Uses 32 MB per check.
const cost = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, 32, cost, (error, key) => (error ? reject(error) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `${salt.toString('base64')}:${(await derive(password, salt)).toString('base64')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, key] = stored.split(':').map((part) => Buffer.from(part, 'base64'));
  return timingSafeEqual(await derive(password, salt), key);
}

/** Creates the admin, or resets the password and ends that admin's sessions. */
export async function setAdminPassword(email: string, password: string): Promise<void> {
  if (!z.email().safeParse(email).success) throw new Error('Enter a valid email address.');
  if (password.length < 12) throw new Error('Use a password with at least 12 characters.');
  const hash = await hashPassword(password);
  const db = getDb();
  db.transaction(() => {
    db.prepare(
      `INSERT INTO admins (email, password_hash) VALUES (?, ?)
       ON CONFLICT (email) DO UPDATE SET password_hash = excluded.password_hash`,
    ).run(email, hash);
    db.prepare('DELETE FROM sessions WHERE admin_id = (SELECT id FROM admins WHERE email = ?)').run(email);
  })();
}

// Only a fingerprint is stored, so a copy of the database cannot be used to log in.
const fingerprint = (token: string) => createHash('sha256').update(token).digest('hex');

let decoy: Promise<string> | undefined;

/** Returns a session token, or null when the email or password is wrong. */
export async function login(email: string, password: string): Promise<string | null> {
  const db = getDb();
  const row = db.prepare('SELECT id, password_hash AS hash FROM admins WHERE email = ?').get(email.trim()) as
    | { id: number; hash: string }
    | undefined;
  // Unknown emails take just as long as known ones, so response time does not reveal who has an account.
  const matches = await verifyPassword(password, row?.hash ?? (await (decoy ??= hashPassword('decoy'))));
  if (!row || !matches) return null;

  const token = randomBytes(32).toString('base64url');
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  db.prepare('INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)').run(
    fingerprint(token),
    row.id,
    Date.now() + SESSION_MS,
  );
  return token;
}

export function getSessionAdmin(token: string | undefined, now = Date.now()): Admin | null {
  if (!token) return null;
  const row = getDb()
    .prepare(
      `SELECT admins.id, admins.email FROM sessions JOIN admins ON admins.id = sessions.admin_id
       WHERE token_hash = ? AND expires_at > ?`,
    )
    .get(fingerprint(token), now) as Admin | undefined;
  return row ?? null;
}

export function logout(token: string): void {
  getDb().prepare('DELETE FROM sessions WHERE token_hash = ?').run(fingerprint(token));
}
