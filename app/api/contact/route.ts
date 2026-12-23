import { contactInfo, deliver, invalid, line, readLead } from '@/lib/mail';
import { topics, leadSourceLabel } from '@/lib/lead-forms';

export async function POST(request: Request) {
  const data = await readLead(request);
  if (!data) return invalid();
  const contact = contactInfo(data);
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const score = data.score == null ? '' : line(data.score, 3);
  const topic = topics.find(t => t.value === data.topic || t.label === data.topic);
  if (!contact || !message || message.length > 4000 || message.includes('\0')) return invalid();
  if (data.score != null && !/^(?:100|[1-9]?\d)$/.test(score)) return invalid();
  if (data.topic && !topic) return invalid();

  return deliver('contact', 'Website inquiry - ' + (topic?.label || 'General'), {
    ...contact,
    'Inquiry source': leadSourceLabel(data.source),
    Topic: topic?.label || 'General',
    'Readiness score': score ? score + '%' : 'Not provided',
    Message: message,
  });
}
