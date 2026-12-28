import { notifyAdmin } from '@/lib/notify';

afterEach(() => vi.unstubAllEnvs());

test('an unreachable mail server never fails a submission', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('SMTP_URL', 'smtp://127.0.0.1:1');
  vi.stubEnv('NOTIFY_TO', 'team@example.com');
  vi.stubEnv('NOTIFY_FROM', 'site@example.com');
  await expect(notifyAdmin('New message', '/admin/messages/1')).resolves.toBeUndefined();
  expect(log).toHaveBeenCalledOnce();
});

test('does nothing when email is not set up', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  log.mockClear();
  vi.stubEnv('SMTP_URL', '');
  await notifyAdmin('New message', '/admin/messages/1');
  expect(log).not.toHaveBeenCalled();
});
