// Vercel Serverless Function — handles contact form submissions
// Sends email via Resend and posts to Slack via webhook

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { firstName, lastName, email, phone, message, budget, source, honeypot, turnstileToken } = req.body;

  // Spam check — honeypot field should be empty
  if (honeypot) return res.status(200).json({ ok: true });

  // Basic validation
  if (!firstName || !lastName || !email || !phone || !message || !budget || !source) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // ── Verify Cloudflare Turnstile token ──
  const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET_KEY;
  if (TURNSTILE_SECRET) {
    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: TURNSTILE_SECRET,
          response: turnstileToken || '',
        }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        console.error('Turnstile verification failed:', verifyData);
        return res.status(403).json({ error: 'Bot detected' });
      }
    } catch (e) {
      console.error('Turnstile verification error:', e);
    }
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;
  const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'hey@lowcode.agency';

  const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'AI Landing Page <noreply@notifications.lowcodeagency.com>';

  // ── Send email via Resend ──
  if (RESEND_API_KEY) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: RESEND_FROM_EMAIL,
          to: [NOTIFY_EMAIL],
          subject: `New Lead: ${firstName} ${lastName} — ${budget}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <table style="border-collapse:collapse;width:100%;max-width:600px;">
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${firstName} ${lastName}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Phone</td><td style="padding:8px;border-bottom:1px solid #eee;">${phone}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Budget</td><td style="padding:8px;border-bottom:1px solid #eee;">${budget}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Source</td><td style="padding:8px;border-bottom:1px solid #eee;">${source}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;vertical-align:top;">Message</td><td style="padding:8px;">${message.replace(/\n/g, '<br>')}</td></tr>
            </table>
            <p style="margin-top:16px;color:#888;font-size:13px;">Submitted from nocodeappsiwthai.com</p>
          `,
        }),
      });
      const emailData = await emailRes.json();
      if (!emailRes.ok) console.error('Resend API error:', emailData);
    } catch (e) {
      console.error('Resend error:', e);
    }
  }

  // ── Post to Slack via webhook ──
  if (SLACK_WEBHOOK_URL) {
    try {
      await fetch(SLACK_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blocks: [
            {
              type: 'header',
              text: { type: 'plain_text', text: '🚀 New Lead from AI Landing Page', emoji: true },
            },
            {
              type: 'section',
              fields: [
                { type: 'mrkdwn', text: `*Name:*\n${firstName} ${lastName}` },
                { type: 'mrkdwn', text: `*Email:*\n<mailto:${email}|${email}>` },
                { type: 'mrkdwn', text: `*Phone:*\n${phone}` },
                { type: 'mrkdwn', text: `*Budget:*\n${budget}` },
                { type: 'mrkdwn', text: `*Source:*\n${source}` },
              ],
            },
            {
              type: 'section',
              text: { type: 'mrkdwn', text: `*Message:*\n${message}` },
            },
            { type: 'divider' },
            {
              type: 'context',
              elements: [{ type: 'mrkdwn', text: 'Submitted from nocodeappsiwthai.com' }],
            },
          ],
        }),
      });
    } catch (e) {
      console.error('Slack error:', e);
    }
  }

  return res.status(200).json({ ok: true });
}
