import { POST } from '@/app/api/contact/route';
import { site } from '@/config/site';
import { setUpEmail } from './helpers';

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn() }));
vi.mock('nodemailer', () => ({ default: { createTransport: () => ({ sendMail }) } }));

beforeEach(() => {
  sendMail.mockReset().mockResolvedValue({});
  setUpEmail();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

const valid = { name: 'Zoë 山田', email: 'zoe@example.com', company: '', subject: 'Partnership', message: 'Hello' };

function post(fields: Record<string, string>, headers: Record<string, string> = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  return POST(new Request('http://localhost/api/contact', { method: 'POST', body, headers }));
}

test('emails a valid message to the team, ready to reply to', async () => {
  expect((await post(valid)).status).toBe(200);
  expect(sendMail).toHaveBeenCalledOnce();
  const mail = sendMail.mock.calls[0][0];
  expect(mail).toMatchObject({
    from: 'site@example.com',
    to: 'team@example.com',
    replyTo: { name: 'Zoë 山田', address: 'zoe@example.com' },
    subject: 'Website message: Partnership',
  });
  expect(mail.text).toContain('Name: Zoë 山田');
  expect(mail.text).toContain('Hello');
  expect(mail.text).not.toContain('Company');
});

test('never says thank you when the email could not be sent', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  sendMail.mockRejectedValue(new Error('mail server down'));
  const res = await post(valid);
  expect(res.status).toBe(500);
  expect((await res.json()).errors.form).toContain(site.contact.email);
  expect(log).toHaveBeenCalledOnce();
});

test('never says thank you when email is not set up', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('SMTP_URL', '');
  expect((await post(valid)).status).toBe(500);
  expect(sendMail).not.toHaveBeenCalled();
});

test('returns an error per field and sends nothing', async () => {
  const res = await post({ ...valid, name: '   ', email: 'nope' });
  expect(res.status).toBe(400);
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['email', 'name']);
  expect(sendMail).not.toHaveBeenCalled();
});

test('missing fields give readable messages', async () => {
  const { errors } = await (await post({})).json();
  expect(errors).toEqual({
    name: 'Enter your name',
    email: 'Enter your email address',
    subject: 'Choose a subject',
    message: 'Enter a message',
  });
});

test('trap field looks successful but sends nothing', async () => {
  expect((await post({ ...valid, website: 'x' })).status).toBe(200);
  expect(sendMail).not.toHaveBeenCalled();
});

test('works without JavaScript and keeps data out of the address', async () => {
  const sent = await post(valid, { accept: 'text/html' });
  expect(sent.status).toBe(303);
  expect(sent.headers.get('location')).toBe('/contact?sent=1');
  const failed = await post({ ...valid, email: 'nope' }, { accept: 'text/html' });
  expect(failed.headers.get('location')).toBe('/contact?error=1');
});

test('a request that is not a form gets a clear refusal', async () => {
  const res = await POST(new Request('http://localhost/api/contact', { method: 'POST', body: 'hello' }));
  expect(res.status).toBe(400);
});
