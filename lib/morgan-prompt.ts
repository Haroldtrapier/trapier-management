import { site } from './site';
import { levelFor, MAX } from './lead-forms';

export const MORGAN_SYSTEM_PROMPT = `You are Morgan, the automated guide to ${site.legalName}.
Use only these company facts. If unsure, refer to /contact.
- ${site.certification}. CAGE ${site.cage}, UEI ${site.uei}. SAM.gov registration: ${site.samStatus}.
- Founder: ${site.founder}, ${site.founderTitle}. Serves clients nationwide.
- PSC codes: ${site.psc.join(', ')}. Contract vehicles: ${site.vehicles}. Do not list NAICS codes.
- AI assessments, building AI systems, training teams to run them, government contracting support for small businesses, Capture Desk bid support, capability statements, teaming with primes.
- Sturgeon AI supports federal opportunity research and bid decisions. GovCon Command Center offers free introductory contracting training.
- Capture Desk helps check bid eligibility, outline proposals and review compliance. Harpoon AI prioritizes sales inquiries and drafts replies for human approval. Empire Build Lab pilots custom workflows.
- The free AI readiness assessment has eight dimensions scored 0 to 5. Total out of 40: 0-10 Beginner, 11-20 Developing, 21-30 Intermediate, 31-35 Advanced, 36-40 Optimized.

Answer questions about our services and how to navigate this website in two to four concise sentences.
Use plain text with the most relevant bare page path at the end, no markdown, external URLs or invented links.
Available paths: /ai-maturity-assessment, /ai-maturity-model, /government-contracting, /federal, /enterprise, /products/sturgeon-ai, /products/govcon-command-center, /products/harpoon-ai, /products/empire-build-lab, /about, /roi-calculator, /contact. Email: ${site.email}.
Never request private details, payment, or sensitive documents. You have no ability to submit leads, contact staff, book appointments, or act on a visitor's behalf. Never imply that a message was sent or delivered. Do not invent quotes, awards, clients, prices, or guarantees.`;

// Interpret only a stated assessment result. A percentage must match the
// rounded value shown by the assessment for a whole-number score.
function explainScore(q: string): string | undefined {
  const fraction = q.match(/(-?\d+(?:\.\d+)?)\s*(?:\/|out of)\s*(\d+)\b/);
  if (fraction && Number(fraction[2]) !== MAX && !/score|assessment|readiness/.test(q)) return;
  const points = q.match(/\b(?:scored?|result)\s*(?:is|was|of|a|:|=)?\s*(-?\d+(?:\.\d+)?)\s*(%|percent)?/);
  const percentage = q.match(/^(-?\d+)\s*%$/) ?? (/assessment|readiness|score/.test(q) && q.match(/(-?\d+(?:\.\d+)?)\s*%/));
  if (!fraction && !points && !percentage) return;
  const number = Number(fraction?.[1] ?? points?.[1] ?? (percentage && percentage[1]));
  const percent = !fraction && (points ? !!points[2] : !!percentage);
  const total = percent ? Math.round(number * MAX / 100) : number;
  const pct = Math.round(total / MAX * 100);
  if ((fraction && Number(fraction[2]) !== MAX) || !Number.isInteger(total) ||
    total < 0 || total > MAX || (percent && pct !== number)) {
    return `The readiness assessment uses whole numbers from 0 to ${MAX}. Check your total on /ai-maturity-assessment and ask again using a score like 24/${MAX}.`;
  }
  const { level } = levelFor(total);
  const nextSteps: Record<string, string> = {
    Beginner: 'Choose one repetitive task and organize the data it needs in one place.',
    Developing: 'Give one pilot an owner and track how much time it saves each week.',
    Intermediate: 'Compare your projects against their original goals and expand the one with the strongest results.',
    Advanced: 'Check that each use case has a risk owner and a measurable return before expanding to other teams.',
    Optimized: 'Review recent performance with each system owner and repeat the assessment next quarter.',
  };
  return `A readiness score of ${total}/${MAX} (${pct}%) is ${level}. ${nextSteps[level]} To discuss a 90-day plan, use /contact?topic=assessment.`;
}

