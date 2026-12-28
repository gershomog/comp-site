import { randomUUID } from 'node:crypto';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileTypeFromBuffer } from 'file-type';
import { dataDir } from './db';
import { MAX_RESUME_BYTES } from './form-options';

export type ResumeExt = 'pdf' | 'docx';
export type ResumeCheck = { ok: true; ext: ResumeExt; bytes: Buffer } | { ok: false; error: string };

const refuse = (error: string): ResumeCheck => ({ ok: false, error });

/** Decides by the file's real content. Its name and claimed type can be anything. */
export async function checkResume(file: File | null): Promise<ResumeCheck> {
  if (!file || (file.size === 0 && !file.name)) return refuse('Choose your resume');
  if (file.size === 0) return refuse('This file is empty');
  if (file.size > MAX_RESUME_BYTES) return refuse('Use a file up to 5 MB');
  const bytes = Buffer.from(await file.arrayBuffer());
  const type = await fileTypeFromBuffer(bytes).catch(() => undefined);
  if (type?.ext !== 'pdf' && type?.ext !== 'docx') return refuse('Use a PDF or DOCX file');
  return { ok: true, ext: type.ext, bytes };
}

export function resumePath(file: string): string {
  return join(/* turbopackIgnore: true */ dataDir(), 'uploads', file);
}

/** Stores the file under a random name in the private data folder and returns that name. */
export function saveResume(bytes: Buffer, ext: ResumeExt): string {
  mkdirSync(resumePath(''), { recursive: true });
  const file = `${randomUUID()}.${ext}`;
  try {
    writeFileSync(resumePath(file), bytes, { flag: 'wx' });
  } catch (error) {
    deleteResume(file);
    throw error;
  }
  return file;
}

/** Does nothing if the file is already gone. */
export function deleteResume(file: string): void {
  rmSync(resumePath(file), { force: true });
}
