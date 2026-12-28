import { readFile } from 'node:fs/promises';
import { cookies } from 'next/headers';
import { getApplication } from '@/lib/applications';
import { getSessionAdmin, SESSION_COOKIE } from '@/lib/auth';
import { attachment } from '@/lib/content-disposition';
import { resumePath } from '@/lib/resume-files';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  if (!getSessionAdmin((await cookies()).get(SESSION_COOKIE)?.value))
    return new Response('Log in to download this file.', { status: 401 });

  const application = getApplication(Number((await params).id));
  const bytes = application && (await readFile(resumePath(application.resumeFile)).catch(() => null));
  if (!application || !bytes) return new Response('This file does not exist.', { status: 404 });

  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': attachment(application.resumeName),
      'Cache-Control': 'private, no-store',
    },
  });
}
