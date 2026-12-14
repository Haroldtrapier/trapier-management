import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Get your AI readiness score',
  description: 'Answer eight questions, one per dimension of the Trapier AI Maturity Model, and see your AI readiness score on screen. Free, from Trapier Management.',
  alternates: { canonical: '/ai-maturity-assessment' },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
