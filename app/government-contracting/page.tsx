import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import CtaBand from '@/components/CtaBand';
import Faq, { faqSchema, type FaqItem } from '@/components/Faq';
import PipelineVisual from '@/components/PipelineVisual';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Government contracting support',
  description: 'Help for small and veteran-owned businesses competing for government contracts: opportunity screening, bid or no-bid decisions, capture and proposal support, and readiness. From an SBA-certified SDVOSB.',
  alternates: { canonical: '/government-contracting' },
};

const cta = { label: 'Talk about your next bid', href: '/contact?topic=govcon' };

const services = [
  {
    n: '01', icon: 'search' as const, t: 'Find the right opportunities',
    b: 'We search federal opportunities against your NAICS codes, set-asides and capacity, using our own Sturgeon AI platform, and bring you a short list instead of a flood.',
    out: ['Opportunities matched to your codes', 'Set-aside and incumbent noted', 'Recompete timing where it is known'],
  },
  {
    n: '02', icon: 'scale' as const, t: 'Decide bid or no-bid',
    b: 'Before anyone writes a page, we look at the requirements, the incumbent, the past performance asked for and how the contract actually pays: a fixed price, or only what the agency orders.',
    out: ['Requirements you must meet', 'Contract type and how you get paid', 'A written bid or no-bid call'],
  },
  {
    n: '03', icon: 'send' as const, t: 'Get a compliant response out',
    b: 'Through Capture Desk, we work with you on the response itself: what the solicitation asks for, how the answer is organized, and a final check before it goes in.',
    out: ['Compliance checklist from the solicitation', 'Response outline and reviews', 'A final check before submission'],
  },
  {
    n: '04', icon: 'shield' as const, t: 'Get ready to compete',
    b: 'For firms just starting out: SAM.gov registration, small business certifications such as SDVOSB, and a capability statement buyers can read in a minute. GovCon Command Center teaches the basics free.',
    out: ['SAM.gov and certification checklist', 'Capability statement', 'Free training to build on'],
  },
];

const fits = [
  ['New to federal work', 'You have a real business and want to know where government buyers fit into it.'],
  ['Veteran-owned and SDVOSB firms', 'You hold, or are working toward, the certifications that open set-aside work.'],
  ['Firms with a first win', 'You have one contract and want a pipeline, not another lucky break.'],
];

const faqs: FaqItem[] = [
  { q: 'Can you guarantee we win a contract?', a: 'No, and nobody honest can. What we can do is help you spend your time on bids you have a real chance at, and make sure what you submit answers what the agency asked for.' },
  { q: 'Do we need a SAM.gov registration first?', a: 'You need an active SAM.gov registration to receive a federal award. If you are not registered yet, that is where we start.' },
  { q: 'What does it cost?', a: 'It depends on the work, and we quote it before we start. GovCon Command Center training is free.' },
  { q: 'We are a prime looking for an SDVOSB partner. Is this for us?', a: 'Our federal page is. It lists our identifiers and capabilities and how to reach us about teaming.' },
];

