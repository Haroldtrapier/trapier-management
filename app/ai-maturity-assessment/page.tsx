'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import Icon from '@/components/Icon';
import { useDirectSend } from '@/components/DeliveryMode';
import LeadFallback, { submitLead } from '@/components/LeadFallback';
import { dimensions, industries, MAX, levelFor, leadSource, leadSourceLabel } from '@/lib/lead-forms';

export default function AIMaturityAssessment() {
  const directSend = useDirectSend();
  const [current, setCurrent] = useState(0);
  const [source, setSource] = useState<string | null>(null);
  useEffect(() => { setSource(leadSource(new URLSearchParams(window.location.search).get('source'))); }, []);
  const [answers, setAnswers] = useState<number[]>([]);
  const [form, setForm] = useState({ name: '', email: '', company: '', industry: '', phone: '', confirm_details: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'invalid' | 'draft'>('idle');

  const done = answers.length === dimensions.length;
  const total = answers.reduce((a, b) => a + b, 0);
  const pct = Math.round((total / MAX) * 100);
  const result = levelFor(total);
  const q = dimensions[current];

  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  useEffect(() => {
    if (focusNext.current && heading.current) {
      focusNext.current = false;
      heading.current.focus({ preventScroll: true });
      heading.current.scrollIntoView({ block: 'start' });
    }
  }, [current, done]);

  const answer = (score: number) => {
    focusNext.current = true;
    setAnswers([...answers.slice(0, current), score]);
    if (current < dimensions.length - 1) setCurrent(current + 1);
  };
  const back = () => {
    if (current === 0) return;
    focusNext.current = true;
    setAnswers(answers.slice(0, current - 1));
    setCurrent(current - 1);
  };
  const restart = () => {
    focusNext.current = true;
    setAnswers([]);
    setCurrent(0);
    setStatus('idle');
    setForm({ name: '', email: '', company: '', industry: '', phone: '', confirm_details: '' });
  };

  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: ev.target.value });
    if (status === 'draft' || status === 'invalid') setStatus('idle');
  };

  const breakdown = dimensions.map((d, i) => ({ dimension: d.name, score: answers[i] }));
  const draft = [
    'Please contact me about an AI strategy session.',
    source ? 'Inquiry source: ' + leadSourceLabel(source) : '',
    form.name, form.email, form.company, form.industry, form.phone,
    'AI readiness score: ' + total + '/' + MAX + ' (' + result.level + ')',
    ...breakdown.map(b => b.dimension + ': ' + b.score + '/5'),
  ].filter(Boolean).join('\n');

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === 'sending') return;
    if (!directSend) { setStatus('draft'); return; }
    setStatus('sending');
    const outcome = await submitLead('/api/assessment', { ...form, breakdown, source });
    setStatus(outcome);
  };

  const priorities = dimensions
    .map((d, i) => ({ ...d, score: answers[i] ?? 0 }))
    .filter(d => d.score < 5)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return (
    <main className="theme-dark relative min-h-[80vh] overflow-hidden bg-surface">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative py-24">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">AI readiness score</p>
          {!done ? (
            <>
              <h1 className="heading-3 mt-4 text-ink">Eight questions. Your score on screen.</h1>
              <p className="body-3 mt-4 text-ink-secondary">One question for each dimension of the Trapier AI Maturity Model. About three minutes.</p>
              <div className="mt-12 rounded-2xl border border-line bg-surface-raised p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="caption-2 text-ink-muted">Question {current + 1} of {dimensions.length} · <span className="text-ink-accent">{q.name}</span></p>
                  <p className="caption-3 font-mono text-ink-muted">{Math.round((current / dimensions.length) * 100)}%</p>
                </div>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-navy-800" role="progressbar" aria-valuemin={0} aria-valuemax={dimensions.length} aria-valuenow={current} aria-label="Progress">
                  <div className="h-1 origin-left rounded-full bg-gold-400 transition-transform duration-500 ease-brand" style={{ transform: `scaleX(${current / dimensions.length})` }} />
                </div>
                <h2 ref={heading} tabIndex={-1} className="scroll-mt-32 heading-4 mt-8 text-ink"><span className="sr-only">Question {current + 1} of {dimensions.length}. </span>{q.question}</h2>
                <div className="mt-8 grid gap-3">
                  {q.options.map((label, score) => (
                    <button key={label} type="button" onClick={() => answer(score)} className="group flex min-h-11 items-center justify-between gap-4 rounded-xl border border-line-strong bg-surface px-6 py-4 text-left text-ink transition-colors duration-300 ease-brand hover:border-icon-accent hover:bg-surface-sunken">
                      <span className="body-3">{label}</span>
                      <Icon name="arrow-right" className="h-5 w-5 shrink-0 text-icon-accent transition-transform duration-500 ease-brand group-hover:translate-x-1" />
                    </button>
                  ))}
                </div>
                {current > 0 && (
                  <button type="button" onClick={back} className="body-4 mt-6 inline-flex min-h-11 items-center text-ink-secondary hover:text-ink">Previous question</button>
                )}
              </div>
            </>
          ) : (
            <div className="mt-4">
              <h1 ref={heading} tabIndex={-1} className="scroll-mt-24 heading-3 text-ink">Your AI readiness score<span className="sr-only"> is {total} out of {MAX}, {result.level}.</span></h1>
              <div className="mt-12 rounded-2xl border border-line bg-surface-raised p-6 sm:p-10">
                <div className="flex flex-wrap items-end gap-6">
                  <p className="font-mono text-7xl font-semibold text-ink">{total}<span className="text-3xl text-ink-muted">/{MAX}</span></p>
                  <p className="heading-4 pb-2 text-ink-accent">{result.level} · {pct}%</p>
                </div>
                <p className="body-2 mt-6 max-w-prose text-ink-secondary">{result.message}</p>

                <h2 className="title-1 mt-10 text-ink">Score by dimension</h2>
                <ul className="mt-6 space-y-4">
                  {dimensions.map((d, i) => (
                    <li key={d.name}>
                      <div className="flex justify-between gap-4">
                        <span className="body-4 text-ink">{d.name}</span>
                        <span className="caption-3 font-mono text-ink-muted">{answers[i]}/5</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-800">
                        <div className="h-1.5 rounded-full bg-gold-400" style={{ width: `${(answers[i] / 5) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>

                <h2 className="title-1 mt-10 text-ink">{priorities.length === 3 ? 'Your top three priorities' : 'Next steps'}</h2>
                {!priorities.length && <p className="body-3 mt-4 text-ink-secondary">You selected the highest level in each area. Validate those scores with recent project results, review risks with each system owner and repeat the assessment next quarter.</p>}
                <ol className="mt-6 space-y-6">
                  {priorities.map((d, i) => (
                    <li key={d.name} className="flex gap-4">
                      <span className="font-mono text-sm text-ink-accent">0{i + 1}</span>
                      <div><p className="body-3 font-semibold text-ink">{d.name}</p><p className="body-4 mt-1 text-ink-secondary">{d.recommendation}</p></div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 rounded-2xl border border-line bg-surface-raised p-6 sm:p-10">
                {status === 'sent' ? (
                  <>
                    <span className="text-green-500"><Icon name="check" className="h-8 w-8" /></span>
                    <h2 tabIndex={-1} role="status" ref={(el) => el?.focus()} className="scroll-mt-24 heading-4 mt-6 text-ink">Strategy session requested.</h2>
                    <p className="body-3 mt-4 text-ink-secondary">Our team will email you to arrange a time.</p>
                  </>
                ) : (
                  <>
                    <h2 className="heading-4 text-ink">Turn this score into a 90-day plan.</h2>
                    <p className="body-3 mt-4 max-w-prose text-ink-secondary">Send us your results and we will set up a strategy session. The full assessment goes deeper on each dimension and ends with ranked use cases and a roadmap.</p>
                    {(status === 'draft' || status === 'error' || status === 'invalid') && (
                      <div className="mt-6">
                        <LeadFallback drafting={status === 'draft'} subject="AI strategy session request" body={draft} invalid={status === 'invalid'} />
                      </div>
                    )}
                    <form onSubmit={submit} aria-busy={status === 'sending'} className="mt-8">
                      <fieldset disabled={status === 'sending'} className="grid min-w-0 gap-6 sm:grid-cols-2">
                        <input hidden aria-hidden="true" tabIndex={-1} autoComplete="off" name="confirm_details" value={form.confirm_details} onChange={set('confirm_details')} />
                        <div><label htmlFor="a-name" className="label">Full name</label><input id="a-name" maxLength={120} pattern=".*\S.*" title="Enter at least one non-space character." required className="field" autoComplete="name" value={form.name} onChange={set('name')} /></div>
                        <div><label htmlFor="a-email" className="label">Work email</label><input id="a-email" maxLength={254} type="email" required className="field" autoComplete="email" value={form.email} onChange={set('email')} /></div>
                        <div><label htmlFor="a-company" className="label">Organization</label><input id="a-company" maxLength={160} pattern=".*\S.*" title="Enter at least one non-space character." required className="field" autoComplete="organization" value={form.company} onChange={set('company')} /></div>
                        <div>
                          <label htmlFor="a-industry" className="label">Industry</label>
                          <select id="a-industry" required className="field" value={form.industry} onChange={set('industry')}>
                            <option value="">Choose one</option>
                            {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                          </select>
                        </div>
                        <div className="sm:col-span-2"><label htmlFor="a-phone" className="label">Phone <span className="font-normal text-ink-muted">(optional)</span></label><input id="a-phone" maxLength={40} type="tel" className="field" autoComplete="tel" value={form.phone} onChange={set('phone')} /></div>
                      </fieldset>
                      <p className="body-4 mt-5 text-ink-secondary">{directSend ? 'Submitting shares your contact details and scores with Trapier Management for follow-up.' : 'Prepare a draft with your results, then send it in your email app.'} <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link></p>
                      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <button hidden={status === 'draft'} style={status === 'draft' ? { display: 'none' } : undefined} type="submit"  disabled={status === 'sending'} className="btn-lg btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : directSend ? 'Request a strategy session' : 'Prepare session request'}<Icon name="arrow-right" className="h-5 w-5" /></button>
                        <Link href={`/contact?topic=assessment&score=${pct}`} className="body-4 inline-flex min-h-11 items-center text-ink-secondary hover:text-ink">Or write to us instead</Link>
                      </div>
                    </form>
                  </>
                )}
                <div className="mt-10 border-t border-line pt-8">
                  <button type="button" disabled={status === 'sending'} onClick={restart} className="btn-lg btn-secondary">Start over</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
