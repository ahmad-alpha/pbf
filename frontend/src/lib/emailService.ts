import nodemailer from 'nodemailer';

// Generate a 6-digit verification code
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Initialize email transporter
function getEmailTransporter() {
  const host = process.env.EMAIL_HOST;
  const port = parseInt(process.env.EMAIL_PORT || '587');
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  if (!host || !user || !pass) {
    throw new Error(
      `Email configuration is incomplete. Required: EMAIL_HOST, EMAIL_USER, EMAIL_PASSWORD. ` +
      `Got: host=${host}, user=${user}, pass=${pass ? '***' : 'missing'}`
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user,
      pass,
    },
  });
}

// Send verification code email
export type SendEmailResult = {
  success: boolean;
  previewUrl?: string | null;
};

export async function sendVerificationEmail(
  email: string,
  code: string,
  userName?: string
): Promise<SendEmailResult> {
  try {
    const transporter = getEmailTransporter();

    // Verify connection before sending
    await transporter.verify();

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"PBF Website" <noreply@pbf.com>',
      to: email,
      subject: 'Your Email Verification Code - PBF Website',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Email Verification Code</h2>
          <p>Hello${userName ? ` ${userName}` : ''},</p>
          <p>Your verification code is:</p>
          <div style="background-color: #f0f0f0; padding: 20px; text-align: center; border-radius: 5px; margin: 20px 0;">
            <h1 style="letter-spacing: 5px; color: #333;">${code}</h1>
          </div>
          <p>This code will expire in 10 minutes.</p>
          <p>If you didn't request this code, please ignore this email.</p>
          <p>Best regards,<br>PBF Website Team</p>
        </div>
      `,
      text: `Your verification code is: ${code}. This code will expire in 10 minutes.`,
    };

    const info = await transporter.sendMail(mailOptions);
    // If using a test account like Ethereal, nodemailer provides a preview URL
    // which is extremely helpful during development.
    const previewUrl = (nodemailer as any).getTestMessageUrl
      ? (nodemailer as any).getTestMessageUrl(info) || null
      : null;

    console.log('Email sent successfully:', {
      messageId: info.messageId,
      to: email,
      previewUrl,
      timestamp: new Date().toISOString(),
    });

    return { success: true, previewUrl };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error('Error sending verification email:', {
      email,
      error: errorMsg,
      emailHost: process.env.EMAIL_HOST,
      emailUser: process.env.EMAIL_USER,
      timestamp: new Date().toISOString(),
    });
    return { success: false, previewUrl: null };
  }
}
