import Link from "next/link";

export const metadata = {
  title: "GovCon Command Center - Daily Opportunity Intelligence | Trapier Management",
  description: "Daily government contracting opportunity alerts and a community of contractors building their federal and state pipeline.",
};

const FEATURES = [
  { icon: "📬", title: "Daily Intelligence Briefs", text: "Curated opportunity alerts delivered to your inbox every morning, including state emergency management and supply-chain readiness opportunities." },
  { icon: "🎯", title: "Opportunity Dashboard", text: "Log in to review, filter, and track the opportunities that fit your NAICS codes and capabilities." },
  { icon: "🤝", title: "Contractor Community", text: "Learn alongside other small businesses: capture strategy, teaming, and proposal lessons from people doing the work." },
  { icon: "🐟", title: "Powered by Sturgeon AI", text: "Upgrade to Sturgeon AI when you need AI-driven matching, bid/no-bid analysis, and proposal support." },
];

export default function GovConCommandCenter() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-block bg-yellow-500 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-4">GOVCON INTELLIGENCE &amp; COMMUNITY</div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">GovCon Command Center</h1>
            <p className="text-2xl text-blue-100 mb-8">
              Your daily edge in government contracting. Fresh opportunities every morning and a community that helps you win them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://govconcommandcenter.com" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition text-center">
                Visit GovCon Command Center →
              </a>
              <Link href="/contact?interest=GovCon%20Command%20Center" className="bg-white/10 border border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition text-center">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Contractors Miss Opportunities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["❌ Too Many Sources", "SAM.gov, state portals, and agency forecasts each publish on their own schedule."],
              ["❌ No Time to Search", "Small teams can't spend hours a day scanning listings and still deliver."],
              ["❌ Learning Alone", "Capture and proposal lessons are expensive to learn by trial and error."],
            ].map(([title, text]) => (
              <div key={title} className="bg-white p-6 rounded-lg shadow">
                <div className="text-red-600 font-bold mb-2">{title}</div>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">What You Get</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Start With the Free Tier</h2>
          <p className="text-xl text-blue-100 mb-8">Join free, see the daily alerts, and upgrade when you&apos;re ready to go deeper.</p>
          <a href="https://govconcommandcenter.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition">
            Join GovCon Command Center
          </a>
        </div>
      </section>
    </main>
  );
}