export default function GovernmentContractingPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="theme-dark relative overflow-hidden bg-surface">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-navy-400/20 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-16 py-24 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2"><Icon name="flag" className="h-4 w-4" />Government contracting</p>
            <h1 className="heading-1 mt-6 max-w-prose text-ink">Compete for government contracts with a plan.</h1>
            <p className="body-1 mt-8 max-w-prose text-ink-secondary">
              We help small and veteran-owned businesses find the right opportunities, decide what is worth bidding, and get a compliant response out the door. Led by a service-disabled veteran who has won multiple prime federal contracts.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href={cta.href} className="btn-lg btn-primary">
                {cta.label}
                <Icon name="arrow-right" className="h-5 w-5" />
              </Link>
              <p className="body-4 text-ink-muted">The first conversation is free.</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <PipelineVisual />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-page">
          <div className="max-w-prose" data-reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="heading-2 mt-4 text-ink">From the first search to a bid you can stand behind.</h2>
            <p className="body-2 mt-6 text-ink-secondary">Take one piece or all four. Each one ends with something you can use, whether or not you bid.</p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <article key={s.n} className="flex flex-col rounded-2xl border border-line bg-surface-raised p-8" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400"><Icon name={s.icon} /></span>
                  <span className="font-mono text-sm text-ink-muted">{s.n}</span>
                </div>
                <h3 className="heading-4 mt-8 text-ink">{s.t}</h3>
                <p className="body-3 mt-4 text-ink-secondary">{s.b}</p>
                <ul className="mt-8 space-y-3 border-t border-line pt-6">
                  {s.out.map((o) => (
                    <li key={o} className="body-4 flex gap-3 text-ink"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-icon-accent" />{o}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="theme-dark section bg-surface">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow">The tools behind it</p>
              <h2 className="heading-2 mt-4 text-ink">Built by us, used on every engagement.</h2>
            </div>
            <p className="body-2 text-ink-secondary lg:col-span-5">You can use the platforms on your own, or have us run them with you.</p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            <a href={site.platforms.sturgeon} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-line bg-surface-raised p-8 transition-colors duration-300 ease-brand hover:border-line-strong" data-reveal>
              <p className="caption-2 text-ink-accent">Find and qualify</p>
              <h3 className="heading-4 mt-4 text-ink">Sturgeon AI</h3>
              <p className="body-3 mt-4 flex-1 text-ink-secondary">Federal opportunity intelligence that finds work that fits your company and helps you decide what is worth bidding.</p>
              <span className="body-4 mt-8 inline-flex items-center gap-2 font-semibold text-ink">Visit Sturgeon AI<Icon name="arrow-up-right" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span></span>
            </a>
            <Link href="/contact?topic=capture-desk" className="group flex flex-col rounded-2xl border border-line bg-surface-raised p-8 transition-colors duration-300 ease-brand hover:border-line-strong" data-reveal>
              <p className="caption-2 text-ink-accent">Decide and respond</p>
              <h3 className="heading-4 mt-4 text-ink">Capture Desk</h3>
              <p className="body-3 mt-4 flex-1 text-ink-secondary">Hands-on help qualifying an opportunity, making the bid or no-bid call, and getting a compliant response out the door.</p>
              <span className="body-4 mt-8 inline-flex items-center gap-2 font-semibold text-ink">Ask about Capture Desk<Icon name="arrow-right" className="h-4 w-4" /></span>
            </Link>
            <a href={site.platforms.govcon} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-2xl border border-line bg-surface-raised p-8 transition-colors duration-300 ease-brand hover:border-line-strong" data-reveal>
              <p className="caption-2 text-ink-accent">Learn and get ready</p>
              <h3 className="heading-4 mt-4 text-ink">GovCon Command Center</h3>
              <p className="body-3 mt-4 flex-1 text-ink-secondary">Free training that teaches small businesses how federal buying works and how to compete for it.</p>
              <span className="body-4 mt-8 inline-flex items-center gap-2 font-semibold text-ink">Visit GovCon Command Center<Icon name="arrow-up-right" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span></span>
            </a>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Who it is for</p>
            <h2 className="heading-3 mt-4 text-ink">Businesses ready to treat government work as a real line of business.</h2>
            <p className="body-3 mt-6 text-ink-secondary">
              We are government contractors ourselves: a registered federal contractor and an SBA-certified SDVOSB, with an active SAM.gov registration. We use the same tools and process on our own bids.
            </p>
            <p className="body-3 mt-4 text-ink-secondary">
              Buying for an agency, or a prime looking for an SDVOSB partner?{' '}
              <Link href="/federal" className="font-semibold text-ink underline decoration-gold-500 decoration-2 underline-offset-4">See our federal page</Link>.
            </p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {fits.map(([t, b], i) => (
              <li key={t} className="flex gap-6 border-t border-line py-8 last:border-b" data-reveal>
                <span className="font-mono text-sm text-ink-accent">0{i + 1}</span>
                <div>
                  <h3 className="title-1 text-ink">{t}</h3>
                  <p className="body-3 mt-2 text-ink-secondary">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line bg-surface-sunken">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="heading-3 mt-4 text-ink">What firms ask before they bid.</h2>
          </div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>

      <CtaBand
        heading="Bring us the next opportunity you are weighing."
        body="We will tell you plainly whether it is worth bidding, and what it would take."
        reversal="SBA-certified SDVOSB. CAGE 12LN8."
        cta={cta}
      />
    </main>
  );
}
