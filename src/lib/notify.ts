import nodemailer from 'nodemailer';

/**
 * Tells the team that something new arrived. Contains no personal details, only a link to the admin area.
 * Never throws: the submission is already saved, so an email problem must not affect the visitor.
 */
export async function notifyAdmin(subject: string, adminPath: string): Promise<void> {
  const { SMTP_URL, NOTIFY_FROM, NOTIFY_TO, SITE_URL = 'http://localhost:3000' } = process.env;
  if (!SMTP_URL || !NOTIFY_FROM || !NOTIFY_TO) return;
  try {
    const timeout = 5000;
    const transport = nodemailer.createTransport({
      url: SMTP_URL,
      connectionTimeout: timeout,
      greetingTimeout: timeout,
      socketTimeout: timeout,
    });
    await transport.sendMail({
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      subject,
      text: `${subject}\n\nOpen it in the admin area: ${new URL(adminPath, SITE_URL).href}`,
    });
  } catch (error) {
    console.error('Could not send the notification email:', error instanceof Error ? error.message : error);
  }
}
