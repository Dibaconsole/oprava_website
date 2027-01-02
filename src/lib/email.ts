import 'server-only';
import { EXTRA, type DemoRequest } from './demoRequest';

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Sends a demo request to the Oprava team through Resend. Throws if it was not accepted. */
export async function sendDemoRequest(r: DemoRequest) {
  const { RESEND_API_KEY, DEMO_EMAIL_FROM, DEMO_EMAIL_TO } = process.env;
  if (!RESEND_API_KEY || !DEMO_EMAIL_FROM || !DEMO_EMAIL_TO) {
    throw new Error('Missing RESEND_API_KEY, DEMO_EMAIL_FROM or DEMO_EMAIL_TO');
  }

  const extra = EXTRA[r.organizationType];
  const rows: [string, string][] = [
    ['Name', `${r.firstName} ${r.lastName}`],
    ['Email', r.email],
    ['Organization', r.organization],
    ['Job title', r.jobTitle],
    ['Organization type', r.organizationType],
    ...(extra && r.extra ? [[extra.label, r.extra] as [string, string]] : []),
    ['Country or region', r.country],
    ['Primary objective', r.objective],
    ...(r.message ? [['Message', r.message] as [string, string]] : []),
  ];

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: DEMO_EMAIL_FROM,
      to: DEMO_EMAIL_TO.split(',').map((s) => s.trim()).filter(Boolean),
      reply_to: r.email,
      subject: `Demo request: ${r.organization} (${r.organizationType})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<div style="font-family:Arial,sans-serif;color:#0B0D12;max-width:600px">
<h2 style="font-weight:500;border-bottom:3px solid #F3D28F;padding-bottom:12px">New demo request</h2>
<table style="border-collapse:collapse;font-size:15px;line-height:1.5">${rows.map(([k, v]) =>
        `<tr><td style="padding:8px 24px 8px 0;color:#5F6875;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}</table>
<p style="color:#5F6875;font-size:13px">Reply to this email to answer ${escapeHtml(r.firstName)} directly.</p>
</div>`,
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
