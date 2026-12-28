import { existsSync } from 'node:fs';
import { POST } from '@/app/api/applications/route';
import { deleteApplication, listApplications } from '@/lib/applications';
import { getDb } from '@/lib/db';
import { createPosition, deletePosition, updatePosition, type Position } from '@/lib/positions';
import { resumePath } from '@/lib/resume-files';
import { fixture, input, uploadedFiles, withTempDataDir } from './helpers';

withTempDataDir();

type Fields = Record<string, string | File | undefined>;
let position: Position;
let valid: Fields;

beforeEach(() => {
  position = createPosition(input);
  valid = {
    position: String(position.id),
    name: 'Sam Lee',
    email: 'sam@example.com',
    phone: '',
    link: '',
    message: '',
    consent: 'on',
    resume: fixture('resume.pdf'),
  };
});

function apply(fields: Fields, headers: Record<string, string> = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) if (value !== undefined) body.set(key, value);
  return POST(new Request('http://localhost/api/applications', { method: 'POST', body, headers }));
}

test('stores the application and its file, keeping the original name', async () => {
  const res = await apply({ ...valid, name: 'José Ñúñez', resume: fixture('resume.pdf', '履歴書.pdf') });
  expect(res.status).toBe(200);
  const [a] = listApplications();
  expect(a).toMatchObject({ name: 'José Ñúñez', resumeName: '履歴書.pdf', positionTitle: 'AI Engineer', phone: null });
  expect(existsSync(resumePath(a.resumeFile))).toBe(true);
});

test('accepts a general application', async () => {
  expect((await apply({ ...valid, position: 'general' })).status).toBe(200);
  expect(listApplications()[0]).toMatchObject({ positionId: null, positionTitle: 'General application' });
});

test('a position that closed meanwhile gives a clear error', async () => {
  updatePosition(position.id, { ...input, isOpen: false });
  const res = await apply(valid);
  expect(res.status).toBe(400);
  expect((await res.json()).errors.position).toBe(
    'This position has closed. Choose another or send a general application.',
  );
  expect(uploadedFiles()).toHaveLength(0);
});

test('shows every problem at once, including the resume', async () => {
  const { errors } = await (await apply({ ...valid, name: '', resume: undefined })).json();
  expect(errors).toEqual({ name: 'Enter your full name', resume: 'Choose your resume' });
});

test('a failed save leaves no file behind', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  getDb().exec('DROP TABLE applications');
  expect((await apply(valid)).status).toBe(500);
  expect(uploadedFiles()).toHaveLength(0);
  log.mockRestore();
});

test('consent is required and unsafe links are refused', async () => {
  const res = await apply({ ...valid, consent: undefined, link: 'javascript:alert(1)' });
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['consent', 'link']);
});

test('a request that is far too large is refused before it is read', async () => {
  const res = await apply(valid, { 'content-length': String(7 * 1024 * 1024) });
  expect(res.status).toBe(413);
  expect((await res.json()).errors.resume).toBe('Use a file up to 5 MB');
});

test('works without JavaScript', async () => {
  expect((await apply(valid, { accept: 'text/html' })).headers.get('location')).toBe('/careers?sent=1#apply');
});

test('deleting a position keeps the application; deleting the application deletes its file', async () => {
  await apply(valid);
  deletePosition(position.id);
  expect(listApplications()[0]).toMatchObject({ positionId: null, positionTitle: 'AI Engineer' });
  deleteApplication(listApplications()[0].id);
  expect(listApplications()).toHaveLength(0);
  expect(uploadedFiles()).toHaveLength(0);
});

test.each([
  ['CV.hta', 'CV.hta.pdf'],
  ['resume', 'resume.pdf'],
  ['CV.PDF', 'CV.PDF'],
])('a PDF sent as %s downloads as %s', async (sent, saved) => {
  await apply({ ...valid, resume: fixture('resume.pdf', sent) });
  expect(listApplications()[0].resumeName).toBe(saved);
});
