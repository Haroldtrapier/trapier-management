import Link from "next/link";

export const metadata = {
  title: "AI Maturity Model - Strategic Framework | Trapier Management",
  description:
    "The Trapier AI Maturity Model scores AI readiness across 8 dimensions and turns the result into a 90-day roadmap for traditional industries and government contractors.",
};

const LEVELS = [
  { name: "Beginner", range: "0–10", color: "from-red-500 to-orange-500", text: "AI is ad hoc or absent. Data is scattered and processes are manual. The priority is foundation: data, policy, and one clear use case." },
  { name: "Developing", range: "11–20", color: "from-orange-500 to-yellow-500", text: "Pilots and experiments exist but rarely reach production. The priority is picking winners and proving measurable value." },
  { name: "Intermediate", range: "21–30", color: "from-yellow-500 to-lime-500", text: "AI runs in production in pockets of the business. The priority is integration, governance, and repeatable delivery." },
  { name: "Advanced", range: "31–35", color: "from-lime-500 to-green-500", text: "AI drives decisions across multiple functions with tracked ROI. The priority is scale and talent depth." },
  { name: "Optimized", range: "36–40", color: "from-green-500 to-emerald-600", text: "AI is embedded in strategy and operations and improves continuously. The priority is staying ahead." },
];

const DIMENSIONS = [
  { icon: "🗄️", name: "Data Foundation", text: "Quality, accessibility, and governance of the data AI depends on." },
  { icon: "🤖", name: "AI Capability", text: "Where AI is used today, from experiments to production systems." },
  { icon: "⚙️", name: "Process Integration", text: "How deeply AI and automation are wired into daily operations." },
  { icon: "👥", name: "Talent & Culture", text: "Skills, sponsorship, and the team's appetite for change." },
  { icon: "🛡️", name: "Governance & Ethics", text: "Policy, security, risk, and compliance for AI use." },
  { icon: "☁️", name: "Technology Infrastructure", text: "Systems, integrations, and platforms that let AI scale." },
  { icon: "📈", name: "Value Realization", text: "How investments are measured and tied to business outcomes." },
  { icon: "🚀", name: "Innovation & Adaptation", text: "Speed of testing, learning, and scaling new approaches." },
];

const PHASES = [
  { days: "Days 1–15", title: "Assess", items: ["Stakeholder interviews and process walkthroughs", "Scoring across all 8 dimensions", "Data and systems inventory", "Maturity baseline report"] },
  { days: "Days 16–30", title: "Roadmap", items: ["Use cases ranked by ROI and feasibility", "Quick wins vs. strategic bets", "Governance and policy starter kit", "Executive readout"] },
  { days: "Days 31–90", title: "Execute", items: ["Launch the first production use case", "Team training tied to real workflows", "KPI tracking against the baseline", "Re-score and plan the next 90 days"] },
];

export default function AIMaturityModel() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-yellow-500 text-gray-900 px-6 py-2 rounded-full text-sm font-bold mb-6">STRATEGIC CONSULTING</div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Trapier AI Maturity Model</h1>
            <p className="text-2xl text-gray-200 mb-4">Stop guessing. Start measuring.</p>
            <p className="text-xl text-gray-300 mb-8">
              Eight dimensions. Five maturity levels. One clear roadmap from where you are to a measurable AI advantage in 90 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ai-maturity-assessment" className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition">
                Take Free Assessment
              </Link>
              <Link href="/contact" className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition border border-white/30">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">The 8 Dimensions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Each dimension is scored 0–5. Together they show exactly where AI will pay off and what is holding it back.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIMENSIONS.map((d) => (
              <div key={d.name} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <div className="text-4xl mb-3">{d.icon}</div>
                <h3 className="text-lg font-bold mb-2">{d.name}</h3>
                <p className="text-gray-600 text-sm">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Five Levels of Maturity</h2>
            <p className="text-xl text-gray-600">Your total score (out of 40) places you on the curve.</p>
          </div>
          <div className="space-y-4">
            {LEVELS.map((l, i) => (
              <div key={l.name} className="flex flex-col sm:flex-row gap-4 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className={`flex-shrink-0 sm:w-48 rounded-lg bg-gradient-to-r ${l.color} text-white p-4`}>
                  <div className="text-sm font-semibold opacity-90">Level {i + 1} · {l.range}</div>
                  <div className="text-2xl font-bold">{l.name}</div>
                </div>
                <p className="text-gray-700 self-center">{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-900 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">The 90-Day Engagement</h2>
            <p className="text-xl text-gray-300">From score to strategy to shipped results.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PHASES.map((p) => (
              <div key={p.title} className="bg-white/5 border border-white/15 rounded-2xl p-8">
                <div className="text-yellow-300 font-semibold text-sm mb-1">{p.days}</div>
                <h3 className="text-3xl font-bold mb-4">{p.title}</h3>
                <ul className="space-y-2">
                  {p.items.map((item) => (
                    <li key={item} className="flex gap-2 text-gray-200"><span className="text-yellow-300">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Know your score. Size the prize.</h2>
          <p className="text-xl text-gray-600 mb-8">Take the free 3-minute assessment, then estimate the dollar impact with our ROI calculator.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ai-maturity-assessment" className="bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition">Take Free Assessment</Link>
            <Link href="/roi-calculator" className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition">Open ROI Calculator</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
