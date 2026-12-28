import { readFileSync } from 'node:fs';

export function fixture(file: 'resume.pdf' | 'resume.docx', name: string = file): File {
  return new File([new Uint8Array(readFileSync(`tests/fixtures/${file}`))], name);
}

/** Pretends that email is set up. Use together with a mocked nodemailer. */
export function setUpEmail(): void {
  vi.stubEnv('SMTP_URL', 'smtp://mail.example.com');
  vi.stubEnv('NOTIFY_FROM', 'site@example.com');
  vi.stubEnv('NOTIFY_TO', 'team@example.com');
}
