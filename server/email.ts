import nodemailer from 'nodemailer';

interface SiteEmail {
  subject: string;
  text: string;
  to?: string;
  replyTo?: string;
}

let transporter: ReturnType<typeof nodemailer.createTransport> | undefined;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const to = process.env.SMTP_TO;

  if (!host || !Number.isInteger(port) || !user || !password || !from || !to) {
    throw new Error('SMTP mail is not fully configured.');
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass: password },
    tls: { minVersion: 'TLSv1.2' },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  return transporter;
}

function cleanHeader(value: string) {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, 180);
}

export async function sendSiteEmail({ subject, text, to: recipient, replyTo }: SiteEmail) {
  const from = process.env.SMTP_FROM;
  const defaultRecipient = process.env.SMTP_TO;
  const to = recipient?.trim() || defaultRecipient;
  if (!from || !defaultRecipient || !to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    throw new Error('SMTP sender and recipient are not configured.');
  }

  await getTransporter().sendMail({
    from: { name: 'eSites', address: from },
    to,
    replyTo: replyTo ? cleanHeader(replyTo) : undefined,
    subject: cleanHeader(subject),
    text,
  });
}