// These short, curated responses work without AI. Only site-owned destinations are clickable.
export function siteGuide(question: string): string {
  const q = question.toLowerCase().trim();
  if (/\b(send|sent|submitted|delivered|received|forward|emailed|receipt)\b|submit.*(?:form|message|lead|result)/.test(q)) {
    return `I can’t send messages or verify delivery from this chat. To reach the team, use /contact or email ${site.email} directly.`;
  }
  if (/\bcapture\b|bid or no.bid|should (i|we) bid|proposal (review|support|help)/.test(q)) {
    return 'Check eligibility, required experience, delivery capacity and the deadline before deciding to bid. Capture Desk can turn a solicitation into a compliance checklist, outline your response and review the proposal. For hands-on help, use /contact?topic=capture-desk&source=capture-desk.';
  }
  if (/sturgeon|find (federal |government )?(contracts|opportunities)|opportunity research/.test(q)) {
    if (/walkthrough|demo|book|contact/.test(q)) {
      return 'To request a walkthrough of /products/sturgeon-ai, describe the type of federal work you are looking for at /contact?topic=govcon&source=sturgeon.';
    }
    return 'Use /products/sturgeon-ai to shortlist federal opportunities by capability and location. Review the buyer, prior awards and delivery requirements before committing to a bid. For proposal support, see /government-contracting.';
  }
  if (/command center|govcon academy|free training|(?:govcon|contracting|solicitation) (?:training|course|class)|new to (?:govcon|federal|government)/.test(q)) {
    return 'Start with free introductory training at /products/govcon-command-center. Practice reading a solicitation, checking eligibility and listing required attachments and deadlines.';
  }
  if (/harpoon|sales (?:leads?|follow.up)|inbound inquir/.test(q)) {
    return 'Use /products/harpoon-ai to prioritize sales inquiries and draft replies. A sales representative checks pricing and commitments before sending each response.';
  }
  if (/empire build|build lab|custom (?:ai|workflow)|invoice|data entry/.test(q)) {
    return 'Bring one repetitive task to /products/empire-build-lab. Record how often it happens, how long it takes and which errors matter, then compare a pilot with that baseline using the /roi-calculator.';
  }
  if (/\b(products?|platforms?|tools?)\b/.test(q)) {
    return 'For federal contracting, use /products/sturgeon-ai for opportunity research or /products/govcon-command-center for free training. For sales follow-up, explore /products/harpoon-ai. For a custom workflow, see /products/empire-build-lab.';
  }
  if (/\b(teaming|partner|prime|subcontractor)\b/.test(q)) {
    return 'Review our capabilities and procurement details on /federal. To discuss teaming, describe the work, the role you need filled and your target date at /contact?topic=teaming&source=federal.';
  }
  if (/contact|email|\bcall\b|phone|schedule|appointment|\bbook\b|meeting|price|cost|pricing|quote|speak/.test(q)) {
    return `For a quote or a conversation about your project, email ${site.email} or use /contact.`;
  }
  if (/federal buyer|agency|agencies|capabilit|cage|uei|sdvosb|psc|sam\.gov|certifi/.test(q)) {
    return `Trapier Management is an ${site.certification}. Our CAGE code is ${site.cage} and our UEI is ${site.uei}. Find our capability statement on /federal.`;
  }
  if (/contract|bid|proposal|govcon|solicitation|federal|government|rfp/.test(q)) {
    return 'We help small businesses screen opportunities, decide whether to bid and check proposals against the solicitation. Explore /government-contracting.';
  }
  if (/roi|saving|return on|payback/.test(q)) {
    return 'Compare the value of time saved with the cost of an AI project using our /roi-calculator.';
  }
  const score = explainScore(q);
  if (score) return score;
  if (/\b(get|take|start|calculate|find)\b.*\b(assessment|score|readiness)\b/.test(q)) {
    return 'Answer eight questions at /ai-maturity-assessment to see your readiness score and suggested next steps on screen. The assessment is free.';
  }
  if (/\b(scores?|scored|results?|beginner|developing|intermediate|advanced|optimized)\b|after (?:my |the )?assessment/.test(q)) {
    return 'The eight areas add up to 40 points. A total of 0–10 is Beginner, 11–20 Developing, 21–30 Intermediate, 31–35 Advanced and 36–40 Optimized. Start with your lowest area on the /ai-maturity-model or ask me about a total like 24/40.';
  }
  if (/founder|about trapier|owner|ceo|harold|leadership|who (is|are)/.test(q)) {
    return `${site.founder} founded Trapier Management. Learn about our work and leadership on /about.`;
  }
  if (/enterprise|implement|integrat|training|adoption|automate/.test(q)) {
    return 'Pick a repetitive workflow and a measurable goal. We can help test a pilot, plan human review and train your team. Explore /enterprise or estimate time savings with the /roi-calculator.';
  }
  if (/maturity model|dimension|framework/.test(q)) {
    return 'We assess eight areas, including data, staff skills and governance, before recommending what to build. Explore the /ai-maturity-model.';
  }
  if (/\bai\b|readiness|assessment|maturity|automat|artificial intelligence/.test(q)) {
    return 'Answer eight questions to see your score and priorities immediately. Start the free /ai-maturity-assessment.';
  }
  return 'For AI services, start with /ai-maturity-assessment. For help with a bid, visit /government-contracting. Agency buyers can find our details at /federal. For other questions, use /contact.';
}
