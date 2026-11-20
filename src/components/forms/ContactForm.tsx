import { useId, useRef, useState } from 'react';
import { useEmailForm } from './useEmailForm';
import { Honeypot } from './Honeypot';
   import { isValidEmail } from '../../lib/sendForm';

const PROGRAMS = ['Infant', 'Waddler', 'Toddler', 'Pre-K', 'Before or after school', 'Not sure yet'];

type Field = 'name' | 'email' | 'phone' | 'message';
type Errors = Partial<Record<Field, string>>;

export default function ContactForm() {
  const id = useId();
  const [values, setValues] = useState({ name: '', email: '', phone: '', program: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const { status, errorMessage, submit } = useEmailForm('contact');
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  function validate(): Errors {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Enter your name.';
    if (!isValidEmail(values.email)) e.email = 'Enter an email address like name@example.com.';
    if (values.phone && values.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit phone number, or leave it blank.';
    if (!values.message.trim()) e.message = 'Enter a message.';
    return e;
  }

  async function onSubmit(event: { preventDefault: () => void }) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = (Object.keys(refs) as Field[]).find((k) => found[k]);
    if (first) return refs[first].current?.focus();

    await submit(
      {
        from_name: values.name.trim(),
        reply_to: values.email.trim(),
        phone: values.phone.trim() || 'Not provided',
        program: values.program || 'Not specified',
        message: values.message.trim(),
        submitted_at: new Date().toLocaleString('en-US'),
      },
      honeypot,
    );
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-sky p-8">
        <p className="font-display text-2xl font-bold">Message sent</p>
        <p className="mt-2">Thanks for reaching out. We’ll get back to you by email or phone, usually within one business day.</p>
      </div>
    );
  }

  const describedBy = (f: Field) => (errors[f] ? `${id}-${f}-error` : undefined);
  const errorText = (f: Field) =>
    errors[f] ? <p id={`${id}-${f}-error`} className="field-error">{errors[f]}</p> : null;

  return (
    <form id='contact-form' onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot value={honeypot} onChange={setHoneypot} />

      <div>
        <label htmlFor={`${id}-name`} className="field-label">Your name</label>
        <input ref={refs.name} id={`${id}-name`} type="text" autoComplete="name" className="field-input"
          value={values.name} onChange={set('name')} aria-invalid={errors.name ? true : undefined} aria-describedby={describedBy('name')} />
        {errorText('name')}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="field-label">Email</label>
        <input ref={refs.email} id={`${id}-email`} type="email" autoComplete="email" inputMode="email" className="field-input"
          value={values.email} onChange={set('email')} aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy('email')} />
        {errorText('email')}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="field-label">
          Phone <span className="font-normal text-twig">(optional)</span>
        </label>
        <input ref={refs.phone} id={`${id}-phone`} type="tel" autoComplete="tel" inputMode="tel" className="field-input"
          value={values.phone} onChange={set('phone')} aria-invalid={errors.phone ? true : undefined} aria-describedby={describedBy('phone')} />
        {errorText('phone')}
      </div>

      <div>
        <label htmlFor={`${id}-program`} className="field-label">
          Program <span className="font-normal text-twig">(optional)</span>
        </label>
        <select id={`${id}-program`} className="field-input" value={values.program} onChange={set('program')}>
          <option value="">Choose one</option>
          {PROGRAMS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="field-label">Message</label>
        <textarea ref={refs.message} id={`${id}-message`} rows={5} className="field-input resize-y"
          value={values.message} onChange={set('message')} aria-invalid={errors.message ? true : undefined} aria-describedby={describedBy('message')} />
        {errorText('message')}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary disabled:opacity-60" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="alert" className="field-error mt-3 empty:hidden">{status === 'error' ? errorMessage : ''}</p>
      </div>
    </form>
  );
}
