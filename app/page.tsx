import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Faq, { faqSchema, type FaqItem } from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import MaturityVisual from '@/components/MaturityVisual';
import { primaryCta, site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Trapier Management | AI Services & Government Contracting' },
  description: 'We find where AI pays back in your operation, build the systems, and train your people to run them. We also help small and veteran-owned businesses compete for government contracts. Service-disabled veteran-owned. CAGE 12LN8.',
  alternates: { canonical: '/' },
};

const steps = [
  {
    n: '01', icon: 'compass' as const, title: 'Assess',
    body: 'We score your organization on the Trapier AI Maturity Model and map the workflows where AI will save hours or make money first. You get a ranked list of use cases with a business case for each one.',
    out: ['Maturity score across 8 dimensions', 'Ranked use cases with ROI logic', 'A 90-day roadmap'],
  },
  {
    n: '02', icon: 'cpu' as const, title: 'Build',
    body: 'We build the agents, automations and integrations your roadmap calls for. We test them on real tasks and flag exceptions for a person to review.',
    out: ['Tested workflows', 'Quality checks and review points', 'Integrations with your current stack'],
  },
  {
    n: '03', icon: 'graduation' as const, title: 'Train and run',
    body: 'We train the people who will own the system and track the value it produces against the business case. When it works, we scale it. When it does not, we cut it and say so.',
    out: ['Hands-on training for your team', 'Value tracked against the plan', 'A clear owner for every system'],
  },
];

const govcon = [
  { icon: 'search' as const, t: 'Find', b: 'Opportunities matched to your codes and set-asides.' },
  { icon: 'scale' as const, t: 'Decide', b: 'A written bid or no-bid call before anyone writes.' },
  { icon: 'send' as const, t: 'Respond', b: 'Capture and proposal support through Capture Desk.' },
  { icon: 'shield' as const, t: 'Get ready', b: 'SAM.gov, certifications and a capability statement.' },
];

const audiences = [
  {
    icon: 'flag' as const, title: 'Federal agencies and primes', href: '/federal', link: 'For federal buyers',
    body: 'An SBA-certified SDVOSB that can assess, build and train for AI work, and a teaming partner for primes that need SDVOSB participation.',
  },
  {
    icon: 'building' as const, title: 'Traditional industries', href: '/contact?topic=assessment', link: 'Talk about your operation',
    body: 'Construction, retail, hospitality and insurance teams with repetitive work such as reviewing estimates, reconciling orders or routing claims.',
  },
  {
    icon: 'target' as const, title: 'Small and veteran-owned contractors', href: '/government-contracting', link: 'See government contracting',
    body: 'Firms trying to win federal work, with software and capture support built by people who have chased those contracts themselves.',
  },
];

const platforms = [
  { name: 'Sturgeon AI', tag: 'Federal opportunity intelligence', body: 'Finds federal opportunities that fit your company and helps you decide what is worth bidding.', href: '/products/sturgeon-ai', ext: false, cta: 'Explore Sturgeon AI' },
  { name: 'GovCon Command Center', tag: 'Federal contracting education', body: 'Free training that teaches small businesses how federal buying works and how to compete for it.', href: '/products/govcon-command-center', ext: false, cta: 'Explore free training' },
  { name: 'Capture Desk', tag: 'Capture and proposal support', body: 'Hands-on help qualifying an opportunity, deciding bid or no-bid, and getting a compliant response out the door.', href: '/contact?topic=capture-desk', ext: false, cta: 'Ask about Capture Desk' },
];

