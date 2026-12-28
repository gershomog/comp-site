import { fileTypeFromBuffer } from 'file-type';
import { MAX_RESUME_BYTES } from './form-options';

export type ResumeCheck = { ok: true; ext: 'pdf' | 'docx'; bytes: Buffer } | { ok: false; error: string };

const refuse = (error: string): ResumeCheck => ({ ok: false, error });

/** Decides by the file's real content. Its name and claimed type can be anything. */
export async function checkResume(file: File | null): Promise<ResumeCheck> {
  if (!file || (file.size === 0 && !file.name)) return refuse('Choose your resume');
  if (file.size === 0) return refuse('This file is empty');
  if (file.size > MAX_RESUME_BYTES) return refuse('Use a file up to 4 MB');
  const bytes = Buffer.from(await file.arrayBuffer());
  const type = await fileTypeFromBuffer(bytes).catch(() => undefined);
  if (type?.ext !== 'pdf' && type?.ext !== 'docx') return refuse('Use a PDF or DOCX file');
  return { ok: true, ext: type.ext, bytes };
}
