import { getSessionAdmin, login, logout, setAdminPassword } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { withTempDataDir } from './helpers';

withTempDataDir();

const email = 'a@example.com';
const password = 'correct horse battery';

test('right password logs in, wrong password or unknown email does not', async () => {
  await setAdminPassword(email, password);
  expect(await login('A@example.com', password)).toMatch(/^[\w-]{43}$/);
  expect(await login(email, 'wrong')).toBeNull();
  expect(await login('b@example.com', 'wrong')).toBeNull();
});

test('sessions expire after 7 days and the raw token is not stored', async () => {
  await setAdminPassword(email, password);
  const token = (await login(email, password))!;
  expect(getSessionAdmin(token)).toMatchObject({ email });
  expect(getSessionAdmin(token, Date.now() + 7 * 864e5 + 1)).toBeNull();
  expect(JSON.stringify(getDb().prepare('SELECT * FROM sessions').all())).not.toContain(token);
});

test('resetting a password ends existing sessions', async () => {
  await setAdminPassword(email, password);
  const token = (await login(email, password))!;
  await setAdminPassword(email, 'another long password');
  expect(getSessionAdmin(token)).toBeNull();
  expect(await login(email, password)).toBeNull();
});

test('logging out ends the session, and a missing or made-up token is refused', async () => {
  await setAdminPassword(email, password);
  const token = (await login(email, password))!;
  logout(token);
  expect(getSessionAdmin(token)).toBeNull();
  expect(getSessionAdmin(undefined)).toBeNull();
  expect(getSessionAdmin('made-up')).toBeNull();
});

test('short passwords and invalid emails are refused', async () => {
  await expect(setAdminPassword(email, 'short')).rejects.toThrow('at least 12 characters');
  await expect(setAdminPassword('nope', password)).rejects.toThrow('email');
});
