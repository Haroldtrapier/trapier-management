"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const EMPTY = { name: "", email: "", company: "", phone: "", message: "" };

export default function ContactPage() {
  const [formData, setFormData] = useState(EMPTY);
  const [source, setSource] = useState("Contact form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  // Prefill from links such as /contact?interest=Sturgeon%20AI%20demo
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("interest");
    if (interest) {
      setSource(`Contact form (${interest})`);
      setFormData((f) => ({ ...f, message: f.message || `I'm interested in: ${interest}\n\n` }));
    }
  }, []);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      setSubmitStatus("success");
      setFormData(EMPTY);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500";

  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s Talk AI Transformation</h1>
          <p className="text-xl text-blue-100">Ready to start leading with AI? Send us a message and we&apos;ll respond within one business day.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>

            {submitStatus === "success" && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6" role="status">
                <p className="font-semibold">Message sent. We&apos;ll be in touch within one business day.</p>
              </div>
            )}
            {submitStatus === "error" && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6" role="alert">
                <p className="font-semibold">Failed to send. Please email {SITE.email}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input id="name" type="text" value={formData.name} onChange={set("name")} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input id="email" type="email" value={formData.email} onChange={set("email")} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                <input id="company" type="text" value={formData.company} onChange={set("company")} className={inputClass} />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input id="phone" type="tel" value={formData.phone} onChange={set("phone")} className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <textarea id="message" value={formData.message} onChange={set("message")} required rows={6} className={`${inputClass} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="sm:col-span-2 w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition disabled:bg-gray-400"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Contact Information</h3>
              <dl className="space-y-3 text-gray-700">
                <div>
                  <dt className="text-sm text-gray-500">Email</dt>
                  <dd><a href={`mailto:${SITE.email}`} className="text-blue-700 hover:underline">{SITE.email}</a></dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Headquarters</dt>
                  <dd>{SITE.location} · serving clients nationwide</dd>
                </div>
              </dl>
            </div>
            <div className="bg-blue-900 text-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">For Government Buyers</h3>
              <dl className="space-y-2 text-blue-100">
                <div className="flex justify-between"><dt>Business Type</dt><dd className="font-semibold text-white">SDVOSB</dd></div>
                <div className="flex justify-between"><dt>CAGE Code</dt><dd className="font-semibold text-white">{SITE.cage}</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
