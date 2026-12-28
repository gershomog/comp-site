import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApplication, listApplications } from '@/lib/applications';
import { backupTo } from '@/lib/backup';
import { closeDb, getDb } from '@/lib/db';
import { resumePath } from '@/lib/resume-files';
import { withTempDataDir } from './helpers';

withTempDataDir();

const target = mkdtempSync(join(tmpdir(), 'company-site-backup-'));
afterAll(() => rmSync(target, { recursive: true, force: true }));

test('a backup can be used in place of the original data', async () => {
  const details = { phone: null, link: null, message: null, resumeName: 'cv.pdf' };
  createApplication(
    { positionId: null, positionTitle: 'General application', name: 'Sam', email: 's@example.com', ...details },
    Buffer.from('resume'),
    'pdf',
  );
  const folder = await backupTo(target);
  closeDb();
  process.env.DATA_DIR = folder;
  const [restored] = listApplications();
  expect(restored.name).toBe('Sam');
  expect(existsSync(resumePath(restored.resumeFile))).toBe(true);
  closeDb();
});

test('works before any resume was uploaded', async () => {
  getDb();
  expect(existsSync(join(await backupTo(target), 'site.db'))).toBe(true);
});

test('refuses to back up a folder that has no website data', async () => {
  await expect(backupTo(target)).rejects.toThrow('No website data found');
});
