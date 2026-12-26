export type ContactKind = 'feedback' | 'bug' | 'idea';

export type ContactFields = {
  name: string;
  email: string;
  kind: ContactKind;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const CONTACT_KINDS: { value: ContactKind; label: string; hint: string }[] = [
  { value: 'feedback', label: 'Feedback', hint: 'Tell us how Dokkit is working for you.' },
  { value: 'bug', label: 'Bug', hint: 'Something broke or did not do what you expected.' },
  { value: 'idea', label: 'Idea', hint: 'A change that would make your day easier.' },
];

export const CONTACT_SUBJECTS: Record<ContactKind, string> = {
  feedback: 'Feedback',
  bug: 'Bug report',
  idea: 'Idea',
};

export const CONTACT_INBOX = 'support@dokkit.space';

/** The contact form posts to the app's existing endpoint, served under /app. */
export const CONTACT_ENDPOINT = '/app/api/contact';

export const CONTACT_MESSAGE_MAX = 8000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isContactKind(value: unknown): value is ContactKind {
  return value === 'feedback' || value === 'bug' || value === 'idea';
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!name) errors.name = 'Add your name so we know who we are replying to.';
  else if (name.length > 80) errors.name = 'Keep your name under 80 characters.';

  if (!email) errors.email = 'Add an email so we can reply.';
  else if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    errors.email = 'Check the email address. It needs to look like name@example.co.nz.';
  }

  if (!isContactKind(fields.kind)) errors.kind = 'Choose feedback, bug or idea.';

  if (message.length < 3) errors.message = 'Write a short message.';
  else if (message.length > CONTACT_MESSAGE_MAX) {
    errors.message = 'Message is too long. Keep it under 8,000 characters.';
  }

  return errors;
}

export function buildContactPayload(fields: ContactFields) {
  const kind = isContactKind(fields.kind) ? fields.kind : 'feedback';
  return {
    name: fields.name.trim(),
    email: fields.email.trim(),
    subject: CONTACT_SUBJECTS[kind],
    message: fields.message.trim(),
    pageContext: 'dokkit.space/contact',
  };
}

/** Turn an API error into plain words. Server, database and stack details never reach the screen. */
export function plainContactError(raw: unknown, fallback: string): string {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (!text || text.length > 160) return fallback;
  if (/supabase|postgres|pgrst|row-level|jwt|stack|trace|violates|duplicate key|permission denied|[{}]|<html|\b[45]\d\d\b/i.test(text)) {
    return fallback;
  }
  return text;
}
