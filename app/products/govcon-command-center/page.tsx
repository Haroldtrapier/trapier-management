import type { Metadata } from 'next';
import ProductOverview from '../ProductOverview';

export const metadata: Metadata = {
  title: 'GovCon Command Center',
  description: 'Free introductory government contracting training for small businesses. Learn how to read a solicitation and decide whether to bid.',
  alternates: { canonical: '/products/govcon-command-center' },
};

export default function GovConCommandCenter() {
  return (
    <ProductOverview
      title="GovCon Command Center"
      category="Government contracting education"
      introduction="Learn how to read a solicitation, check eligibility and decide when your small business is ready to bid."
      action={{ label: 'Ask about free training', href: '/contact?topic=govcon&source=govcon-academy' }}
      secondary={{ label: 'Explore bid support', href: '/government-contracting' }}
      example={{
        heading: 'Your first solicitation review',
        details: [
          ['What does the buyer need?', 'Find the scope of work, delivery location and performance dates.'],
          ['Can we compete?', 'Check the set-aside, experience requirements and any required licenses.'],
          ['What must we submit?', 'List every attachment, the submission method, the deadline and its time zone.'],
        ],
      }}
      stepsTitle="What you’ll practice in introductory training"
      steps={[
        ['Describe your capabilities', 'Explain what you sell, where you deliver and what prior work shows you can do it.'],
        ['Check your readiness', 'Review your registration, identify relevant certifications and make a checklist of anything missing.'],
        ['Make your first bid decision', 'Compare the buyer’s requirements with your resources. Decide whether to bid, seek a partner or pass.'],
      ]}
      related={{ label: 'See how Sturgeon AI helps with research', href: '/products/sturgeon-ai' }}
    />
  );
}
