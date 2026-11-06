import { useState } from 'react';
import { sendEmail, EmailConfigError, TEMPLATES } from '../../lib/emailjs';

export type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Shared submit logic for the EmailJS forms: status, error message, and honeypot check. */
export function useEmailForm(template: keyof typeof TEMPLATES) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function submit(params: Record<string, string>, honeypot: string) {
    // Bots fill hidden fields; pretend it worked and send nothing
    if (honeypot) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    setErrorMessage('');
    try {
      await sendEmail(template, params);
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setErrorMessage(
        err instanceof EmailConfigError
          ? 'This form isn’t connected yet. Please call or email us instead.'
          : 'Your message didn’t go through. Check your connection and try again, or call us.',
      );
      setStatus('error');
    }
  }

  return { status, errorMessage, submit };
}
