import Link from 'next/link';
import Icon from '@/components/Icon';

type Action = { href: string; label: string };
type Product = {
  title: string;
  category: string;
  introduction: string;
  action: Action;
  secondary: Action;
  example: {
    heading: string;
    details: [string, string][];
  };
  stepsTitle: string;
  steps: [string, string][];
  related: Action;
};

export default function ProductOverview({
  title, category, introduction, action, secondary, example, stepsTitle, steps, related,
}: Product) {
  return (
    <main>
      <section className="theme-dark relative overflow-hidden bg-surface">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow">{category}</p>
            <h1 className="heading-1 mt-6 break-words text-ink">{title}</h1>
            <p className="body-1 mt-6 max-w-prose text-ink-secondary">{introduction}</p>
            <div className="mt-9 flex flex-col gap-4 text-center sm:flex-row sm:flex-wrap">
              {action.href.startsWith('https://') ? (
                <a href={action.href} target="_blank" rel="noopener noreferrer" className="btn-lg btn-primary">
                  {action.label}<Icon name="arrow-up-right" className="h-5 w-5 shrink-0" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link href={action.href} className="btn-lg btn-primary">
                  {action.label}<Icon name="arrow-right" className="h-5 w-5 shrink-0" />
                </Link>
              )}
              <Link href={secondary.href} className="btn-lg btn-secondary">{secondary.label}</Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-line-strong bg-surface-raised p-6 sm:p-8 lg:col-span-5">
            <p className="caption-2 text-ink-accent">Illustrative example</p>
            <h2 className="heading-4 mt-3 text-ink">{example.heading}</h2>
            <dl className="mt-6 space-y-5 border-t border-line-strong pt-6">
              {example.details.map(([label, detail]) => (
                <div key={label}>
                  <dt className="title-3 text-ink">{label}</dt>
                  <dd className="body-4 mt-1 text-ink-secondary">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <section className="container-page grid gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="heading-3 text-ink">{stepsTitle}</h2>
          <Link href={related.href} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-gold-500 decoration-2 underline-offset-4">
            {related.label}<Icon name="arrow-right" className="h-5 w-5 shrink-0" />
          </Link>
        </div>
        <ol className="divide-y divide-line lg:col-span-6 lg:col-start-7">
          {steps.map(([heading, text], index) => (
            <li key={heading} className="flex gap-5 py-6 first:pt-0 last:pb-0">
              <span aria-hidden="true" className="mt-1 font-mono text-sm text-ink-accent">0{index + 1}</span>
              <div>
                <h3 className="title-1 text-ink">{heading}</h3>
                <p className="body-3 mt-2 text-ink-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
