'use client';

import { useId, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  CONTACT_ENDPOINT,
  CONTACT_INBOX,
  CONTACT_KINDS,
  CONTACT_MESSAGE_MAX,
  buildContactPayload,
  plainContactError,
  validateContact,
  type ContactErrors,
  type ContactFields,
  type ContactKind,
} from './contact';

const EMPTY: ContactFields = { name: '', email: '', kind: 'feedback', message: '' };
const FALLBACK_ERROR = `Could not send your message. Try again, or email ${CONTACT_INBOX}.`;

export default function ContactForm() {
  const uid = useId();
  const [fields, setFields] = useState<ContactFields>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = <K extends keyof ContactFields>(key: K, value: ContactFields[K]) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (formError) setFormError('');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const nextErrors = validateContact(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError('');
      return;
    }

    setSending(true);
    setFormError('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildContactPayload(fields)),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: unknown };
      if (!response.ok) {
        setFormError(plainContactError(data.error, FALLBACK_ERROR));
        return;
      }
      setSent(true);
      setFields(EMPTY);
    } catch {
      setFormError(FALLBACK_ERROR);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="contact-panel contact-sent" role="status" aria-live="polite">
        <p className="contact-panel-kicker">Sent</p>
        <h2>Message sent.</h2>
        <p>
          It lands in the support inbox with your email set as the reply address. A person reads
          every message, usually within one working day.
        </p>
        <div className="contact-sent-actions">
          <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>
            Send another
          </button>
          <Link href="/help/tutorials" className="btn btn-steel">
            Read a tutorial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-panel contact-form" onSubmit={onSubmit} method="post" noValidate>
      <div className="contact-panel-head">
        <div>
          <p className="contact-panel-kicker">Send a message</p>
          <h2>What do you want to tell us?</h2>
        </div>
        <p className="contact-panel-note" role={sending ? 'status' : undefined}>
          {sending ? 'Sending…' : 'All fields needed'}
        </p>
      </div>

      <div className="contact-row">
        <div className="contact-field">
          <label htmlFor={`${uid}-name`}>Name</label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            maxLength={80}
            disabled={sending}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            onChange={(event) => update('name', event.target.value)}
          />
          {errors.name ? (
            <p className="contact-error" id={`${uid}-name-error`}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="contact-field">
          <label htmlFor={`${uid}-email`}>Email</label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            value={fields.email}
            maxLength={200}
            disabled={sending}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            onChange={(event) => update('email', event.target.value)}
          />
          {errors.email ? (
            <p className="contact-error" id={`${uid}-email-error`}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="contact-kind">
        <legend>Type</legend>
        <div className="contact-kind-options">
          {CONTACT_KINDS.map((option) => {
            const active = fields.kind === option.value;
            return (
              <label
                key={option.value}
                className={`contact-kind-option${active ? ' is-active' : ''}`}
                htmlFor={`${uid}-kind-${option.value}`}
                data-hint={option.hint}
              >
                <input
                  id={`${uid}-kind-${option.value}`}
                  type="radio"
                  name="kind"
                  value={option.value}
                  checked={active}
                  disabled={sending}
                  onChange={() => update('kind', option.value as ContactKind)}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
        <p className="contact-kind-hint">
          {CONTACT_KINDS.find((option) => option.value === fields.kind)?.hint}
        </p>
        {errors.kind ? <p className="contact-error">{errors.kind}</p> : null}
      </fieldset>

      <div className="contact-field">
        <label htmlFor={`${uid}-message`}>Message</label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={6}
          value={fields.message}
          maxLength={CONTACT_MESSAGE_MAX}
          disabled={sending}
          placeholder="For a bug: what you were doing, what happened, and what you expected."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          onChange={(event) => update('message', event.target.value)}
        />
        {errors.message ? (
          <p className="contact-error" id={`${uid}-message-error`}>
            {errors.message}
          </p>
        ) : null}
      </div>

      {formError ? (
        <p className="contact-error contact-error--form" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="contact-actions">
        <button type="submit" className="btn btn-steel" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
        </button>
        <p>
          Or email <a href={`mailto:${CONTACT_INBOX}`}>{CONTACT_INBOX}</a>.
        </p>
      </div>
    </form>
  );
}
