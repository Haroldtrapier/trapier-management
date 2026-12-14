'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { site } from '@/lib/site';

type Dimension = { name: string; question: string; options: string[]; recommendation: string };

// Option index = score (0-5). Matches the 8 dimensions on /ai-maturity-model.
const dimensions: Dimension[] = [
  {
    name: 'Data foundation',
    question: 'How would you describe your organization’s data foundation?',
    options: [
      'Data lives in spreadsheets, paper and people’s heads',
      'Some systems capture data, but it is siloed and inconsistent',
      'Key data is digitized and a few teams can report on it',
      'Centralized data with defined owners and quality standards',
      'Trusted, governed data available across the business',
      'Real-time, well-governed data powering decisions everywhere',
    ],
    recommendation: 'Bring your highest-value operational data (jobs, orders, claims, bids) into one governed source before buying AI tools.',
  },
  {
    name: 'AI capability',
    question: 'What is your current level of AI use?',
    options: [
      'No AI in use',
      'Individuals experiment with chat tools',
      'One or two pilots or proofs of concept',
      'At least one AI use case running in production',
      'Several production AI systems with measured results',
      'AI is built into core workflows and products',
    ],
    recommendation: 'Pick one high-frequency, high-cost workflow and take a single AI use case from pilot to production with a number attached.',
  },
  {
    name: 'Process integration',
    question: 'How well is AI or automation built into daily operations?',
    options: [
      'Processes are manual and undocumented',
      'Processes are documented but rarely automated',
      'Some tasks are automated with basic tools',
      'Automation connects several systems end to end',
      'AI output feeds directly into operational decisions',
      'Processes keep improving from AI feedback',
    ],
    recommendation: 'Map your top three workflows end to end and find the hand-offs where AI or automation removes the most delay.',
  },
  {
    name: 'Talent and culture',
    question: 'How ready is your team for AI-driven change?',
    options: [
      'Little awareness and some resistance',
      'Interest, but no training',
      'Some staff trained, with informal champions',
      'Dedicated AI or data roles and a training program',
      'Leaders sponsor AI and teams propose use cases',
      'AI-first culture with continuous upskilling',
    ],
    recommendation: 'Name an executive sponsor and a frontline champion in each department, and train people on their real tasks.',
  },
  {
    name: 'Governance and ethics',
    question: 'How do you manage AI risk, security and policy?',
    options: [
      'No policy on AI use',
      'Informal guidance only',
      'A written acceptable-use policy',
      'A review step for new AI tools and data access',
      'Formal AI governance with risk and compliance oversight',
      'Governance is automated, audited and improved over time',
    ],
    recommendation: 'Publish an AI acceptable-use policy and a short review checklist for any tool that touches customer or financial data.',
  },
  {
    name: 'Technology infrastructure',
    question: 'How ready is your technology for AI?',
    options: [
      'Legacy or on-premises systems with no integrations',
      'A mix of disconnected software tools',
      'Core systems in the cloud, with limited APIs',
      'An integrated cloud stack with APIs between key systems',
      'A scalable data and AI platform in place',
      'A modern, automated platform built for fast AI deployment',
    ],
    recommendation: 'Get API access to your core systems (ERP, CRM, field or claims tools) so AI can read and write where the work happens.',
  },
  {
    name: 'Value realization',
    question: 'How do you measure the value of technology investments?',
    options: [
      'We do not measure it',
      'Anecdotes and gut feel',
      'Some before-and-after numbers on select projects',
      'Defined KPIs and ROI targets for each initiative',
      'Portfolio-level ROI tracking reviewed by leadership',
      'Value tracking drives every investment decision',
    ],
    recommendation: 'Set a baseline and a dollar-denominated KPI for every AI initiative before it starts.',
  },
  {
    name: 'Innovation and adaptation',
    question: 'How quickly does your organization adopt new approaches?',
    options: [
      'Change is rare and slow',
      'We react when competitors force it',
      'Occasional innovation projects',
      'A structured process for testing new ideas',
      'Regular experiments, with winners scaled fast',
      'Innovation is continuous and part of the strategy',
    ],
    recommendation: 'Run AI ideas on a 90-day cycle: test, measure, then scale it or cut it.',
  },
];

const MAX = dimensions.length * 5;

