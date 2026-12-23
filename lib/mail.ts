import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { SITE } from './site';
import { validEmail } from './lead-forms';

type Fields = Record<string, string>;
type Data = Record<string, unknown>;

export async function readLead(request: Request): Promise<Data | null> {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return null;
  if (Number(request.headers.get('content-length')) > 32768) return null;
  try {
    const body = await request.text();
    if (body.length > 32768) return null;
    const data = JSON.parse(body);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export function line(value: unknown, limit: number) {
  return typeof value === 'string' && value.length <= limit && !/[\r\n\0]/.test(value) ? value.trim() : '';
}

export function contactInfo(data: Data) {
  const Name = line(data.name, 120);
  const Email = line(data.email, 254);
  const Company = line(data.company, 160);
  const Phone = line(data.phone, 40);
  if (!Name || !validEmail(Email) || (data.company && !Company) || (data.phone && !Phone)) return null;
  return { Name, Email, Company, Phone };
}

export function invalid() {
  return NextResponse.json({ error: 'Review the form fields and try again.' }, { status: 400 });
}

async function notify(subject: string, fields: Fields) {
  const user = process.env.GMAIL_USER?.trim();
  // Google displays app passwords in groups. Remove copy/paste spaces and line breaks.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!user || !pass || !validEmail(user)) {
    console.warn('Mail unavailable: sender configuration');
    return false;
  }

  const transport = nodemailer.createTransport({
    service: 'gmail', auth: { user, pass },
    connectionTimeout: 9000, greetingTimeout: 6000, socketTimeout: 9000,
    dnsTimeout: 4000,
  });
  try {
    const result = await transport.sendMail({
      from: { name: SITE.shortName + ' Website', address: user },
      // All inquiries must go to the published Trapier inbox.
      to: SITE.email,
      replyTo: { name: fields.Name, address: fields.Email },
      subject,
      text: Object.entries(fields).filter(([, value]) => value).map(([label, value]) => label + ': ' + value).join('\n\n'),
    });
    if (result.accepted.length) return true;
    console.warn('Mail unavailable: no accepted recipient');
    return false;
  } catch (err) {
    // Do not log error objects, SMTP transcripts, personal data or credentials.
    const { code, responseCode } = (err || {}) as { code?: string; responseCode?: number };
    const allowed = ['EAUTH','ETIMEDOUT','EDNS','ECONNECTION','ESOCKET','EENVELOPE','EMESSAGE','ETLS','ECONNRESET','EPROTOCOL'];
    const reason = code && allowed.includes(code) ? code : 'SMTP_OTHER';
    console.warn('Mail failure', reason, Number.isInteger(responseCode) ? responseCode : 'no-response');
    return false;
  } finally {
    transport.close();
  }
}

async function forwardToWebhook(payload: Data) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url || !url.startsWith('https://')) return false;
  const response = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload), signal: AbortSignal.timeout(6000),
    cache: 'no-store', redirect: 'error',
  });
  return response.ok;
}

// Wait for both routes so serverless shutdown cannot interrupt the slower one.
// Never expose submitted fields, credentials or provider errors in logs.
export async function deliver(type: 'contact' | 'assessment', subject: string, fields: Fields, breakdown?: Data[]) {
  const results = await Promise.allSettled([
    notify(subject, fields),
    forwardToWebhook({ type, ...fields, breakdown }),
  ]);
  const [mail, webhook] = results.map(r => r.status === 'fulfilled' && r.value === true);
  if (!mail && !webhook) {
    console.warn('No lead delivery confirmed', type);
    return NextResponse.json({ error: 'Delivery could not be confirmed.' }, { status: 503 });
  }
  if ((!mail && process.env.GMAIL_USER) || (!webhook && process.env.LEAD_WEBHOOK_URL)) {
    console.warn('One lead delivery channel failed', type, mail ? 'webhook' : 'email');
  }
  return NextResponse.json({ success: true });
}
