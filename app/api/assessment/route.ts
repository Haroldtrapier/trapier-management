import { contactInfo, deliver, invalid, line, readLead } from '@/lib/mail';
import { dimensions, industries, levelFor, MAX, leadSourceLabel } from '@/lib/lead-forms';

export async function POST(request: Request) {
  const data = await readLead(request);
  if (!data) return invalid();
  const contact = contactInfo(data);
  const industry = line(data.industry, 80);
  if (!contact?.Company || !industries.includes(industry)) return invalid();

  // Recompute the score and level from the eight validated answers.
  const answers = data.breakdown;
  if (!Array.isArray(answers) || answers.length !== dimensions.length) return invalid();
  const breakdown: { dimension: string; score: number }[] = [];
  for (const [index, { name, options }] of dimensions.entries()) {
    const answer = answers[index];
    if (answer?.dimension !== name || !Number.isInteger(answer.score) || answer.score < 0 || answer.score >= options.length) return invalid();
    breakdown.push({ dimension: name, score: answer.score });
  }
  const total = breakdown.reduce((sum, answer) => sum + answer.score, 0);
  const { level } = levelFor(total);
  return deliver('assessment', 'AI readiness - strategy session request', {
    ...contact,
    'Inquiry source': leadSourceLabel(data.source),
    Industry: industry,
    Score: total + '/' + MAX,
    Level: level,
    Breakdown: breakdown.map(b => b.dimension + ': ' + b.score + '/5').join('\n'),
  }, breakdown);
}
