import { readFileSync } from 'node:fs';
import { POST } from '@/app/api/applications/route';
import { site } from '@/config/site';
import { positions } from '@/content/positions';
import { fixture, setUpEmail } from './helpers';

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

type Fields = Record<string, string | File | undefined>;
const valid: Fields = {
  position: positions[0].slug,
  name: 'Sam Lee',
  email: 'sam@example.com',
  phone: '',
  link: '',
  message: '',
  consent: 'on',
  resume: fixture('resume.pdf'),
};

function apply(fields: Fields, headers: Record<string, string> = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) if (value !== undefined) body.set(key, value);
  return POST(new Request('http://localhost/api/applications', { method: 'POST', body, headers }));
}

test('emails the application with the resume attached, keeping the original name', async () => {
  const res = await apply({ ...valid, name: 'José Ñúñez', resume: fixture('resume.pdf', '履歴書.pdf') });
  expect(res.status).toBe(200);
  const mail = sendMail.mock.calls[0][0];
  expect(mail).toMatchObject({
    to: 'team@example.com',
    replyTo: { name: 'José Ñúñez', address: 'sam@example.com' },
    subject: `Job application: ${positions[0].title}`,
  });
  expect(mail.text).not.toContain('Phone');
  expect(mail.attachments).toHaveLength(1);
  expect(mail.attachments[0].filename).toBe('履歴書.pdf');
  expect(readFileSync('tests/fixtures/resume.pdf').equals(mail.attachments[0].content)).toBe(true);
});

test('accepts a general application', async () => {
  expect((await apply({ ...valid, position: 'general' })).status).toBe(200);
  expect(sendMail.mock.calls[0][0].subject).toBe('Job application: General application');
});

test('a position that closed meanwhile gives a clear error', async () => {
  const res = await apply({ ...valid, position: 'no-longer-listed' });
  expect(res.status).toBe(400);
  expect((await res.json()).errors.position).toBe(
    'This position has closed. Choose another or send a general application.',
  );
  expect(sendMail).not.toHaveBeenCalled();
});

test('never says thank you when the email could not be sent', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  sendMail.mockRejectedValue(new Error('mail server down'));
  const res = await apply(valid);
  expect(res.status).toBe(500);
  expect((await res.json()).errors.form).toContain(site.contact.email);
});

test('shows every problem at once, including the resume', async () => {
  const { errors } = await (await apply({ ...valid, name: '', resume: undefined })).json();
  expect(errors).toEqual({ name: 'Enter your full name', resume: 'Choose your resume' });
});

test('consent is required and unsafe links are refused', async () => {
  const res = await apply({ ...valid, consent: undefined, link: 'javascript:alert(1)' });
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['consent', 'link']);
});

test('a request that is far too large is refused before it is read', async () => {
  const res = await apply(valid, { 'content-length': String(7 * 1024 * 1024) });
  expect(res.status).toBe(413);
  expect((await res.json()).errors.resume).toBe('Use a file up to 4 MB');
});

test('works without JavaScript', async () => {
  expect((await apply(valid, { accept: 'text/html' })).headers.get('location')).toBe('/careers?sent=1#apply');
});

test.each([
  ['CV.hta', 'CV.hta.pdf'],
  ['resume', 'resume.pdf'],
  ['CV.PDF', 'CV.PDF'],
])('a PDF sent as %s is attached as %s', async (sent, attached) => {
  await apply({ ...valid, resume: fixture('resume.pdf', sent) });
  expect(sendMail.mock.calls[0][0].attachments[0].filename).toBe(attached);
});