const faqs: FaqItem[] = [
  { q: 'What does the free AI readiness score involve?', a: 'Eight questions, one for each dimension of our AI Maturity Model, in about three minutes. Your score and recommended priorities show on screen right away. If you want to go further, you can request a strategy session from the results page. Nothing is required to see your score.' },
  { q: 'How is that different from the full AI Maturity Assessment?', a: 'The free score is a quick read. The full assessment is a paid engagement that scores your organization across all 8 dimensions of the Trapier AI Maturity Model, maps your workflows, and ends with ranked use cases and a 90-day roadmap.' },
  { q: 'Do you only advise, or do you build?', a: 'We build. The assessment tells us what is worth building, and then our team builds and connects the systems, tests them, and trains the people who will run them.' },
  { q: 'What industries do you work with?', a: 'Federal agencies and their primes, and traditional industries such as construction, retail, hospitality and insurance. We also help small and veteran-owned businesses compete for government contracts.' },
  { q: 'How do federal agencies work with Trapier?', a: 'Trapier Management LLC is an SBA-certified Service-Disabled Veteran-Owned Small Business, CAGE 12LN8. Our SAM.gov registration is active. Our federal page lists our identifiers and includes a downloadable capability statement.' },
  { q: 'Will AI replace our people?', a: 'That is not how we design it. We target the repetitive work that eats your team’s week, and we train your people to own the systems. Every customer-facing step keeps a human check.' },
  { q: 'How do you handle our data?', a: 'We work inside the tools and permissions you approve, and we put guardrails on every agent we ship. Specific security and data-handling terms are set in each engagement agreement.' },
  { q: 'What does an engagement cost?', a: 'It depends on scope, and we quote it after the assessment so you know exactly what you are paying for and why. There is no charge for the readiness score or the first conversation.' },
];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="theme-dark relative overflow-hidden bg-surface">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2"><Icon name="shield" className="h-4 w-4 shrink-0" />Service-disabled veteran-owned</p>
            <h1 className="mt-6 text-[clamp(2.3rem,5.1vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink">
              Put AI to work.<br /><span className="text-ink-accent">Measure the return.</span>
            </h1>
            <p className="body-1 mt-7 max-w-[34rem] text-ink-secondary">
              We help businesses and federal teams automate repetitive work, train staff and track the hours saved.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <Link href={primaryCta.href} className="btn-lg btn-primary">
                {primaryCta.label}<Icon name="arrow-right" className="h-5 w-5 shrink-0" />
              </Link>
              <Link href="/government-contracting" className="inline-flex min-h-11 items-center justify-center gap-2 text-base font-semibold text-ink hover:text-ink-accent">
                Government contracting <Icon name="arrow-right" className="h-4 w-4 shrink-0 text-ink-accent" />
              </Link>
            </div>
          </div>
          <aside aria-label="Company capabilities" className="mx-auto w-full max-w-[480px] rounded-2xl border border-line bg-surface-raised p-6 sm:p-8 lg:col-span-5 lg:mx-0">
            <p className="eyebrow">Core capabilities</p>
            <h2 className="heading-4 mt-4 text-ink">Strategy. Engineering. Execution.</h2>
            <ul className="mt-6 divide-y divide-line">
              {[
                { icon: 'chart' as const, title: 'AI strategy and readiness', body: 'Identify high-value workflows and measurable priorities.', href: '/ai-maturity-model' },
                { icon: 'cpu' as const, title: 'AI systems and automation', body: 'Build, integrate, test and train your team.', href: '/contact?topic=assessment' },
                { icon: 'flag' as const, title: 'Federal contracting support', body: 'Capability, capture and proposal support.', href: '/federal' },
              ].map((capability) => (
                <li key={capability.title}>
                  <Link href={capability.href} className="group flex min-h-11 items-center gap-4 py-5 text-ink hover:text-ink-accent">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400"><Icon name={capability.icon} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold">{capability.title}</span>
                      <span className="body-4 mt-1 block font-normal text-ink-secondary">{capability.body}</span>
                    </span>
                    <Icon name="arrow-right" className="h-5 w-5 shrink-0 text-ink-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="border-t border-line">
          <div className="container-page relative flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
            <div className="body-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-secondary">
              <span className="font-semibold text-ink">SBA-certified SDVOSB</span>
              <span>CAGE <span className="font-mono text-ink">{site.cage}</span></span>
              <span>UEI <span className="font-mono text-ink">{site.uei}</span></span>
            </div>
            <Link href="/federal" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-accent hover:underline">Federal capabilities <Icon name="arrow-right" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="section scroll-mt-16 bg-surface-sunken">
        <div className="container-page">
          <div className="max-w-prose" data-reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="heading-2 mt-4 text-ink">From the first workflow to the handoff.</h2>
            <p className="body-2 mt-6 text-ink-secondary">Start with a costly, repetitive task. Agree on how to measure improvement before building anything.</p>
          </div>
          <div className="mt-16 grid items-start gap-6 lg:grid-cols-3">
            {steps.map((s) => (
              <article key={s.n} className={`flex flex-col rounded-2xl border border-line bg-surface-raised p-8`} data-reveal>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400"><Icon name={s.icon} /></span>
                  <span className="font-mono text-sm text-ink-muted">{s.n}</span>
                </div>
                <h3 className="heading-4 mt-8 text-ink">{s.title}</h3>
                <p className="body-3 mt-4 text-ink-secondary">{s.body}</p>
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

      {/* Government contracting */}
      <section id="government-contracting" className="theme-dark relative section scroll-mt-16 overflow-hidden bg-surface">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full bg-navy-400/20 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Government contracting</p>
            <h2 className="heading-2 mt-4 text-ink">Compete for government contracts with a plan.</h2>
            <p className="body-2 mt-6 text-ink-secondary">
              We help small and veteran-owned businesses find opportunities, decide which bids are worth the effort and check each response against the solicitation.
            </p>
            <Link href="/government-contracting" className="btn-lg btn-secondary mt-10">
              See government contracting
              <Icon name="arrow-right" className="h-5 w-5" />
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {govcon.map((g, i) => (
              <li key={g.t} className={`rounded-2xl border border-line bg-surface-raised p-8 ${i % 2 === 1 ? 'sm:mt-10' : ''}`} data-reveal>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950"><Icon name={g.icon} /></span>
                <h3 className="heading-4 mt-6 text-ink">{g.t}</h3>
                <p className="body-3 mt-3 text-ink-secondary">{g.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">AI readiness</p>
            <h2 className="heading-2 mt-4 text-ink">Which project deserves a pilot?</h2>
            <p className="body-2 mt-6 text-ink-secondary">A team might have clean data and the right tools, yet no process for checking an AI answer. Our eight-question assessment helps you spot those gaps before you invest.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/ai-maturity-model" className="btn-lg btn-secondary">Explore the model<Icon name="arrow-right" className="h-4 w-4" /></Link>
              <Link href="/roi-calculator" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-accent hover:underline">Estimate your ROI<Icon name="arrow-right" className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="theme-dark rounded-2xl bg-surface lg:col-span-5 lg:col-start-8" data-reveal>
            <MaturityVisual />
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="section border-t border-line">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Who we serve</p>
            <h2 className="heading-3 mt-4 text-ink">How we can help your team.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {audiences.map((a, i) => (
              <Link key={a.title} href={a.href} className={`group flex flex-col rounded-2xl border border-line bg-surface-raised p-8 transition-colors duration-300 ease-brand hover:border-line-strong hover:bg-surface-sunken ${i === 0 ? 'sm:col-span-2' : ''}`} data-reveal>
                <span className="text-icon-accent"><Icon name={a.icon} className="h-8 w-8" /></span>
                <h3 className="heading-4 mt-6 text-ink">{a.title}</h3>
                <p className="body-3 mt-4 max-w-prose text-ink-secondary">{a.body}</p>
                <span className="body-4 mt-8 inline-flex items-center gap-2 font-semibold text-ink">
                  {a.link}
                  <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-500 ease-brand group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section id="platforms" className="theme-dark section scroll-mt-16 bg-surface">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow">Platforms</p>
              <h2 className="heading-2 mt-4 text-ink">We use what we build.</h2>
            </div>
            <p className="body-2 text-ink-secondary lg:col-span-5">Whether you need help understanding a solicitation or a second set of eyes on a bid, start with the support that fits your team.</p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {platforms.map((p) => {
              const inner = (
                <>
                  <p className="caption-2 text-ink-accent">{p.tag}</p>
                  <h3 className="heading-4 mt-4 text-ink">{p.name}</h3>
                  <p className="body-3 mt-4 flex-1 text-ink-secondary">{p.body}</p>
                  <span className="body-4 mt-8 inline-flex items-center gap-2 font-semibold text-ink">
                    {p.cta}
                    <Icon name={p.ext ? 'arrow-up-right' : 'arrow-right'} className="h-4 w-4" />
                    {p.ext && <span className="sr-only">(opens in a new tab)</span>}
                  </span>
                </>
              );
              const cls = 'group flex flex-col rounded-2xl border border-line bg-surface-raised p-8 transition-colors duration-300 ease-brand hover:border-line-strong';
              return p.ext ? (
                <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={cls} data-reveal>{inner}</a>
              ) : (
                <Link key={p.name} href={p.href} className={cls} data-reveal>{inner}</Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="heading-3 mt-4 text-ink">What people ask before they start.</h2>
            <p className="body-3 mt-6 text-ink-secondary">Something else on your mind? <Link href="/contact" className="font-semibold text-ink underline decoration-gold-500 underline-offset-4">Send us a note</Link>.</p>
          </div>
          <div className="lg:col-span-8" data-reveal><Faq items={faqs} /></div>
        </div>
      </section>

      <CtaBand
        heading="Check your AI readiness."
        body="Answer eight questions to see your score and where to start."
        reversal="Free. No call required to see your score."
      />
    </main>
  );
}
