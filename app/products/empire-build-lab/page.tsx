import type { Metadata } from 'next';
import ProductOverview from '../ProductOverview';

export const metadata: Metadata = {
  title: 'Empire Build Lab',
  description: 'Explore a custom AI workflow for document processing, data entry or operational reporting with Empire Build Lab.',
  alternates: { canonical: '/products/empire-build-lab' },
};

export default function EmpireBuildLab() {
  return (
    <ProductOverview
      title="Empire Build Lab"
      category="Custom AI development"
      introduction="Bring us a repetitive task. We’ll map the process, build a pilot and help your team measure the difference."
      action={{ label: 'Discuss a project', href: '/contact?topic=assessment&source=empire-build-lab' }}
      secondary={{ label: 'Estimate the return', href: '/roi-calculator' }}
      example={{
        heading: 'Checking a supplier invoice',
        details: [
          ['Input', 'A supplier sends a PDF invoice with a purchase order number.'],
          ['Automated check', 'Extract the line items and flag quantities or prices that differ from the order.'],
          ['Human review', 'A staff member reviews discrepancies and decides whether to approve payment.'],
        ],
      }}
      stepsTitle="From a manual task to a tested workflow"
      steps={[
        ['Set a baseline', 'Choose a task and record how long it takes, how often it happens and which mistakes are costly.'],
        ['Test the exceptions', 'Use approved examples to check routine work and difficult cases. Define when the system must stop for review.'],
        ['Hand over the process', 'Compare the pilot with the baseline. Train the staff responsible for checking results and maintaining the workflow.'],
      ]}
      related={{ label: 'Explore our AI Maturity Model', href: '/ai-maturity-model' }}
    />
  );
}
