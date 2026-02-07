import { Resend } from 'resend';

// Only initialize Resend if the API key is present
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'hello@clickwise.in';
const FROM_EMAIL = process.env.FROM_EMAIL || 'SommelierAI <notifications@clickwise.in>';

export type EmailNotification = {
  subject: string;
  html: string;
  text?: string;
};

/**
 * Send an email notification to the owner
 * Returns true if sent successfully, false if email service not configured
 */
export async function sendEmailNotification(notification: EmailNotification): Promise<boolean> {
  if (!resend) {
    console.warn('[Email] Resend not configured. Set RESEND_API_KEY to enable email notifications.');
    return false;
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFICATION_EMAIL,
      subject: notification.subject,
      html: notification.html,
      text: notification.text,
    });

    if (error) {
      console.error('[Email] Failed to send:', error);
      return false;
    }

    console.log('[Email] Sent successfully:', data?.id);
    return true;
  } catch (error) {
    console.error('[Email] Error sending email:', error);
    return false;
  }
}

// Pre-built notification templates
export const emailTemplates = {
  demoRequest: (data: { name: string; email: string; storeName: string; phone?: string }) => ({
    subject: `🎥 New Demo Request from ${data.name}`,
    html: `
      <h2>New Demo Request!</h2>
      <p>Someone wants to see SommelierAI in action.</p>
      <table style="border-collapse: collapse; margin: 20px 0;">
        <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${data.name}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Store:</td><td style="padding: 8px;">${data.storeName}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${data.phone || 'Not provided'}</td></tr>
      </table>
      <p style="margin-top: 20px;"><strong>Next step:</strong> Reach out to schedule a demo!</p>
    `,
    text: `New Demo Request!\n\nName: ${data.name}\nEmail: ${data.email}\nStore: ${data.storeName}\nPhone: ${data.phone || 'Not provided'}`,
  }),

  contactForm: (data: { name: string; email: string; storeName?: string; phone?: string; subject?: string; message?: string }) => ({
    subject: `📬 Contact Form: ${data.subject || 'New Message'} from ${data.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <table style="border-collapse: collapse; margin: 20px 0;">
        <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${data.name}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
        ${data.storeName ? `<tr><td style="padding: 8px; font-weight: bold;">Store:</td><td style="padding: 8px;">${data.storeName}</td></tr>` : ''}
        ${data.phone ? `<tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${data.phone}</td></tr>` : ''}
        ${data.subject ? `<tr><td style="padding: 8px; font-weight: bold;">Subject:</td><td style="padding: 8px;">${data.subject}</td></tr>` : ''}
      </table>
      <h3>Message:</h3>
      <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${data.message || 'No message provided'}</p>
    `,
    text: `New Contact Form\n\nName: ${data.name}\nEmail: ${data.email}\nStore: ${data.storeName || 'N/A'}\nPhone: ${data.phone || 'N/A'}\nSubject: ${data.subject || 'N/A'}\n\nMessage:\n${data.message || 'No message'}`,
  }),

  newsletterSignup: (data: { email: string }) => ({
    subject: `📧 New Newsletter Subscriber: ${data.email}`,
    html: `
      <h2>New Newsletter Signup!</h2>
      <p>Someone just subscribed to the SommelierAI newsletter.</p>
      <p style="font-size: 18px;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
    `,
    text: `New Newsletter Signup!\n\nEmail: ${data.email}`,
  }),
};
