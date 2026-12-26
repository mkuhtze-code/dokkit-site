import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/PageShell';
import ContactForm from '@/components/site/ContactForm';
import { CONTACT_INBOX } from '@/components/site/contact';
import '../help/help.css';

export const metadata: Metadata = {
  title: 'Contact and feedback',
  description:
    'Send feedback, report a bug or share an idea for Dokkit. One short form, straight to the support inbox.',
};

export default function ContactPage() {
  return (
    <PageShell
      index="05"
      label="Contact"
      title={
        <>
          Tell us what to fix,
          <br />
          <em>or what to build.</em>
        </>
      }
      lead="Feedback, a bug, or an idea. One short form. It lands in the support inbox and a person reads it."
      indexItems={[
        { href: '#message', label: 'Send a message' },
        { href: '/help/tutorials', label: 'Tutorials' },
        { href: '/faq', label: 'FAQ' },
      ]}
    >
      <section className="pg-section" id="message">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Contact / feedback
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Four fields. <em>No ticket number.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Tell us what happened or what would help. For a bug, say what you were doing and what
              you expected to see. A screenshot in your message helps too.
            </p>
          </div>
        </div>

        <div className="help-contact-grid">
          <div data-reveal="card">
            <ContactForm />
          </div>

          <aside className="contact-side" aria-label="Other ways to get help">
            <div className="contact-side-card" data-reveal="card" data-reveal-delay="80">
              <h2>Prefer email?</h2>
              <p>
                Write to <a href={`mailto:${CONTACT_INBOX}`}>{CONTACT_INBOX}</a>. It is the same
                inbox, and you can attach a photo or a screenshot.
              </p>
              <p>We usually reply within one working day.</p>
            </div>

            <div className="contact-side-card" data-reveal="card" data-reveal-delay="140">
              <h2>Before you write</h2>
              <p>A quick walkthrough or answer may sort it in under a minute.</p>
              <ul className="contact-side-links">
                <li>
                  <Link href="/help/tutorials">Tutorials</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <a href="/app">Open Dokkit</a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
