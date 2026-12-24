import { randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { SITE } from './site';
import { mailSenderConfigured, validEmail } from './lead-forms';
import { acceptedInbox, deliverEmailFirst } from './lead-delivery';
import { readBoundedJSON } from './request-json';
import { prepareWebForm, publicFormId } from './form-submission';

type Fields = Record<string, string>;
type Data = Record<string, unknown>;

export async function readLead(request: Request): Promise<Data | null> {
  const parsed = await readBoundedJSON(request, 32768);
  const data = parsed.ok ? parsed.data : null;
  return data && typeof data === 'object' && !Array.isArray(data) ? data as Data : null;
}

export function line(value: unknown, limit: number) {
  return typeof value === 'string' && value.length <= limit && !/[\r\n\0]/.test(value) ? value.trim() : '';
}

export function contactInfo(data: Data) {
  // Hidden form field that people never see or fill. A value means a script
  // filled every input, so the inquiry is rejected like any invalid form.
  if (data.confirm_details) return null;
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
  if (!user || !pass || !mailSenderConfigured(user, pass)) {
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
    if (acceptedInbox(result.accepted, SITE.email)) return true;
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

// Email acceptance is a prerequisite, not an optional fallback. Only
// forward after email is accepted, so a failed mail submission does not
// silently create a CRM record that a visitor may duplicate by retrying.
export async function deliver(type: 'contact' | 'assessment', subject: string, fields: Fields, breakdown?: Data[]) {
  const receiptFields = { ...fields, 'Inquiry reference': randomUUID() };
  const configured = process.env.WEB3FORMS_FORM_ID?.trim();
  if (configured) {
    const id = publicFormId(configured);
    if (!id) return NextResponse.json({ error: 'Delivery could not be confirmed.' }, { status: 503 });
    // Return only the prepared submission to the originating browser.
    // The client still has to get acceptance directly from Web3Forms.
    return NextResponse.json(prepareWebForm(id, subject, receiptFields), {
      headers: { 'Cache-Control': 'private, no-store' },
    });
  }
  const { emailAccepted, webhookAccepted } = await deliverEmailFirst(
    () => notify(subject, receiptFields),
    process.env.LEAD_WEBHOOK_URL
      ? () => forwardToWebhook({ type, ...receiptFields, breakdown })
      : undefined,
  );
  if (!emailAccepted) {
    console.warn('No inbox mail acceptance confirmed', type);
    return NextResponse.json({ error: 'Delivery could not be confirmed.' }, { status: 503 });
  }
  if (webhookAccepted === false) console.warn('Optional lead webhook failed', type);
  // Provider acceptance is not evidence of receipt in the actual mailbox.
  return NextResponse.json({ success: true });
}
