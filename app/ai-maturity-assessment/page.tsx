"use client";

import Link from "next/link";
import { useState } from "react";

type Dimension = {
  key: string;
  name: string;
  question: string;
  options: string[]; // index = score (0-5)
  recommendation: string;
};

const DIMENSIONS: Dimension[] = [
  {
    key: "data",
    name: "Data Foundation",
    question: "How would you describe your organization's data foundation?",
    options: [
      "Data lives in spreadsheets, paper, and people's heads",
      "Some systems capture data, but it's siloed and inconsistent",
      "Key data is digitized; a few teams can report on it",
      "Centralized data with defined owners and quality standards",
      "Trusted, governed data available across the business",
      "Real-time, well-governed data powering decisions everywhere",
    ],
    recommendation: "Consolidate your highest-value operational data (jobs, orders, claims, bids) into one governed source before buying AI tools.",
  },
  {
    key: "capability",
    name: "AI Capability",
    question: "What's your current level of AI/ML use?",
    options: [
      "No AI in use",
      "Individuals experiment with ChatGPT-style tools",
      "One or two pilots or proofs of concept",
      "At least one AI use case running in production",
      "Multiple production AI systems with measured results",
      "AI is embedded across core workflows and products",
    ],
    recommendation: "Pick one high-frequency, high-cost workflow and take a single AI use case from pilot to production with a measurable KPI.",
  },
  {
    key: "process",
    name: "Process Integration",
    question: "How well is AI (or automation) integrated into daily operations?",
    options: [
      "Processes are manual and undocumented",
      "Processes are documented but rarely automated",
      "Some tasks automated with basic tools",
      "Automation connects several systems end-to-end",
      "AI outputs feed directly into operational decisions",
      "Processes continuously re-optimize using AI feedback",
    ],
    recommendation: "Map your top three workflows end-to-end and identify the hand-offs where AI or automation removes the most delay.",
  },
  {
    key: "talent",
    name: "Talent & Culture",
    question: "How ready is your team for AI-driven change?",
    options: [
      "Little awareness, some resistance",
      "Interest exists but no training",
      "Some staff trained; informal champions",
      "Dedicated AI/data roles and a training program",
      "Leaders sponsor AI; teams propose use cases",
      "AI-first culture with continuous upskilling",
    ],
    recommendation: "Name an executive sponsor and a frontline champion per department, and run hands-on AI training tied to real tasks.",
  },
  {
    key: "governance",
    name: "Governance & Ethics",
    question: "How do you manage AI risk, security, and policy?",
    options: [
      "No policies on AI use",
      "Informal guidance only",
      "Written acceptable-use policy",
      "Review process for new AI tools and data access",
      "Formal AI governance with risk and compliance oversight",
      "Governance is automated, audited, and continuously improved",
    ],
    recommendation: "Publish an AI acceptable-use policy and a lightweight review checklist for any tool that touches customer or financial data.",
  },
  {
    key: "infrastructure",
    name: "Technology Infrastructure",
    question: "How capable is your technology stack for AI?",
    options: [
      "Legacy or on-prem systems with no integrations",
      "Mix of disconnected SaaS tools",
      "Core systems in the cloud, limited APIs",
      "Integrated cloud stack with APIs between key systems",
      "Scalable data/AI platform in place",
      "Modern, automated platform built for rapid AI deployment",
    ],
    recommendation: "Prioritize API access to your core systems (ERP, CRM, field/claims tools) so AI can read and write where work actually happens.",
  },
  {
    key: "value",
    name: "Value Realization",
    question: "How do you measure the business value of technology investments?",
    options: [
      "We don't measure it",
      "Anecdotal or gut-feel results",
      "Some before/after metrics on select projects",
      "Defined KPIs and ROI targets per initiative",
      "Portfolio-level ROI tracking reviewed by leadership",
      "Value tracking drives continuous investment decisions",
    ],
    recommendation: "Set a baseline and a dollar-denominated KPI for every AI initiative before it starts. Use our ROI calculator to size the opportunity.",
  },
  {
    key: "innovation",
    name: "Innovation & Adaptation",
    question: "How quickly does your organization adopt new approaches?",
    options: [
      "Change is rare and slow",
      "We react when competitors force it",
      "Occasional innovation projects",
      "Structured process for testing new ideas",
      "Regular experimentation with fast scale-up of winners",
      "Innovation is continuous and built into strategy",
    ],
    recommendation: "Create a 90-day experiment cadence: test, measure, and either scale or kill each AI idea quickly.",
  },
];

const MAX_SCORE = DIMENSIONS.length * 5;

function maturityLevel(score: number) {
  if (score <= 10) return { level: "Beginner", color: "text-red-600", message: "You're early in the journey. The biggest gains come from building the right foundation." };
  if (score <= 20) return { level: "Developing", color: "text-orange-600", message: "You've started. Focus now turns to moving pilots into production with measurable results." };
  if (score <= 30) return { level: "Intermediate", color: "text-yellow-600", message: "You have real capability. The opportunity is scaling it across the business." };
  if (score <= 35) return { level: "Advanced", color: "text-green-600", message: "You're ahead of most of your industry. Now it's about compounding the advantage." };
  return { level: "Optimized", color: "text-emerald-600", message: "You're operating at the frontier. Let's find the next edge." };
}

