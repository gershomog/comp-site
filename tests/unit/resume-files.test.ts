import { MAX_RESUME_BYTES } from '@/lib/form-options';
import { checkResume } from '@/lib/resume-files';
import { fixture } from './helpers';

test('accepts real PDF and DOCX files', async () => {
  expect(await checkResume(fixture('resume.pdf'))).toMatchObject({ ok: true, ext: 'pdf' });
  expect(await checkResume(fixture('resume.docx'))).toMatchObject({ ok: true, ext: 'docx' });
});

test('goes by the content, not the name', async () => {
  expect(await checkResume(fixture('resume.pdf', 'resume.exe'))).toMatchObject({ ok: true, ext: 'pdf' });
});

test.each([
  ['nothing chosen', null, 'Choose your resume'],
  ['the empty entry browsers send', new File([], ''), 'Choose your resume'],
  ['an empty file', new File([], 'a.pdf'), 'This file is empty'],
  ['a renamed program', new File(['MZ and more program text'], 'a.pdf'), 'Use a PDF or DOCX file'],
  ['a file that is too large', new File([new Uint8Array(MAX_RESUME_BYTES + 1)], 'a.pdf'), 'Use a file up to 5 MB'],
])('rejects %s', async (_name, file, error) => {
  expect(await checkResume(file)).toEqual({ ok: false, error });
});
