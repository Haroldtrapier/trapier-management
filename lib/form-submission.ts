// A Web3Forms form ID is a public routing identifier. A login token or a
// private API credential must never be placed in this field.
export function publicFormId(value: unknown): string | null {
  const id = typeof value === 'string' ? value.trim() : '';
  return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id) && !/^0{8}-(?:0{4}-){3}0{12}$/.test(id)
    ? id : null;
}

// Only validated fields from our routes are used. Neither form can override
// another recipient, add a CC, choose a webhook, or change the redirect.
export function prepareWebForm(id: string, subject: string, fields: Record<string, string>) {
  const { Name, Email, ...details } = fields;
  const message = Object.entries(details)
    .filter(([, value]) => value)
    .map(([key, value]) => key + ': ' + value).join('\n\n');
  return {
    provider: 'web3forms', formId: id, subject,
    name: Name, email: Email, message,
  };
}

type Result = 'invalid' | 'sent' | 'error';
export async function submitLead(
  path: '/api/contact' | '/api/assessment',
  payload: object,
  send: typeof fetch = fetch,
): Promise<Result> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 40000);
  const post = (url: string, body: object) => send(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body), signal: controller.signal, redirect: 'error',
    cache: 'no-store', credentials: 'same-origin', referrerPolicy: 'strict-origin',
  });
  try {
    const validated = await post(path, payload);
    if (validated.status === 400) return 'invalid';
    if (!validated.ok) return 'error';
    const data = await validated.json();
    if (data?.provider !== 'web3forms') return data?.success === true ? 'sent' : 'error';

    // Web3Forms requires a browser request on the free plan. Receiving a
    // prepared payload from our own server does not mean anything was sent.
    const id = publicFormId(data.formId);
    const { name, email, subject, message } = data;
    if (!id || ![name, email, subject, message].every(v => typeof v === 'string' && v.trim())) return 'error';
    const response = await post('https://api.web3forms.com/submit', {
      access_key: id, from_name: 'Trapier Management Website', name, email, subject, message,
    });
    return response.ok && (await response.json())?.success === true ? 'sent' : 'error';
  } catch {
    // Never retry through another provider on an ambiguous response.
    return 'error';
  } finally {
    clearTimeout(timeout);
  }
}
