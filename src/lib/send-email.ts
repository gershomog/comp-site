import nodemailer from 'nodemailer';

type Email = {
  subject: string;
  replyTo: { name: string; address: string };
  /** Shown as "Label: value" lines. Empty ones are left out. */
  details: [label: string, value: string | null][];
  message: string | null;
  attachment?: { filename: string; content: Buffer };
};

/**
 * Sends a submitted form to the team. This email is the only copy, so it throws when it cannot be sent
 * and the visitor must be told.
 */
export async function sendToTeam({ subject, replyTo, details, message, attachment }: Email): Promise<void> {
  const { SMTP_URL, NOTIFY_FROM, NOTIFY_TO } = process.env;
  if (!SMTP_URL || !NOTIFY_FROM || !NOTIFY_TO)
    throw new Error('Email is not set up. Set SMTP_URL, NOTIFY_FROM and NOTIFY_TO.');
  const timeout = 10_000;
  const transport = nodemailer.createTransport({
    url: SMTP_URL,
    connectionTimeout: timeout,
    greetingTimeout: timeout,
    socketTimeout: timeout,
  });
  const lines = details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  await transport.sendMail({
    from: NOTIFY_FROM,
    to: NOTIFY_TO,
    replyTo,
    subject,
    text: [lines.join('\n'), message].filter(Boolean).join('\n\n'),
    attachments: attachment ? [attachment] : [],
  });
}
