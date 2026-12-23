// The website's public success message requires mail acceptance by the
// business inbox. The optional CRM webhook is not an email receipt.
export async function deliverEmailFirst(
  email: () => Promise<boolean>,
  webhook: (() => Promise<boolean>) | undefined,
): Promise<{ emailAccepted: boolean; webhookAccepted: boolean | null }> {
  let emailAccepted = false;
  try { emailAccepted = await email() === true; } catch { /* Never leak provider errors. */ }
  if (!emailAccepted) return { emailAccepted: false, webhookAccepted: null };
  if (!webhook) return { emailAccepted: true, webhookAccepted: null };
  let webhookAccepted = false;
  try { webhookAccepted = await webhook() === true; } catch { /* Optional delivery only. */ }
  return { emailAccepted: true, webhookAccepted };
}

export function acceptedInbox(accepted: readonly unknown[], inbox: string): boolean {
  return accepted.some(address =>
    typeof address === 'string' && address.trim().toLowerCase() === inbox.toLowerCase());
}
