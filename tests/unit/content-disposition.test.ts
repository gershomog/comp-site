import { attachment } from '@/lib/content-disposition';

test('download names survive accents and cannot break the header', () => {
  expect(attachment('履歴書.pdf')).toBe(
    `attachment; filename="___.pdf"; filename*=UTF-8''${encodeURIComponent('履歴書.pdf')}`,
  );
  expect(attachment('a"\r\nX: y.pdf')).not.toMatch(/[\r\n]/);
  expect(attachment('a"b.pdf')).toContain('filename="a_b.pdf"');
});

test('a damaged name does not cause an error', () => {
  expect(() => attachment('bad\ud800.pdf')).not.toThrow();
});
