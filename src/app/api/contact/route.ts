import { failures, formResponse, type FormResult } from '@/lib/form-response';
import { allowSubmission } from '@/lib/rate-limit';
import { sendToTeam } from '@/lib/send-email';
import { contactSchema, fieldErrors, textFields } from '@/lib/validation';

const MAX_BODY_BYTES = 100 * 1024;

async function handle(request: Request): Promise<FormResult> {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return failures.tooLarge;
  if (!allowSubmission('contact', request.headers)) return failures.tooMany;

  const form = await request.formData().catch(() => null);
  if (!form) return failures.notAForm;
  // People never see this field, so only automated spam fills it in.
  if (form.get('website')) return { ok: true };

  const parsed = contactSchema.safeParse(textFields(form, ['name', 'email', 'company', 'subject', 'message']));
  if (!parsed.success) return { ok: false, status: 400, errors: fieldErrors(parsed.error) };

  const { name, email, company, subject, message } = parsed.data;
  try {
    await sendToTeam({
      subject: `Website message: ${subject}`,
      replyTo: { name, address: email },
      details: [
        ['Name', name],
        ['Email', email],
        ['Company', company],
      ],
      message,
    });
  } catch (error) {
    console.error('Could not send a message:', error);
    return failures.notSent;
  }
  return { ok: true };
}

export async function POST(request: Request): Promise<Response> {
  return formResponse(request, await handle(request), '/contact');
}
