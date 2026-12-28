import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { dataDir, getDb } from './db';
import { resumePath } from './resume-files';

/** Copies the database and all resumes into a new dated folder. Safe to run while the site is in use. */
export async function backupTo(folder: string): Promise<string> {
  if (!existsSync(join(dataDir(), 'site.db'))) throw new Error(`No website data found in ${dataDir()}. Check DATA_DIR.`);
  const target = join(folder, `backup-${new Date().toISOString().replace(/[:.]/g, '-')}`);
  mkdirSync(target, { recursive: true });
  // The database goes first, so an application that arrives meanwhile cannot be listed without its resume.
  await getDb().backup(join(target, 'site.db'));
  if (existsSync(resumePath(''))) cpSync(resumePath(''), join(target, 'uploads'), { recursive: true });
  return target;
}
