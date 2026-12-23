export const topics = [
  { value: 'assessment', label: 'AI assessment or build' },
  { value: 'govcon', label: 'Government contracting help' },
  { value: 'federal', label: 'Federal: request capability statement' },
  { value: 'teaming', label: 'Teaming with a prime' },
  { value: 'capture-desk', label: 'Capture Desk' },
  { value: 'training', label: 'AI training for my team' },
  { value: 'other', label: 'Something else' },
];

type Dimension = { name: string; question: string; options: string[]; recommendation: string };

// Option index = score (0-5). Matches the 8 dimensions on /ai-maturity-model.
export const dimensions: Dimension[] = [
  {
    name: 'Data foundation',
    question: 'How would you describe your organization’s data foundation?',
    options: [
      'Data lives in spreadsheets, paper and people’s heads',
      'Some systems capture data, but it is siloed and inconsistent',
      'Key data is digitized and a few teams can report on it',
      'Centralized data with defined owners and quality standards',
      'Trusted, governed data available across the business',
      'Real-time, well-governed data powering decisions everywhere',
    ],
    recommendation: 'Bring your highest-value operational data (jobs, orders, claims, bids) into one governed source before buying AI tools.',
  },
  {
    name: 'AI capability',
    question: 'What is your current level of AI use?',
    options: [
      'No AI in use',
      'Individuals experiment with chat tools',
      'One or two pilots or proofs of concept',
      'At least one AI use case running in production',
      'Several production AI systems with measured results',
      'AI is built into core workflows and products',
    ],
    recommendation: 'Pick one high-frequency, high-cost workflow and take a single AI use case from pilot to production with a number attached.',
  },
  {
    name: 'Process integration',
    question: 'How well is AI or automation built into daily operations?',
    options: [
      'Processes are manual and undocumented',
      'Processes are documented but rarely automated',
      'Some tasks are automated with basic tools',
      'Automation connects several systems end to end',
      'AI output feeds directly into operational decisions',
      'Processes keep improving from AI feedback',
    ],
    recommendation: 'Map your top three workflows end to end and find the hand-offs where AI or automation removes the most delay.',
  },
  {
    name: 'Talent and culture',
    question: 'How ready is your team for AI-driven change?',
    options: [
      'Little awareness and some resistance',
      'Interest, but no training',
      'Some staff trained, with informal champions',
      'Dedicated AI or data roles and a training program',
      'Leaders sponsor AI and teams propose use cases',
      'AI-first culture with continuous upskilling',
    ],
    recommendation: 'Name an executive sponsor and a frontline champion in each department, and train people on their real tasks.',
  },
  {
    name: 'Governance and ethics',
    question: 'How do you manage AI risk, security and policy?',
    options: [
      'No policy on AI use',
      'Informal guidance only',
      'A written acceptable-use policy',
      'A review step for new AI tools and data access',
      'Formal AI governance with risk and compliance oversight',
      'Governance is automated, audited and improved over time',
    ],
    recommendation: 'Publish an AI acceptable-use policy and a short review checklist for any tool that touches customer or financial data.',
  },
  {
    name: 'Technology infrastructure',
    question: 'How ready is your technology for AI?',
    options: [
      'Legacy or on-premises systems with no integrations',
      'A mix of disconnected software tools',
      'Core systems in the cloud, with limited APIs',
      'An integrated cloud stack with APIs between key systems',
      'A scalable data and AI platform in place',
      'A modern, automated platform built for fast AI deployment',
    ],
    recommendation: 'Get API access to your core systems (ERP, CRM, field or claims tools) so AI can read and write where the work happens.',
  },
  {
    name: 'Value realization',
    question: 'How do you measure the value of technology investments?',
    options: [
      'We do not measure it',
      'Anecdotes and gut feel',
      'Some before-and-after numbers on select projects',
      'Defined KPIs and ROI targets for each initiative',
      'Portfolio-level ROI tracking reviewed by leadership',
      'Value tracking drives every investment decision',
    ],
    recommendation: 'Set a baseline and a dollar-denominated KPI for every AI initiative before it starts.',
  },
  {
    name: 'Innovation and adaptation',
    question: 'How quickly does your organization adopt new approaches?',
    options: [
      'Change is rare and slow',
      'We react when competitors force it',
      'Occasional innovation projects',
      'A structured process for testing new ideas',
      'Regular experiments, with winners scaled fast',
      'Innovation is continuous and part of the strategy',
    ],
    recommendation: 'Run AI ideas on a 90-day cycle: test, measure, then scale it or cut it.',
  },
];

export const MAX = dimensions.length * 5;

export const levelFor = (score: number) => {
  if (score <= 10) return { level: 'Beginner', message: 'You are early. The first win is usually a clean data foundation and one well-chosen use case.' };
  if (score <= 20) return { level: 'Developing', message: 'You have started. The next step is moving pilots into production with a number attached to each one.' };
  if (score <= 30) return { level: 'Intermediate', message: 'You have real capability. Now it is about scaling what works and cutting what does not.' };
  if (score <= 35) return { level: 'Advanced', message: 'Check whether each use case has a risk owner and a measurable return before expanding it to other teams.' };
  return { level: 'Optimized', message: 'Your answers show strong practices across the business. Review how each system performs as data and workflows change.' };
};

export const industries = ['Construction', 'Retail', 'Hospitality', 'Insurance', 'Government contracting', 'Professional services', 'Other'];

export function validEmail(value: string) {
  return value.length <= 254 && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value);
}

// Shared server-side check: a webhook alone cannot tell a visitor that
// their inquiry was accepted for delivery to the business inbox.
export function mailSenderConfigured(user?: string, appPassword?: string): boolean {
  return Boolean(user?.trim() && validEmail(user.trim()) && appPassword?.replace(/\s/g, ''));
}

// Only fixed internal journey labels are accepted. No URL, referrer or personal
// data is captured for attribution; unrecognized input is treated as direct.
const leadSources = {
  enterprise: 'Enterprise AI',
  federal: 'Federal buyers and teaming',
  govcon: 'Government contracting',
  sturgeon: 'Sturgeon AI',
  'govcon-academy': 'GovCon Command Center',
  'capture-desk': 'Capture Desk',
  harpoon: 'Harpoon AI',
  'empire-build-lab': 'Empire Build Lab',
} as const;

export function leadSource(value: unknown): keyof typeof leadSources | null {
  return typeof value === 'string' && Object.hasOwn(leadSources, value) ? value as keyof typeof leadSources : null;
}
export function leadSourceLabel(value: unknown): string {
  const source = leadSource(value);
  return source ? leadSources[source] : 'Direct or unspecified';
}
