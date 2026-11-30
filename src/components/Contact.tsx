'use client';

import { FormEvent, useEffect, useState } from 'react';
import type { Locale } from '@/data/dictionary';

type ContactText = {
  eyebrow: string;
  title: string;
  description: string;
  availability: string;
  formTitle: string;
  formDescription: string;
  labels: { name: string; email: string; subject: string; message: string };
  placeholders: { name: string; email: string; subject: string; message: string };
  submit: string;
  sending: string;
  success: string;
  error: string;
  validation: { required: string; invalidEmail: string; shortMessage: string };
  linksTitle: string;
  open: string;
  whatsapp: string;
  privacy: string;
};

type FormState = 'idle' | 'loading' | 'success' | 'error';

const initialForm = { name: '', email: '', subject: '', message: '' };
type FieldName = keyof typeof initialForm;

export function Contact({ t, locale }: { t: ContactText; theme?: 'dark' | 'light'; locale: Locale }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [invalidField, setInvalidField] = useState<FieldName | null>(null);

  const contactLinks = [
    { label: t.labels.email, id: 'email', href: 'mailto:zulfikarsiswanto@gmail.com', value: 'zulfikarsiswanto@gmail.com' },
    { label: locale === 'id' ? 'Telepon' : 'Phone', id: 'phone', href: 'tel:+6281380930824', value: '+62 813-8093-0824' },
    { label: 'GitHub', id: 'github', href: 'https://github.com/zulfikars08', value: 'github.com/zulfikars08' },
    { label: 'LinkedIn', id: 'linkedin', href: 'https://www.linkedin.com/in/zulfikar-airlangga-siswanto-556a97160/', value: 'Zulfikar Airlangga Siswanto' },
    {
      label: 'WhatsApp',
      id: 'whatsapp',
      href: `https://wa.me/6281380930824?text=${encodeURIComponent('Hello Zulfikar, I saw your portfolio and I would like to discuss a project or job opportunity with you.')}`,
      value: t.whatsapp,
    },
  ];

  useEffect(() => {
    if (status !== 'success' && status !== 'error') return;
    const timeout = window.setTimeout(() => {
      setStatus('idle');
      setErrorMessage('');
      setInvalidField(null);
    }, 5000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  function updateField(name: FieldName, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    if (invalidField === name) {
      setInvalidField(null);
      setErrorMessage('');
      setStatus('idle');
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    setStatus('idle');
    setErrorMessage('');
    setInvalidField(null);

    function validationError(field: FieldName, message: string) {
      setStatus('error');
      setErrorMessage(message);
      setInvalidField(field);
      const input = event.currentTarget.elements.namedItem(field);
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.focus();
    }

    const emptyField = (Object.keys(initialForm) as FieldName[]).find((field) => !form[field].trim());
    if (emptyField) {
      validationError(emptyField, t.validation.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      validationError('email', t.validation.invalidEmail);
      return;
    }
    if (form.message.trim().length < 10) {
      validationError('message', t.validation.shortMessage);
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale, website: '' }),
      });
      if (!response.ok) throw new Error(t.error);
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
      setErrorMessage(t.error);
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="contact-title" className="section-title">{t.title}</h2>
            <p className="section-copy">{t.description}</p>
            <p className="muted">{t.availability}</p>
            <div>
              <h3>{locale === 'id' ? 'Lokasi' : 'Location'}</h3>
              <p className="muted">Jakarta Timur, Jakarta, Indonesia</p>
            </div>
            <h3>{t.linksTitle}</h3>
            {contactLinks.map((link) => (
              <a
                id={`contact-${link.id}-link`}
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-link"
              >
                <span>{link.label}</span>
                <strong>{link.value}</strong>
                <span className="muted">{t.open}</span>
              </a>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="contact-form" noValidate aria-labelledby="contact-form-title" aria-busy={status === 'loading'}>
            <input type="hidden" tabIndex={-1} autoComplete="off" name="website" aria-hidden="true" />
            <div>
              <h3 id="contact-form-title">{t.formTitle}</h3>
              <p className="muted">{t.formDescription}</p>
            </div>
            <div className="form-grid">
              {(['name', 'email', 'subject'] as const).map((name) => (
                <div className="field" key={name} style={name === 'subject' ? { gridColumn: '1 / -1' } : undefined}>
                  <label htmlFor={`contact-${name}`}>{t.labels[name]}</label>
                  <input
                    id={`contact-${name}`}
                    name={name}
                    type={name === 'email' ? 'email' : 'text'}
                    autoComplete={name === 'subject' ? 'off' : name}
                    value={form[name]}
                    onChange={(event) => updateField(name, event.target.value)}
                    placeholder={t.placeholders[name]}
                    required
                    aria-invalid={invalidField === name}
                    aria-describedby={invalidField === name ? 'contact-feedback' : undefined}
                  />
                </div>
              ))}
            </div>
            <div className="field">
              <label htmlFor="contact-message">{t.labels.message}</label>
              <textarea
                id="contact-message"
                name="message"
                autoComplete="off"
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                placeholder={t.placeholders.message}
                rows={6}
                required
                minLength={10}
                aria-invalid={invalidField === 'message'}
                aria-describedby={invalidField === 'message' ? 'contact-feedback' : undefined}
              />
            </div>
            <button id="contact-submit-button" type="submit" disabled={status === 'loading'} className="button button-primary">
              {status === 'loading' ? t.sending : t.submit}
            </button>
            <p
              id="contact-feedback"
              className={status === 'error' ? 'form-feedback form-error' : 'form-feedback'}
              role="status"
              aria-live="polite"
              aria-atomic="true"
              style={{ color: status === 'error' ? '#991b1b' : '#166534' }}
            >
              {status === 'success' ? t.success : status === 'error' ? errorMessage || t.error : status === 'loading' ? t.sending : ''}
            </p>
            <p className="muted">{t.privacy}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
