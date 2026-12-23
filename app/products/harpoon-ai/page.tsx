import type { Metadata } from 'next';
import ProductOverview from '../ProductOverview';

export const metadata: Metadata = {
  title: 'Harpoon AI',
  description: 'Explore a sales workflow for reviewing inbound inquiries, prioritizing follow-up and preparing replies for human approval.',
  alternates: { canonical: '/products/harpoon-ai' },
};

export default function HarpoonAI() {
  return (
    <ProductOverview
      title="Harpoon AI"
      category="Sales follow-up"
      introduction="Help your team prioritize incoming inquiries and prepare replies that a sales representative reviews before sending."
      action={{ label: 'Ask about Harpoon AI', href: '/contact?topic=other&source=harpoon' }}
      secondary={{ label: 'Estimate time savings', href: '/roi-calculator' }}
      example={{
        heading: 'A buyer asks for a quote',
        details: [
          ['Inquiry', 'A buyer asks about training for 20 employees next month.'],
          ['Draft reply', 'Confirm the group size, ask about preferred dates and clarify whether the session is virtual.'],
          ['Approval', 'The training lead checks availability, adds pricing and approves the response.'],
        ],
      }}
      stepsTitle="Where sales teams can use AI"
      steps={[
        ['Review each request', 'Identify the service, timeline and missing details in a new inquiry.'],
        ['Assign the right person', 'Use your team’s criteria to prioritize requests and identify who should follow up.'],
        ['Check the reply', 'Draft a message using approved information. Have the account owner verify commitments and next steps.'],
      ]}
      related={{ label: 'Learn about custom workflows', href: '/products/empire-build-lab' }}
    />
  );
}
