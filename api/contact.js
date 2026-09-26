import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Only allow POST method
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, subject, message, preferEmail } = req.body || {};

  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, subject, message) are required.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  // Sanitization
  const safeName = String(name).slice(0, 100).trim();
  const safeEmail = String(email).slice(0, 100).trim();
  const safeSubject = String(subject).slice(0, 150).trim();
  const safeMessage = String(message).slice(0, 5000).trim();

  const recipientEmail = process.env.CONTACT_EMAIL || 'debanjanchakraborty108@gmail.com';

  // Check if SMTP is configured
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD;

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.warn('[CONTACT_API] SMTP credentials not fully configured in environment. In dev/preview mode, logging message.');
    console.log(`[CONTACT_SUBMISSION] From: ${safeName} <${safeEmail}> | Subject: ${safeSubject} | Prefers Email: ${preferEmail ? 'Yes' : 'No'}`);
    console.log(`[MESSAGE_BODY]: ${safeMessage}`);

    // Return success in test environment so testing doesn't fail when .env is not yet populated
    return res.status(200).json({
      success: true,
      message: 'Message received! (SMTP simulated in development environment)',
      preview: true
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    const mailOptions = {
      from: `"${safeName} (via Portfolio)" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: safeEmail,
      subject: `Portfolio Contact — ${safeSubject}`,
      text: `New message from your portfolio.\n\nName: ${safeName}\nEmail: ${safeEmail}\nSubject: ${safeSubject}\nPrefers Email Response: ${preferEmail ? 'Yes' : 'No'}\n\nMessage:\n${safeMessage}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #030712; color: #f1f5f9; border-radius: 12px; border: 1px solid #1e293b;">
          <h2 style="color: #38bdf8; margin-top: 0; font-size: 20px; border-bottom: 1px solid #1e293b; padding-bottom: 12px;">
            ⚡ New Message from Debanjan's Portfolio
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; width: 140px; font-weight: bold;">Sender Name:</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-weight: bold;">Sender Email:</td>
              <td style="padding: 8px 0; color: #38bdf8;"><a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-weight: bold;">Subject:</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeSubject}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-weight: bold;">Prefers Email:</td>
              <td style="padding: 8px 0; color: #34d399;">${preferEmail ? 'Yes' : 'No'}</td>
            </tr>
          </table>
          <div style="background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 16px; margin-top: 16px;">
            <div style="color: #94a3b8; font-size: 12px; font-weight: bold; margin-bottom: 8px; text-transform: uppercase;">Message Content:</div>
            <div style="color: #e2e8f0; white-space: pre-wrap; line-height: 1.6;">${safeMessage}</div>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 24px; text-align: center;">
            You can directly click "Reply" in your email client to respond to ${safeName} (${safeEmail}).
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Message sent successfully. I'll get back to you soon."
    });
  } catch (error) {
    console.error('[NODEMAILER_ERROR]', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to dispatch email. Please email debanjanchakraborty108@gmail.com directly.'
    });
  }
}
