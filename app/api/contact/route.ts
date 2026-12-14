import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_RE, forwardToWebhook, notify } from '@/lib/mail';

export async function POST(request: NextRequest) {
  try {
    const { name, email, company, phone, message, topic, score } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const fields = {
      Name: name,
      Email: email,
      Company: company,
      Phone: phone,
      Topic: topic,
      'Readiness score': score ? `${score}%` : 'Not taken',
      Message: message,
    };
    await Promise.all([notify(`New Contact Form: ${name}`, fields, email), forwardToWebhook({ type: 'contact', ...fields })]);

    return NextResponse.json({ success: true, message: 'Thank you for your message!' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Failed to process submission' }, { status: 500 });
  }
}
