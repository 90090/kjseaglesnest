import { useState } from 'react';
import { sendForm, EmailConfigError, type FormName } from '../../lib/sendForm';

export type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Shared submit logic for the forms: status, error message, and honeypot check. */
export function useEmailForm(form: FormName) {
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
      await sendForm(form, params);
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
