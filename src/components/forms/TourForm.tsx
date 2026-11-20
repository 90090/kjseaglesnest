import { useId, useRef, useState } from 'react';
import { useEmailForm } from './useEmailForm';
import { Honeypot } from './Honeypot';
   import { isValidEmail } from '../../lib/sendForm';

type Errors = Partial<Record<'name' | 'email', string>>;

export default function TourForm() {
  const id = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const { status, errorMessage, submit } = useEmailForm('tour');
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Enter your name.';
    if (!isValidEmail(email)) e.email = 'Enter an email address like name@example.com.';
    return e;
  }

  async function onSubmit(event: { preventDefault: () => void }) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (found.name) return nameRef.current?.focus();
    if (found.email) return emailRef.current?.focus();

    await submit(
      {
        from_name: name.trim(),
        reply_to: email.trim(),
        submitted_at: new Date().toLocaleString('en-US'),
      },
      honeypot,
    );
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-white p-6">
        <p className="font-display text-2xl font-bold">Tour request sent</p>
        <p className="mt-2">
          Thanks{name ? `, ${name.trim().split(' ')[0]}` : ''}. We’ll email you at {email || 'your address'} to set up a time.
        </p>
      </div>
    );
  }

  return (
    <form id='tour-form' onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
      <Honeypot value={honeypot} onChange={setHoneypot} />

      <div>
        <label htmlFor={`${id}-name`} className="field-label">Your name</label>
        <input
          ref={nameRef}
          id={`${id}-name`}
          type="text"
          autoComplete="name"
          className="field-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
        />
        {errors.name && <p id={`${id}-name-error`} className="field-error">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="field-label">Email</label>
        <input
          ref={emailRef}
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          inputMode="email"
          className="field-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
        />
        {errors.email && <p id={`${id}-email-error`} className="field-error">{errors.email}</p>}
      </div>

      <div className="sm:pt-[2.1rem]">
        <button type="submit" className="btn btn-primary w-full whitespace-nowrap disabled:opacity-60" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Request a tour'}
        </button>
      </div>

      <p role="alert" className="field-error sm:col-span-3 empty:hidden">{status === 'error' ? errorMessage : ''}</p>
    </form>
  );
}
