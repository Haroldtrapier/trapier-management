import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' }, robots: { index: false } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <section><h2>Inquiries and assessments</h2>
        <p>When you submit a form, we validate your entries. We may use Web3Forms to forward your inquiry to our business inbox and store a copy for follow-up. If you prefer, you can email us directly at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>. Please leave out sensitive or restricted information.</p>
        <p>You can see your AI readiness score and estimate your return on investment without giving us your contact information. The calculators run in your browser. If you choose to write to us from your results, the contact page link can include your score percentage.</p>
        <p>When you send an inquiry or request a strategy session, we use the details you provide to respond. These may include your name, work email, organization, phone number, industry, message and assessment results. An inquiry may include the selected internal service page and a reference number so we can route and reconcile it. We do not collect your browsing history for this purpose. If you prepare a draft in your own email app, you decide whether to send it.</p>
      </section>
      <section><h2>Chat with Morgan</h2><p>We process messages and recent conversation history to answer your questions. When the AI service is enabled, we send that information to Anthropic. A built-in guide can also answer common questions. Please leave out sensitive personal details, confidential bids and restricted government information.</p></section>
      <section><h2>Site operations and analytics</h2><p>Our hosting provider processes technical details such as IP addresses and requested pages to operate and protect the website. When enabled on our public site, Google Analytics uses cookies and collects usage information such as page views and device type. You can manage cookies through your browser settings.</p></section>
      <section><h2>Sharing</h2><p>We use service providers for hosting, email, inquiry management, chat and analytics. They process information for those functions. We do not sell your personal information.</p></section>
      <section><h2>Questions and requests</h2><p>To ask what information we hold about you or request deletion, contact {site.legalName} at <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.</p></section>
    </LegalPage>
  );
}
