import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Enterprise AI engineering and transformation',
  description: 'Assess, build and govern practical enterprise AI workflows with measurable goals, human review and team training.',
  alternates: { canonical: '/enterprise' },
};

const engagements = [
  { icon: 'compass' as const, heading: 'Assess and prioritize', description: 'Map an expensive or repetitive workflow, establish the baseline, and define success.', deliverables: 'Ranked use cases, ROI assumptions, data and risk requirements.' },
  { icon: 'cpu' as const, heading: 'Engineer a bounded pilot', description: 'Build the integration in an agreed environment and test ordinary cases, exceptions and failures.', deliverables: 'A tested workflow, evaluation evidence and a human review point.' },
  { icon: 'graduation' as const, heading: 'Transition and measure', description: 'Train the responsible team, compare results with the original baseline and decide what to scale.', deliverables: 'Operating instructions, named owners, measurement and escalation plan.' },
];

export default function Enterprise() {
  return (
    <main>
      <section className="theme-dark relative overflow-hidden bg-surface">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow">Enterprise AI</p>
            <h1 className="heading-1 mt-4 text-ink">Make AI an operating capability.</h1>
            <p className="body-1 mt-6 max-w-xl text-ink-secondary">Practical engineering, workflow integration and training to move AI from a promising idea to an accountable system.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact?topic=assessment&source=enterprise" className="btn-lg btn-primary">Discuss an AI project <Icon name="arrow-right" className="h-5 w-5" /></Link>
              <Link href="/ai-maturity-assessment?source=enterprise" className="btn-lg btn-secondary">Get your AI readiness score</Link>
            </div>
          </div>
          <aside aria-label="Engagement outcomes" className="rounded-2xl border border-line-strong bg-surface-raised p-6 sm:p-8 lg:col-span-5">
            <p className="eyebrow">What you can expect</p>
            <ul className="mt-6 divide-y divide-line-strong">
              {['A clear business baseline', 'An agreed quality and risk threshold', 'A person accountable for the system', 'A decision on whether to expand'].map(item => <li key={item} className="flex items-center gap-3 py-4 text-ink"><Icon name="check" className="h-5 w-5 shrink-0 text-icon-accent" />{item}</li>)}
            </ul>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Delivery roadmap</p>
            <h2 className="heading-3 mt-4 text-ink">A measured path from discovery to delivery.</h2>
            <p className="body-3 mt-5 text-ink-secondary">We agree on scope and the schedule together. Every phase has a defined output before the next begins.</p>
          </div>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {engagements.map((e, i) => <li key={e.heading} className="grid gap-4 py-8 sm:grid-cols-[4rem_1fr]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400"><Icon name={e.icon} /></span>
              <div><p className="caption-2 text-ink-accent">Phase 0{i + 1}</p><h3 className="heading-4 mt-2 text-ink">{e.heading}</h3><p className="body-3 mt-3 text-ink-secondary">{e.description}</p><p className="body-4 mt-4 text-ink"><strong>Deliverables:</strong> {e.deliverables}</p></div>
            </li>)}
          </ol>
        </div>
      </section>
      <section className="section bg-surface-sunken">
        <div className="container-page grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><p className="eyebrow">Illustrative use case</p><h2 className="heading-3 mt-4 text-ink">Review supplier invoices against purchase orders.</h2><p className="body-3 mt-5 text-ink-secondary">A practical example of how engineering and control can work together. This is not a customer case study or a performance claim.</p><Link href="/roi-calculator" className="btn-lg btn-secondary mt-8">Estimate your ROI <Icon name="arrow-right" className="h-5 w-5" /></Link></div>
          <div className="rounded-2xl border border-line bg-surface-raised p-6 sm:p-8 lg:col-span-7">
            <dl className="divide-y divide-line">
              {[
                ['Baseline', 'Record staff minutes per invoice, volume, discrepancy rates and approval delay.'],
                ['Workflow', 'Extract line items and flag mismatches against the approved purchase order.'],
                ['Control', 'A staff member reviews discrepancies and authorizes any payment.'],
                ['Measurement', 'Compare staff time and review accuracy against the baseline; expand only with evidence.'],
              ].map(([k,v]) => <div key={k} className="py-5 first:pt-0 last:pb-0"><dt className="title-3 text-ink">{k}</dt><dd className="body-3 mt-2 text-ink-secondary">{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
      <CtaBand heading="Start with one workflow." body="Tell us where your team spends the most time, and what a successful improvement would look like." reversal="We agree on scope before implementation." cta={{label:'Discuss an AI project',href:'/contact?topic=assessment&source=enterprise'}} />
    </main>
  );
}
