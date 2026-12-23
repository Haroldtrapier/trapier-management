'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

export async function submitLead(path: '/api/contact' | '/api/assessment', payload: object) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 40000);
  try {
    const response = await fetch(path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: controller.signal, redirect: 'error',
    });
    if (response.status === 400) return 'invalid';
    if (response.ok && (await response.json())?.success === true) return 'sent';
    return 'error';
  } catch {
    return 'error';
  } finally {
    clearTimeout(timeout);
  }
}

export default function LeadFallback({ subject, body, invalid, drafting }: { drafting: boolean; subject: string; body: string; invalid: boolean }) {
  const [copied, setCopied] = useState<'idle' | 'copied' | 'manual'>('idle');
  const heading = useRef<HTMLParagraphElement>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  useEffect(() => { setCopied('idle'); }, [body]);
  useEffect(() => { if (copied === 'manual') manual.current?.select(); }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied('copied');
    } catch {
      setCopied('manual');
    }
  }

  // Keep personal details out of page URLs and analytics link attributes.
  const draft = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject);
  const withBody = draft + '&body=' + encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
  const longDraft = withBody.length > 1800;
  return (
    <div className="rounded-xl border border-gold-500 bg-surface p-5 text-ink">
      <p role={drafting ? 'status' : 'alert'} tabIndex={-1} ref={heading} className="scroll-mt-24 font-semibold">
        {drafting ? 'Your email is ready to send.' : invalid ? 'Please check your entries and try again.' : 'We couldn’t confirm delivery.'}
      </p>
      <p className="body-4 mt-2 break-words">
        {!drafting && 'Your entries are still here. '}{longDraft ? 'Copy your message and paste it into an email' : 'Open a draft and send it from your email app'} to {site.email}.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={() => { window.location.href = longDraft ? draft : withBody; }} className="btn-md btn-primary">
          {longDraft ? 'Open email app' : 'Open email draft'}
        </button>
        <button type="button" onClick={copy} className="min-h-11 text-sm font-semibold underline underline-offset-4">Copy message</button>
      </div>
      <p role="status" className="body-4">{copied === 'copied' ? 'Message copied. Paste it into your email app and send it there.' : null}</p>
      {copied === 'manual' && (
        <label className="mt-3 block text-sm">Copy the text below into your email app.
          <textarea ref={manual} readOnly rows={6} value={body} className="field mt-2" onFocus={ev => ev.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}
