import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI ROI calculator',
  description: 'Estimate the value of staff time an AI workflow could free up, then compare it with setup and operating costs.',
  alternates: { canonical: '/roi-calculator' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
