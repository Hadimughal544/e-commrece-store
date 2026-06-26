import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!process.env.SMTP_HOST) {
    console.log(`[DEV EMAIL] To: ${to}\nSubject: ${subject}\n${html}`);
    return;
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? "noreply@store.com",
    to,
    subject,
    html,
  });
}

export function verificationEmailHtml(name: string, url: string) {
  return `
    <h1>Verify your email</h1>
    <p>Hi ${name},</p>
    <p>Please verify your email address by clicking the link below:</p>
    <a href="${url}">Verify Email</a>
    <p>This link expires in 24 hours.</p>
  `;
}

export function resetPasswordEmailHtml(name: string, url: string) {
  return `
    <h1>Reset your password</h1>
    <p>Hi ${name},</p>
    <p>Click the link below to reset your password:</p>
    <a href="${url}">Reset Password</a>
    <p>This link expires in 1 hour.</p>
  `;
}
