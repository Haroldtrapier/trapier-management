// Hero visual for government contracting: one opportunity moving through a bid decision.
// Illustrative example only, labeled as such. Not client data.
const stages = [
  { t: 'Find', b: 'Opportunity matched to your NAICS codes', w: 'w-full' },
  { t: 'Qualify', b: 'Requirements, incumbent and recompete timing', w: 'w-[85%]' },
  { t: 'Decide', b: 'Bid or no-bid, with the reasons written down', w: 'w-[65%]' },
  { t: 'Respond', b: 'Compliant response, checked against the solicitation', w: 'w-[40%]' },
];

export default function PipelineVisual() {
  return (
    <figure className="relative rounded-2xl border border-line bg-surface-raised/80 p-6 shadow-2xl shadow-black/40 backdrop-blur sm:p-8" data-reveal>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="caption-2 text-ink-accent">One bid, start to finish</p>
          <p className="title-2 mt-2 text-ink">Find. Qualify. Decide. Respond.</p>
        </div>
        <span className="caption-3 shrink-0 rounded-full border border-line-strong px-3 py-1 text-ink-muted">Illustrative example</span>
      </div>
      <ol className="mt-8 space-y-6">
        {stages.map((s, i) => (
          <li key={s.t}>
            <div className="flex items-center justify-between gap-4">
              <span className="title-3 flex items-center gap-3 text-ink">
                <span className="font-mono text-xs text-ink-muted">0{i + 1}</span>
                {s.t}
              </span>
              {i === 3 && (
                <span className="caption-3 flex items-center gap-2 text-ink-accent">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
                  In progress
                </span>
              )}
            </div>
            <p className="body-4 mt-1 text-ink-secondary">{s.b}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy-800">
              <div className={`fill-bar h-full rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-200 ${s.w}`} style={{ transitionDelay: `${150 + i * 150}ms` }} />
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="caption-3 mt-8 border-t border-line pt-4 text-ink-muted">
        Most bids are lost before the writing starts. We spend the time on the first three steps.
      </figcaption>
    </figure>
  );
}