const levelFor = (score: number) => {
  if (score <= 10) return { level: 'Beginner', message: 'You are early. The first win is usually a clean data foundation and one well-chosen use case.' };
  if (score <= 20) return { level: 'Developing', message: 'You have started. The next step is moving pilots into production with a number attached to each one.' };
  if (score <= 30) return { level: 'Intermediate', message: 'You have real capability. Now it is about scaling what works and cutting what does not.' };
  if (score <= 35) return { level: 'Advanced', message: 'You are ahead of most of your industry. The gains now come from governance, measurement and scale.' };
  return { level: 'Optimized', message: 'You are operating at the front of the field. The work now is keeping the edge.' };
};

const industries = ['Construction', 'Retail', 'Hospitality', 'Insurance', 'Government contracting', 'Professional services', 'Other'];

export default function AIMaturityAssessment() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [form, setForm] = useState({ name: '', email: '', company: '', industry: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const done = answers.length === dimensions.length;
  const total = answers.reduce((a, b) => a + b, 0);
  const pct = Math.round((total / MAX) * 100);
  const result = levelFor(total);
  const q = dimensions[current];

  const answer = (score: number) => {
    setAnswers([...answers.slice(0, current), score]);
    if (current < dimensions.length - 1) setCurrent(current + 1);
  };
  const back = () => {
    if (current === 0) return;
    setAnswers(answers.slice(0, current - 1));
    setCurrent(current - 1);
  };
  const restart = () => { setAnswers([]); setCurrent(0); setStatus('idle'); };

  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: ev.target.value });

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          score: total,
          maxScore: MAX,
          level: result.level,
          breakdown: dimensions.map((d, i) => ({ dimension: d.name, score: answers[i] })),
        }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const priorities = dimensions
    .map((d, i) => ({ ...d, score: answers[i] ?? 0 }))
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
                <h2 className="heading-4 mt-8 text-ink">{q.question}</h2>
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
            <div role="status" className="mt-4">
              <h1 className="heading-3 text-ink">Your AI readiness score</h1>
              <div className="mt-12 rounded-2xl border border-line bg-surface-raised p-6 sm:p-10">
                <div className="flex flex-wrap items-end gap-6">
                  <p className="font-mono text-7xl font-semibold text-ink">{total}<span className="text-3xl text-ink-muted">/{MAX}</span></p>
                  <p className="heading-4 pb-2 text-ink-accent">{result.level}</p>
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

                <h2 className="title-1 mt-10 text-ink">Your top three priorities</h2>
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
                    <h2 className="heading-4 mt-6 text-ink">Results received.</h2>
                    <p className="body-3 mt-4 text-ink-secondary">We will reply by email to set up a strategy session that turns these scores into a 90-day plan.</p>
                  </>
                ) : (
                  <>
                    <h2 className="heading-4 text-ink">Turn this score into a 90-day plan.</h2>
                    <p className="body-3 mt-4 max-w-prose text-ink-secondary">Send us your results and we will set up a strategy session. The full assessment goes deeper on each dimension and ends with ranked use cases and a roadmap.</p>
                    {status === 'error' && (
                      <div role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                        Your results did not send. Try again, or email us at {site.email}.
                      </div>
                    )}
                    <form onSubmit={submit} className="mt-8 grid gap-6 sm:grid-cols-2">
                      <div><label htmlFor="a-name" className="label">Full name</label><input id="a-name" required className="field" autoComplete="name" value={form.name} onChange={set('name')} /></div>
                      <div><label htmlFor="a-email" className="label">Work email</label><input id="a-email" type="email" required className="field" autoComplete="email" value={form.email} onChange={set('email')} /></div>
                      <div><label htmlFor="a-company" className="label">Organization</label><input id="a-company" required className="field" autoComplete="organization" value={form.company} onChange={set('company')} /></div>
                      <div>
                        <label htmlFor="a-industry" className="label">Industry</label>
                        <select id="a-industry" required className="field" value={form.industry} onChange={set('industry')}>
                          <option value="">Choose one</option>
                          {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2"><label htmlFor="a-phone" className="label">Phone <span className="font-normal text-ink-muted">(optional)</span></label><input id="a-phone" type="tel" className="field" autoComplete="tel" value={form.phone} onChange={set('phone')} /></div>
                      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                        <button type="submit" disabled={status === 'sending'} className="btn-lg btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Book a strategy session'}<Icon name="arrow-right" className="h-5 w-5" /></button>
                        <Link href={`/contact?topic=assessment&score=${pct}`} className="body-4 inline-flex min-h-11 items-center text-ink-secondary hover:text-ink">Or write to us instead</Link>
                      </div>
                    </form>
                  </>
                )}
                <div className="mt-10 border-t border-line pt-8">
                  <button type="button" onClick={restart} className="btn-lg btn-secondary">Start over</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
