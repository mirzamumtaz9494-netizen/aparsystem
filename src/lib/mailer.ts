import nodemailer from 'nodemailer';

export interface EmailSendResult {
  sent: boolean;
  to?: string;
  reason?: string;
}

export function getMailConfig() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '465');
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';
  const to = process.env.NOTIFY_EMAIL || user;
  const from = process.env.SMTP_FROM || (user ? `Apar System <${user}>` : '');
  const configured = Boolean(user && pass && to);

  return { host, port, user, pass, to, from, configured };
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendNotificationEmail(params: {
  subject: string;
  replyTo?: string;
  html: string;
  text: string;
}): Promise<EmailSendResult> {
  const cfg = getMailConfig();

  if (!cfg.configured) {
    console.warn(
      '[Mailer] Email delivery skipped: set SMTP_USER, SMTP_PASS, and NOTIFY_EMAIL in .env.local (or Vercel Environment Variables).'
    );
    return {
      sent: false,
      reason: 'SMTP credentials not configured yet'
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.port === 465,
      auth: {
        user: cfg.user,
        pass: cfg.pass
      }
    });

    await transporter.sendMail({
      from: cfg.from,
      to: cfg.to,
      replyTo: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html
    });

    return { sent: true, to: cfg.to };
  } catch (error) {
    console.error('[Mailer] Failed to send notification email:', error);
    return {
      sent: false,
      reason: error instanceof Error ? error.message : String(error)
    };
  }
}
