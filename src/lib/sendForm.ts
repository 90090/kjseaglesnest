// Sends the contact and tour forms to the AWS form API (API Gateway -> Lambda -> SES)

const API_URL = import.meta.env.PUBLIC_FORM_API_URL;

export type FormName = 'contact' | 'tour';

export class EmailConfigError extends Error {}

// Blocks repeat submissions of the same form from this browser within 10 seconds
const lastSent: Partial<Record<FormName, number>> = {};
const THROTTLE_MS = 10_000;

/** Posts a form to the API. Params use the same names the Lambda reads (from_name, reply_to, ...). */
export async function sendForm(form: FormName, params: Record<string, string>) {
  if (!API_URL) {
    throw new EmailConfigError('PUBLIC_FORM_API_URL is missing. See .env.example.');
  }

  const now = Date.now();
  if (now - (lastSent[form] ?? 0) < THROTTLE_MS) {
    throw new Error('Please wait a few seconds before sending again.');
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ form, ...params }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Form API responded with ${res.status}`);
  }

  lastSent[form] = now;
}

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
