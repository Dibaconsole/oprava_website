import { HONEYPOT, parseDemoRequest } from '@/src/lib/demoRequest';
import { sendDemoRequest } from '@/src/lib/email';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  // Bots get a normal answer, so they have no reason to adapt
  if (body?.[HONEYPOT]) return Response.json({ ok: true });

  const request = parseDemoRequest(body);
  if (!request) return Response.json({ error: 'Invalid request' }, { status: 400 });

  try {
    await sendDemoRequest(request);
    return Response.json({ ok: true });
  } catch (e) {
    console.error('Demo request not sent:', e instanceof Error ? e.message : e);
    return Response.json({ error: 'Could not send the request' }, { status: 502 });
  }
}
