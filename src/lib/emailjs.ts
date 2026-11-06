import emailjs from '@emailjs/browser';

const PUBLIC_KEY = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;

export const TEMPLATES = {
  contact: import.meta.env.PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID,
  tour: import.meta.env.PUBLIC_EMAILJS_TOUR_TEMPLATE_ID,
} as const;

export class EmailConfigError extends Error {}

/** Sends an email through EmailJS. Params become {{variables}} in the EmailJS template. */
export async function sendEmail(template: keyof typeof TEMPLATES, params: Record<string, string>) {
  const templateId = TEMPLATES[template];
  if (!PUBLIC_KEY || !SERVICE_ID || !templateId) {
    throw new EmailConfigError('EmailJS environment variables are missing. See .env.example.');
  }
  return emailjs.send(SERVICE_ID, templateId, params, {
    publicKey: PUBLIC_KEY,
    // Blocks repeat submissions from the same browser within 10 seconds
    limitRate: { id: template, throttle: 10_000 },
  });
}

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
