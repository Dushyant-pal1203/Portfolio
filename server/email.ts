import nodemailer from "nodemailer";

const recipientEmail = process.env.CONTACT_TO_EMAIL || "aditya.pal32742@gmail.com";
const senderEmail = process.env.CONTACT_FROM_EMAIL || "aditya.pal32742@gmail.com";
const senderName = process.env.CONTACT_FROM_NAME || "Portfolio Contact";

export interface ContactEmailPayload {
  name: string;
  email: string;
  message: string;
  recipientEmail?: string;
  senderName?: string;
  senderEmail?: string;
}

export function buildContactEmail({
  name,
  email,
  message,
  recipientEmail: toEmail = recipientEmail,
  senderName: fromName = senderName,
  senderEmail: fromEmail = senderEmail,
}: ContactEmailPayload) {
  const subject = `New contact message from ${name}`;
  const text = [
    `You received a new message from ${name}.`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>New contact message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br />")}</p>
    </div>
  `;

  return {
    from: `${fromName} <${fromEmail}>`,
    to: toEmail,
    replyTo: email,
    subject,
    text,
    html,
  };
}

export async function sendContactEmail(payload: ContactEmailPayload) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    throw new Error("SMTP configuration missing. Set SMTP_HOST, SMTP_USER, and SMTP_PASS to enable contact email delivery.");
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const mailOptions = buildContactEmail(payload);
  const info = await transporter.sendMail(mailOptions);
  return { success: true, messageId: info.messageId };
}
