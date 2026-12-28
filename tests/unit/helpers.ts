import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { closeDb } from '@/lib/db';
import type { PositionInput } from '@/lib/positions';

/** Gives every test its own empty data folder, so nothing ever touches ./data. */
export function withTempDataDir(): void {
  let dir: string;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'company-site-unit-'));
    process.env.DATA_DIR = dir;
  });
  afterEach(() => {
    closeDb();
    rmSync(dir, { recursive: true, force: true });
  });
}

export const input: PositionInput = {
  title: 'AI Engineer',
  department: 'Engineering',
  location: 'Remote',
  jobType: 'Full-time',
  description: 'Build things.',
  requirements: 'Know things.',
  isOpen: true,
};

export function fixture(file: 'resume.pdf' | 'resume.docx', name: string = file): File {
  return new File([new Uint8Array(readFileSync(`tests/fixtures/${file}`))], name);
}

export function uploadedFiles(): string[] {
  const folder = join(process.env.DATA_DIR!, 'uploads');
  return existsSync(folder) ? readdirSync(folder) : [];
}