export default function AIMaturityAssessment() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", industry: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const finished = answers.length === DIMENSIONS.length;
  const totalScore = answers.reduce((a, b) => a + b, 0);
  const percentage = Math.round((totalScore / MAX_SCORE) * 100);

  const handleAnswer = (score: number) => {
    setAnswers([...answers.slice(0, current), score]);
    setCurrent(Math.min(current + 1, DIMENSIONS.length - 1));
  };

  const goBack = () => {
    if (current === 0) return;
    setAnswers(answers.slice(0, current - 1));
    setCurrent(current - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          score: totalScore,
          maxScore: MAX_SCORE,
          level: maturityLevel(totalScore).level,
          breakdown: DIMENSIONS.map((d, i) => ({ dimension: d.name, score: answers[i] })),
        }),
      });
      if (!res.ok) throw new Error("Submit failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (finished) {
    const maturity = maturityLevel(totalScore);
    const weakest = DIMENSIONS.map((d, i) => ({ ...d, score: answers[i] }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 3);

    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900 py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Your AI Maturity Score</div>
              <div className="text-6xl font-bold text-blue-900 mb-1">{totalScore}<span className="text-3xl text-gray-400">/{MAX_SCORE}</span></div>
              <div className={`text-2xl font-bold mb-3 ${maturity.color}`}>{maturity.level}</div>
              <p className="text-lg text-gray-700">{maturity.message}</p>
            </div>

            <h3 className="font-bold text-lg mb-4">Score by dimension</h3>
            <div className="space-y-3 mb-8">
              {DIMENSIONS.map((d, i) => (
                <div key={d.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-800">{d.name}</span>
                    <span className="text-gray-600">{answers[i]}/5</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" style={{ width: `${(answers[i] / 5) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-bold text-lg mb-4">Your top 3 priorities</h3>
            <ol className="space-y-3 mb-2">
              {weakest.map((d, i) => (
                <li key={d.key} className="flex gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-900 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <div>
                    <div className="font-semibold text-gray-900">{d.name}</div>
                    <p className="text-sm text-gray-600">{d.recommendation}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            {status === "done" ? (
              <div className="text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-2">You&apos;re on the list</h3>
                <p className="text-gray-700 mb-6">
                  We&apos;ve received your results and will reach out within one business day to schedule your strategy session.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/roi-calculator" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition">Estimate Your AI ROI →</Link>
                  <Link href="/" className="border border-gray-300 px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition">Back to Home</Link>
                </div>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-xl mb-2">📅 Get your personalized AI roadmap</h3>
                <p className="text-sm text-gray-700 mb-6">
                  Send us your results and we&apos;ll schedule a 30-minute strategy session to turn these scores into a 90-day plan.
                </p>
                {status === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                    Something went wrong. Please try again or email info@trapiermanagement.com.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name *" value={formData.name} onChange={(v) => setFormData({ ...formData, name: v })} required placeholder="John Smith" />
                  <Field label="Email *" type="email" value={formData.email} onChange={(v) => setFormData({ ...formData, email: v })} required placeholder="john@company.com" />
                  <Field label="Company *" value={formData.company} onChange={(v) => setFormData({ ...formData, company: v })} required placeholder="ABC Construction" />
                  <div>
                    <label className="block text-sm font-semibold mb-2">Industry *</label>
                    <select
                      required
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Industry</option>
                      <option value="construction">Construction</option>
                      <option value="retail">Retail</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="insurance">Insurance</option>
                      <option value="government-contracting">Government Contracting</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Phone" type="tel" value={formData.phone} onChange={(v) => setFormData({ ...formData, phone: v })} placeholder="(555) 123-4567" />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="sm:col-span-2 w-full bg-blue-900 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition disabled:bg-gray-400"
                  >
                    {status === "submitting" ? "Sending..." : "Book My Strategy Session →"}
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="text-center">
            <button onClick={() => { setAnswers([]); setCurrent(0); setStatus("idle"); }} className="text-blue-200 hover:text-white underline">
              Retake assessment
            </button>
          </div>
        </div>
      </main>
    );
  }

  const q = DIMENSIONS[current];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900 py-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center text-white mb-8">
          <h1 className="text-4xl font-bold mb-2">Free AI Maturity Assessment</h1>
          <p className="text-blue-200">8 questions · about 3 minutes · instant results</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {current + 1} of {DIMENSIONS.length} · <span className="font-semibold text-blue-900">{q.name}</span></span>
              <span>{Math.round((current / DIMENSIONS.length) * 100)}% complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-900 h-2 rounded-full transition-all duration-300" style={{ width: `${(current / DIMENSIONS.length) * 100}%` }} />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 text-gray-900">{q.question}</h2>

          <div className="space-y-3">
            {q.options.map((label, score) => (
              <button
                key={score}
                onClick={() => handleAnswer(score)}
                className="w-full text-left px-6 py-4 border-2 border-gray-200 rounded-lg hover:border-blue-900 hover:bg-blue-50 transition flex items-center gap-4"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-700 font-bold text-sm flex items-center justify-center">{score}</span>
                <span className="font-medium text-gray-800">{label}</span>
              </button>
            ))}
          </div>

          {current > 0 && (
            <button onClick={goBack} className="mt-6 text-sm text-gray-600 hover:text-blue-900">← Previous question</button>
          )}
        </div>
      </div>
    </main>
  );
}

function Field({
  label, value, onChange, type = "text", required, placeholder,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}
