import { createPosition, deletePosition, getPosition, listOpenPositions, listPositions, updatePosition } from '@/lib/positions';
import { input, withTempDataDir } from './helpers';

withTempDataDir();

test('only open positions are public', () => {
  createPosition({ ...input, title: 'Open one', isOpen: true });
  createPosition({ ...input, title: 'Closed one', isOpen: false });
  expect(listOpenPositions().map((p) => p.title)).toEqual(['Open one']);
  expect(listPositions().map((p) => p.title)).toEqual(['Closed one', 'Open one']);
});

test('same title gets a different link, and editing keeps the link', () => {
  const a = createPosition({ ...input, title: 'AI Engineer' });
  const b = createPosition({ ...input, title: 'AI Engineer' });
  expect(a.slug).toBe('ai-engineer');
  expect(b.slug).toBe('ai-engineer-2');
  updatePosition(a.id, { ...input, title: 'Senior AI Engineer' });
  expect(getPosition(a.id)).toMatchObject({ title: 'Senior AI Engineer', slug: 'ai-engineer' });
});

test('a title with no Latin letters still gets a link', () => {
  expect(createPosition({ ...input, title: 'エンジニア' }).slug).toBe('position');
});

test('a deleted position is gone', () => {
  const { id } = createPosition(input);
  deletePosition(id);
  expect(getPosition(id)).toBeNull();
});

test('editing a sample position turns it into a real one', () => {
  const { id } = createPosition(input, true);
  expect(getPosition(id)!.isSample).toBe(true);
  updatePosition(id, { ...input, title: 'Real job' });
  expect(getPosition(id)!.isSample).toBe(false);
});

test('updating a position that no longer exists reports it', () => {
  const { id } = createPosition(input);
  expect(updatePosition(id, input)).toBe(true);
  deletePosition(id);
  expect(updatePosition(id, input)).toBe(false);
});
