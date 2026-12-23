import DeliveryMode from './DeliveryMode';

export default function LeadLayout({ children }: { children: React.ReactNode }) {
  const enabled = Boolean(
    (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) ||
    process.env.LEAD_WEBHOOK_URL?.startsWith('https://')
  );
  return <DeliveryMode enabled={enabled}>{children}</DeliveryMode>;
}
