import { positions } from '@/content/positions';
import { failures, formResponse, type FormResult } from '@/lib/form-response';
import { allowSubmission } from '@/lib/rate-limit';
import { checkResume } from '@/lib/resume-files';
import { sendToTeam } from '@/lib/send-email';
import { applicationSchema, fieldErrors, GENERAL_APPLICATION, textFields, type FieldErrors } from '@/lib/validation';

// A little more than the 4 MB resume limit, to leave room for the other fields.
const MAX_BODY_BYTES = 4.5 * 1024 * 1024;

/** Makes the name end with the real file type, so a disguised file cannot run as a program when staff open it. */
function safeName(name: string, ext: string): string {
  const short = name.slice(-200);
  return short.toLowerCase().endsWith(`.${ext}`) ? short : `${short}.${ext}`;
}

async function handle(request: Request): Promise<FormResult> {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES)
    return { ok: false, status: 413, errors: { resume: 'Use a file up to 4 MB' } };
  if (!allowSubmission('applications', request.headers)) return failures.tooMany;

  const form = await request.formData().catch(() => null);
  if (!form) return failures.notAForm;
  // People never see this field, so only automated spam fills it in.
  if (form.get('website')) return { ok: true };

  const parsed = applicationSchema.safeParse(
    textFields(form, ['position', 'name', 'email', 'phone', 'link', 'message', 'consent']),
  );
  const upload = form.get('resume');
  const resume = await checkResume(upload instanceof File ? upload : null);

  const errors: FieldErrors = parsed.success ? {} : fieldErrors(parsed.error);
  if (!resume.ok) errors.resume = resume.error;
  const wanted = form.get('position');
  const position = positions.find((p) => p.slug === wanted);
  if (wanted !== GENERAL_APPLICATION && !position)
    errors.position = 'This position has closed. Choose another or send a general application.';
  if (!parsed.success || !resume.ok || Object.keys(errors).length > 0) return { ok: false, status: 400, errors };

  const { name, email, phone, link, message } = parsed.data;
  const positionTitle = position?.title ?? 'General application';
  try {
    await sendToTeam({
      subject: `Job application: ${positionTitle}`,
      replyTo: { name, address: email },
      details: [
        ['Position', positionTitle],
        ['Name', name],
        ['Email', email],
        ['Phone', phone],
        ['LinkedIn or portfolio', link],
      ],
      message,
      attachment: { filename: safeName((upload as File).name, resume.ext), content: resume.bytes },
    });
  } catch (error) {
    console.error('Could not send an application:', error);
    return failures.notSent;
  }
  return { ok: true };
}

export async function POST(request: Request): Promise<Response> {
  return formResponse(request, await handle(request), '/careers', '#apply');
}
