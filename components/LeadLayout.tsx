import DeliveryMode from './DeliveryMode';
import { mailSenderConfigured } from '@/lib/lead-forms';

export default function LeadLayout({ children }: { children: React.ReactNode }) {
  const enabled = mailSenderConfigured(process.env.GMAIL_USER, process.env.GMAIL_APP_PASSWORD);
  return <DeliveryMode enabled={enabled}>{children}</DeliveryMode>;
}
