import { failures, formResponse, type FormResult } from '@/lib/form-response';
import { createMessage } from '@/lib/messages';
import { notifyAdmin } from '@/lib/notify';
import { allowSubmission } from '@/lib/rate-limit';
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

  let id: number;
  try {
    id = createMessage(parsed.data);
  } catch (error) {
    console.error('Could not save a message:', error);
    return failures.notSaved;
  }
  await notifyAdmin('New website message', `/admin/messages/${id}`);
  return { ok: true };
}

export async function POST(request: Request): Promise<Response> {
  return formResponse(request, await handle(request), '/contact');
}
