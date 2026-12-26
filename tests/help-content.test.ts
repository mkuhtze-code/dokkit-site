import { describe, expect, it } from 'vitest';
import {
  getTutorial,
  getTutorialNeighbours,
  tutorialSlugs,
  tutorials,
} from '@/components/site/tutorials';
import { questions, tags } from '@/components/site/faq-questions';
import {
  CONTACT_ENDPOINT,
  CONTACT_KINDS,
  buildContactPayload,
  plainContactError,
  validateContact,
  type ContactFields,
} from '@/components/site/contact';

const validFields: ContactFields = {
  name: 'Sarah B',
  email: 'sarah@example.co.nz',
  kind: 'bug',
  message: 'The Capture button did nothing when I tapped it.',
};

describe('tutorials', () => {
  it('has the six requested walkthroughs in order', () => {
    expect(tutorials).toHaveLength(6);
    expect(tutorialSlugs).toEqual([
      'capture-anything',
      'shape-your-day',
      'client-call-site-meeting',
      'call-to-job',
      'keep-calendar-honest',
      'offline-sync',
    ]);
  });

  it('gives every tutorial a promise, when line, steps, tip and app link', () => {
    for (const tutorial of tutorials) {
      expect(tutorial.title.length).toBeGreaterThan(10);
      expect(tutorial.promise.length).toBeGreaterThan(20);
      expect(tutorial.when.length).toBeGreaterThan(20);
      expect(tutorial.appHref.startsWith('/app')).toBe(true);
      expect(tutorial.appLabel.length).toBeGreaterThan(5);
      expect(tutorial.steps.length).toBeGreaterThanOrEqual(4);
      expect(tutorial.tip.length).toBeGreaterThan(20);
      expect(tutorial.minutes).toBeLessThanOrEqual(2);
      for (const step of tutorial.steps) {
        expect(step.title.length).toBeGreaterThan(3);
        expect(step.body.length).toBeGreaterThan(30);
      }
      for (const visual of tutorial.visuals) {
        expect(visual.src.startsWith('/screenshots/')).toBe(true);
        expect(visual.alt.length).toBeGreaterThan(10);
        expect(visual.width).toBeGreaterThan(0);
        expect(visual.height).toBeGreaterThan(0);
      }
    }
  });

  it('keeps every tutorial free of pricing links and jargon prices', () => {
    const text = JSON.stringify(tutorials);
    expect(text).not.toContain('/pricing');
    expect(text).not.toMatch(/\$\d/);
  });

  it('finds tutorials and their neighbours', () => {
    expect(getTutorial('offline-sync')?.number).toBe('06');
    expect(getTutorial('missing')).toBeUndefined();
    expect(getTutorialNeighbours('capture-anything').previous).toBeUndefined();
    expect(getTutorialNeighbours('capture-anything').next?.slug).toBe('shape-your-day');
    expect(getTutorialNeighbours('offline-sync').next).toBeUndefined();
    expect(getTutorialNeighbours('offline-sync').previous?.slug).toBe('keep-calendar-honest');
  });
});

describe('FAQ', () => {
  const text = questions.map((item) => `${item.question} ${item.answer}`).join('\n').toLowerCase();

  it('covers what Dokkit is, phones, Android, offline, data and getting help', () => {
    expect(text).toContain('what is dokkit');
    expect(text).toContain('work on my phone');
    expect(text).toContain('android');
    expect(text).toContain('work offline');
    expect(text).toContain('owns my data');
    expect(text).toContain('how do i get help');
  });

  it('does not publish prices or link the hidden pricing page', () => {
    expect(text).not.toContain('/pricing');
    expect(text).not.toMatch(/\$\d/);
    expect(text).not.toContain('per month');
  });

  it('keeps every question tagged and the filter list includes the help tag', () => {
    for (const item of questions) {
      expect(tags).toContain(item.tag);
    }
    expect(tags).toContain('Getting help');
    expect(questions.length).toBeGreaterThanOrEqual(17);
  });
});

describe('contact form helpers', () => {
  it('accepts a complete message', () => {
    expect(validateContact(validFields)).toEqual({});
  });

  it('rejects missing name, bad email and short message', () => {
    const errors = validateContact({ name: ' ', email: 'not-an-email', kind: 'idea', message: 'x' });
    expect(errors.name).toMatch(/name/i);
    expect(errors.email).toMatch(/email/i);
    expect(errors.message).toMatch(/short message/i);
  });

  it('rejects a message over the server limit', () => {
    const errors = validateContact({ ...validFields, message: 'a'.repeat(8001) });
    expect(errors.message).toMatch(/too long/i);
  });

  it('maps the type to the subject the inbox reads', () => {
    expect(buildContactPayload(validFields)).toEqual({
      name: 'Sarah B',
      email: 'sarah@example.co.nz',
      subject: 'Bug report',
      message: 'The Capture button did nothing when I tapped it.',
      pageContext: 'dokkit.space/contact',
    });
    expect(buildContactPayload({ ...validFields, kind: 'feedback' }).subject).toBe('Feedback');
    expect(buildContactPayload({ ...validFields, kind: 'idea' }).subject).toBe('Idea');
    expect(CONTACT_KINDS.map((kind) => kind.value)).toEqual(['feedback', 'bug', 'idea']);
    expect(CONTACT_ENDPOINT).toBe('/app/api/contact');
  });

  it('hides server and database details from the error message', () => {
    const fallback = 'Could not send your message.';
    expect(plainContactError('permission denied for table feedback', fallback)).toBe(fallback);
    expect(plainContactError('{"error":"PGRST"}', fallback)).toBe(fallback);
    expect(plainContactError('Too many messages. Try again in a minute.', fallback)).toBe(
      'Too many messages. Try again in a minute.'
    );
  });
});
