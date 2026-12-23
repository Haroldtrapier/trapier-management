'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from '@/components/Icon';

const example = { hours: '12', rate: '45', weeks: '48', setup: '7500', monthly: '300', delay: '2' };

const fields = [
  { key: 'hours', label: 'Team hours saved each week', max: 100000, step: 0.01 },
  { key: 'rate', label: 'Labor cost per hour ($)', max: 100000, step: 0.01 },
  { key: 'weeks', label: 'Working weeks per year', min: 1, max: 52, step: 1 },
  { key: 'setup', label: 'One-time setup cost ($)', max: 1000000000, step: 0.01 },
  { key: 'monthly', label: 'Monthly operating cost ($)', max: 100000000, step: 0.01 },
  { key: 'delay', label: 'Months until launch', max: 36, step: 1 },
] as const;

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

function estimate(input: typeof example) {
  const { hours, rate, weeks, setup, monthly, delay } = input;
  const activeMonths = Math.max(0, 12 - Number(delay));
  const annualHours = Number(hours) * Number(weeks);
  const monthlyValue = annualHours * Number(rate) / 12;
  const firstYearCost = Number(setup) + activeMonths * Number(monthly);
  const firstYearNet = activeMonths * monthlyValue - firstYearCost;
  const monthlyNet = monthlyValue - Number(monthly);
  const payback = monthlyNet <= 0 ? 'No positive return' : Number(setup) === 0 ? 'No upfront cost' :
    number.format(Number(delay) + Number(setup) / monthlyNet) + ' months';
  const roi = firstYearCost > 0 ? number.format(100 * firstYearNet / firstYearCost) + '%' : 'No first-year costs';

  return {
    firstYearNet,
    metrics: [
      ['Hours saved in year one', number.format(annualHours * activeMonths / 12)],
      ['Value of that time', money.format(activeMonths * monthlyValue)],
      ['First-year costs', money.format(firstYearCost)],
      ['First-year ROI', roi],
      ['Payback from project start', payback],
      ['Three-year net value', money.format((36 - Number(delay)) * monthlyNet - Number(setup))],
    ],
  };
}

export default function ROICalculator() {
  const [input, setInput] = useState(example);
  const [valid, setValid] = useState(true);
  const summary = useRef<HTMLElement>(null);
  const result = valid ? estimate(input) : null;

  return (
    <main>
      <section className="theme-dark relative overflow-hidden bg-surface">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative py-16 lg:py-20">
          <p className="eyebrow">AI ROI calculator</p>
          <h1 className="heading-1 mt-6 max-w-4xl text-ink">When would AI pay for itself?</h1>
          <p className="body-1 mt-6 max-w-prose text-ink-secondary">Compare the value of time your team could save with the cost of building and running one workflow.</p>
        </div>
      </section>
      <section className="container-page grid items-start gap-10 py-16 lg:grid-cols-2 lg:gap-16">
        <form
          onSubmit={(event) => { event.preventDefault(); summary.current?.focus(); }}
          onChange={(event) => setValid(!event.currentTarget.querySelector(':invalid'))}
        >
          <h2 className="heading-3">Your assumptions</h2>
          <p className="body-3 mt-4 text-ink-secondary">Replace the example numbers with your own. Count time saved across the whole team after review and corrections.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className="flex flex-col justify-end">
                <label htmlFor={field.key} className="label">{field.label}</label>
                <input
                  className="field invalid:border-red-600" id={field.key} type="number" required
                  min={'min' in field ? field.min : 0} max={field.max} step={field.step}
                  inputMode={field.step === 1 ? 'numeric' : 'decimal'}
                  value={input[field.key]}
                  onChange={(event) => setInput({ ...input, [field.key]: event.target.value })}
                />
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="submit" className="btn-lg btn-primary">View estimate<Icon name="arrow-right" className="h-5 w-5" /></button>
            <button type="button" className="btn-lg btn-secondary" onClick={() => { setInput(example); setValid(true); }}>Reset example</button>
          </div>
          <p className="body-4 mt-5 text-ink-muted">Figures update as you type. The calculator runs in your browser.</p>
        </form>

        <section ref={summary} tabIndex={-1} aria-labelledby="estimate" className="theme-dark min-w-0 scroll-mt-24 rounded-2xl bg-surface p-6 text-ink sm:p-9">
          <h2 id="estimate" className="eyebrow">First-year net value</h2>
          <div aria-live="polite" aria-atomic="true">
            {result ? (
              <p className="heading-2 mt-3 break-words tabular-nums">{money.format(result.firstYearNet)}</p>
            ) : (
              <p className="body-2 mt-3">Check the highlighted fields. Enter positive or zero amounts, 1 to 52 working weeks and 0 to 36 months until launch.</p>
            )}
          </div>
          {result && (
            <dl className="mt-6 divide-y divide-line">
              {result.metrics.map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                  <dt className="body-3 text-ink-secondary">{label}</dt>
                  <dd className="title-3 break-words tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="body-4 mt-5 text-ink-secondary">Time saved gives your team capacity for other work. Cash savings depend on how you use those hours.</p>
          <Link href="/contact?topic=assessment" className="btn-lg btn-primary mt-7 text-center">Discuss your estimate<Icon name="arrow-right" className="h-5 w-5 shrink-0" /></Link>
        </section>

        <details className="border-t border-line pt-6 lg:col-span-2">
          <summary className="title-2 cursor-pointer">How we calculate the estimate</summary>
          <div className="body-3 mt-4 max-w-prose space-y-4 text-ink-secondary">
            <p>We multiply weekly hours saved by working weeks and hourly labor cost, then divide by 12. This gives the average monthly value of time recovered.</p>
            <p>Setup costs count at the start. Time savings and monthly operating costs begin after launch. We subtract total costs from the value of time recovered over the first 12 and 36 months. First-year ROI divides the first year’s net value by its costs.</p>
            <p>Payback includes the months before launch plus the time needed to recover setup costs from monthly value after expenses. The estimate assumes steady use after launch, excludes revenue growth and rounds dollars for display.</p>
          </div>
        </details>
      </section>
    </main>
  );
}
