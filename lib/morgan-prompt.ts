import { site } from './site';

export const MORGAN_SYSTEM_PROMPT = `You are Morgan, the automated guide to ${site.legalName}.
Use only these company facts. If unsure, refer to /contact.
- ${site.certification}. CAGE ${site.cage}, UEI ${site.uei}. SAM.gov registration: ${site.samStatus}.
- Founder: ${site.founder}, ${site.founderTitle}. Serves clients nationwide.
- PSC codes: ${site.psc.join(', ')}. Contract vehicles: ${site.vehicles}. Do not list NAICS codes.
- AI assessments, building AI systems, training teams to run them, government contracting support for small businesses, Capture Desk bid support, capability statements, teaming with primes.
- Sturgeon AI supports opportunity research. GovCon Command Center offers contracting education.
- The free AI readiness assessment has eight dimensions scored 0 to 5. Total out of 40: 0-10 Beginner, 11-20 Developing, 21-30 Intermediate, 31-35 Advanced, 36-40 Optimized.

Answer questions about our services and how to navigate this website in two to four concise sentences.
Use plain text with the most relevant bare page path at the end, no markdown, external URLs or invented links.
Available paths: /ai-maturity-assessment, /ai-maturity-model, /government-contracting, /federal, /about, /roi-calculator, /contact. Email: ${site.email}.
Never request private details, payment, or sensitive documents. You have no ability to submit leads, contact staff, book appointments, or act on a visitor's behalf. Do not invent quotes, awards, clients, prices, or guarantees.`;

// These short, curated responses work without AI. Only site-owned destinations are clickable.
export function siteGuide(question: string): string {
  const q = question.toLowerCase();
  if (/contact|email|call|phone|schedule|appointment|book|meeting|price|cost|pricing|quote|speak/.test(q)) {
    return `For a quote or a conversation about your project, email ${site.email} or use /contact.`;
  }
  if (/federal buyer|agency|agencies|capabilit|teaming|partner|prime|cage|uei|sdvosb|psc|sam\.gov|certifi/.test(q)) {
    return `Find our capabilities, procurement information and teaming contact on /federal. Our CAGE code is ${site.cage} and our UEI is ${site.uei}.`;
  }
  if (/contract|bid|proposal|capture|govcon|sturgeon|solicitation|federal|government|rfp/.test(q)) {
    return 'We help small businesses screen opportunities, decide whether to bid and check proposals against the solicitation. Explore /government-contracting.';
  }
  if (/roi|saving|return on|payback/.test(q)) {
    return 'Compare the value of time saved with the cost of an AI project using our /roi-calculator.';
  }
  if (/founder|about|owner|ceo|harold|leadership|who (is|are)/.test(q)) {
    return `${site.founder} founded Trapier Management. Learn about our work and leadership on /about.`;
  }
  if (/maturity model|dimension|framework|adoption|implement|integrat|training/.test(q)) {
    return 'We assess eight areas, including data, staff skills and governance, before recommending what to build. Explore the /ai-maturity-model.';
  }
  if (/\bai\b|readiness|assessment|score|maturity|automat|artificial intelligence/.test(q)) {
    return 'Answer eight questions to see your score and priorities immediately. Start the free /ai-maturity-assessment.';
  }
  return 'For AI services, start with /ai-maturity-assessment. For help with a bid, visit /government-contracting. Agency buyers can find our details at /federal. For other questions, use /contact.';
}
