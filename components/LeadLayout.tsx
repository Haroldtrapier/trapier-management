import DeliveryMode from './DeliveryMode';
import { mailSenderConfigured } from '@/lib/lead-forms';
import { publicFormId } from '@/lib/form-submission';

export default function LeadLayout({ children }: { children: React.ReactNode }) {
  const id = process.env.WEB3FORMS_FORM_ID?.trim();
  const enabled = id ? Boolean(publicFormId(id))
    : mailSenderConfigured(process.env.GMAIL_USER, process.env.GMAIL_APP_PASSWORD);
  return <DeliveryMode enabled={enabled}>{children}</DeliveryMode>;
}
