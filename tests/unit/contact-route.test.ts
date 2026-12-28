import { POST } from '@/app/api/contact/route';
import { deleteMessage, getMessage, listMessages, setMessageHandled } from '@/lib/messages';
import { withTempDataDir } from './helpers';

withTempDataDir();

const valid = { name: 'Zoë 山田', email: 'zoe@example.com', company: '', subject: 'Partnership', message: 'Hello' };

function post(fields: Record<string, string>, headers: Record<string, string> = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  return POST(new Request('http://localhost/api/contact', { method: 'POST', body, headers }));
}

test('stores a valid message', async () => {
  expect((await post(valid)).status).toBe(200);
  expect(listMessages()[0]).toMatchObject({ name: 'Zoë 山田', subject: 'Partnership', company: null, handled: false });
});

test('returns an error per field and stores nothing', async () => {
  const res = await post({ ...valid, name: '   ', email: 'nope' });
  expect(res.status).toBe(400);
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['email', 'name']);
  expect(listMessages()).toHaveLength(0);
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

test('trap field looks successful but stores nothing', async () => {
  expect((await post({ ...valid, website: 'x' })).status).toBe(200);
  expect(listMessages()).toHaveLength(0);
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

test('messages can be marked as handled and deleted', async () => {
  await post(valid);
  const { id } = listMessages()[0];
  setMessageHandled(id, true);
  expect(getMessage(id)!.handled).toBe(true);
  deleteMessage(id);
  expect(getMessage(id)).toBeNull();
});
