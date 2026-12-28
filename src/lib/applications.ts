import { getDb } from './db';
import { deleteResume, saveResume, type ResumeExt } from './resume-files';

export type ApplicationInput = {
  positionId: number | null;
  positionTitle: string;
  name: string;
  email: string;
  phone: string | null;
  link: string | null;
  message: string | null;
  resumeName: string;
};

export type Application = ApplicationInput & { id: number; resumeFile: string; createdAt: string };

const select = `SELECT id, position_id AS positionId, position_title AS positionTitle, name, email, phone, link, message,
  resume_file AS resumeFile, resume_name AS resumeName, created_at AS createdAt FROM applications`;

/** Saves the resume and the record together: if the record cannot be saved, the file is removed again. */
export function createApplication(input: ApplicationInput, bytes: Buffer, ext: ResumeExt): number {
  const resumeFile = saveResume(bytes, ext);
  try {
    const now = new Date().toISOString();
    const { lastInsertRowid } = getDb()
      .prepare(
        `INSERT INTO applications (position_id, position_title, name, email, phone, link, message, resume_file, resume_name, consent_at, created_at)
         VALUES (@positionId, @positionTitle, @name, @email, @phone, @link, @message, @resumeFile, @resumeName, @now, @now)`,
      )
      .run({ ...input, resumeFile, now });
    return Number(lastInsertRowid);
  } catch (error) {
    deleteResume(resumeFile);
    throw error;
  }
}

export function listApplications(): Application[] {
  return getDb().prepare(`${select} ORDER BY id DESC`).all() as Application[];
}

export function getApplication(id: number): Application | null {
  return (getDb().prepare(`${select} WHERE id = ?`).get(id) as Application | undefined) ?? null;
}

/** Removes the resume first, so a failure can never leave a file behind with no record pointing to it. */
export function deleteApplication(id: number): void {
  const application = getApplication(id);
  if (!application) return;
  deleteResume(application.resumeFile);
  getDb().prepare('DELETE FROM applications WHERE id = ?').run(id);
}
