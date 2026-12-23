import type { Metadata } from 'next';
import { site } from '@/lib/site';
import ProductOverview from '../ProductOverview';

export const metadata: Metadata = {
  title: 'Sturgeon AI for government contractors',
  description: 'Find federal opportunities that fit your business, research the buyer and organize a bid decision with Sturgeon AI.',
  alternates: { canonical: '/products/sturgeon-ai' },
};

export default function SturgeonAI() {
  return (
    <ProductOverview
      title="Sturgeon AI"
      category="Federal opportunity research"
      introduction="Find federal contracts that fit your business and check the requirements before you spend time writing a proposal."
      action={{ label: 'Visit Sturgeon AI', href: site.platforms.sturgeon }}
      secondary={{ label: 'Request a walkthrough', href: '/contact?topic=govcon&source=sturgeon' }}
      example={{
        heading: 'Should we bid on a laptop order?',
        details: [
          ['Requirement', 'The agency needs 120 laptops delivered within 30 days.'],
          ['Open question', 'The distributor confirmed the price but has yet to confirm available stock.'],
          ['Bid decision', 'Hold the bid until the supplier confirms inventory and a delivery date in writing.'],
        ],
      }}
      stepsTitle="How to work through your shortlist"
      steps={[
        ['Find potential matches', 'Use your capabilities, industry codes and service area to narrow the list. Save promising opportunities for review.'],
        ['Check the fit', 'Review the buyer, past awards and solicitation. Identify any gaps in eligibility, experience or delivery capacity.'],
        ['Prepare your response', 'Track deadlines, organize requirements and draft proposal sections. Check each answer against the latest solicitation and amendments.'],
      ]}
      related={{ label: 'Explore hands-on bid support', href: '/government-contracting' }}
    />
  );
}
