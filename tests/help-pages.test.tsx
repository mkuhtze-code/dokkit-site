import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) =>
    React.createElement('a', { href, ...props }, children),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) =>
    React.createElement('img', { src, alt, width, height }),
}));

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

import HelpPage, { metadata as helpMetadata } from '@/app/help/page';
import TutorialsPage, { metadata as tutorialsMetadata } from '@/app/help/tutorials/page';
import TutorialPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/help/tutorials/[slug]/page';
import ContactPage, { metadata as contactMetadata } from '@/app/contact/page';
import FaqPage from '@/app/faq/page';
import { tutorials } from '@/components/site/tutorials';

const render = (node: React.ReactElement) => renderToStaticMarkup(node);

describe('help pages', () => {
  it('builds the Help hub with three clearly named doors', () => {
    const html = render(<HelpPage />);
    expect(helpMetadata.title).toBe('Help');
    expect(html).toContain('Tutorials');
    expect(html).toContain('FAQ');
    expect(html).toContain('Contact / feedback');
    expect(html).toContain('href="/help/tutorials"');
    expect(html).toContain('href="/faq"');
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain('href="/pricing"');
    expect(html).not.toMatch(/\$\d/);
  });

  it('lists all six tutorials with their promises and app links', () => {
    const html = render(<TutorialsPage />);
    expect(tutorialsMetadata.title).toBe('Tutorials');
    for (const tutorial of tutorials) {
      expect(html).toContain(tutorial.title);
      expect(html).toContain(tutorial.promise);
      expect(html).toContain(`href="/help/tutorials/${tutorial.slug}"`);
    }
    expect(html).not.toContain('href="/pricing"');
  });

  it('generates a page and metadata for every tutorial slug', async () => {
    const params = await generateStaticParams();
    expect(params).toEqual(tutorials.map((tutorial) => ({ slug: tutorial.slug })));

    for (const tutorial of tutorials) {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: tutorial.slug }) });
      expect(String(metadata.title)).toContain(tutorial.title);
      expect(metadata.description).toBe(tutorial.promise);

      const html = render(await TutorialPage({ params: Promise.resolve({ slug: tutorial.slug }) }));
      expect(html).toContain(tutorial.title);
      expect(html).toContain(tutorial.promise);
      expect(html).toContain(tutorial.when);
      expect(html).toContain(`href="${tutorial.appHref}"`);
      expect(html).toContain('When you’d use this');
      for (const step of tutorial.steps) {
        expect(html).toContain(step.title);
      }
      expect(html).not.toContain('href="/pricing"');
    }
  });

  it('returns not found for an unknown tutorial', async () => {
    await expect(
      generateMetadata({ params: Promise.resolve({ slug: 'nope' }) })
    ).resolves.toEqual({ title: 'Tutorial not found' });
    await expect(TutorialPage({ params: Promise.resolve({ slug: 'nope' }) })).rejects.toThrow(
      'NEXT_NOT_FOUND'
    );
  });

  it('renders the contact page with the short form and no pricing links', () => {
    const html = render(<ContactPage />);
    expect(contactMetadata.title).toBe('Contact and feedback');
    expect(html).toContain('name="name"');
    expect(html).toContain('name="email"');
    expect(html).toContain('name="kind"');
    expect(html).toContain('name="message"');
    expect(html).toContain('Feedback');
    expect(html).toContain('Bug');
    expect(html).toContain('Idea');
    expect(html).toContain('support@dokkit.space');
    expect(html).not.toContain('href="/pricing"');
    expect(html).not.toMatch(/\$\d/);
  });

  it('renders the FAQ with the new answers and Help links', () => {
    const html = render(<FaqPage />);
    expect(html).toContain('Is there an Android app?');
    expect(html).toContain('Does Dokkit work offline?');
    expect(html).toContain('Who owns my data?');
    expect(html).toContain('How do I get help?');
    expect(html).toContain('href="/help/tutorials"');
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain('href="/pricing"');
    expect(html).not.toMatch(/\$\d/);
  });
});
