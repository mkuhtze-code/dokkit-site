// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) =>
    React.createElement('a', { href, ...props }, children),
}));

import ContactForm from '@/components/site/ContactForm';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function fill(container: HTMLElement, values: { name?: string; email?: string; message?: string }) {
  if (values.name !== undefined) {
    fireEvent.change(container.querySelector('input[name="name"]')!, { target: { value: values.name } });
  }
  if (values.email !== undefined) {
    fireEvent.change(container.querySelector('input[name="email"]')!, { target: { value: values.email } });
  }
  if (values.message !== undefined) {
    fireEvent.change(container.querySelector('textarea[name="message"]')!, {
      target: { value: values.message },
    });
  }
}

describe('ContactForm', () => {
  it('shows plain errors and sends nothing when the form is empty', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactForm />);

    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText(/Add your name so we know/)).toBeTruthy();
    expect(screen.getByText(/Add an email so we can reply/)).toBeTruthy();
    expect(screen.getByText('Write a short message.')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('checks the email address before sending', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<ContactForm />);
    fill(container, { name: 'Sarah', email: 'sarah-at-example', message: 'The truck is fine.' });

    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText(/Check the email address/)).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('posts name, email, type and message to the app contact endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true, id: 'feedback-1' }),
    });
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<ContactForm />);

    fill(container, {
      name: 'Sarah B',
      email: 'sarah@example.co.nz',
      message: 'Capture did nothing when I tapped it on my phone.',
    });
    fireEvent.click(screen.getByLabelText('Bug'));
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/app/api/contact');
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(init.body)).toEqual({
      name: 'Sarah B',
      email: 'sarah@example.co.nz',
      subject: 'Bug report',
      message: 'Capture did nothing when I tapped it on my phone.',
      pageContext: 'dokkit.space/contact',
    });

    expect(await screen.findByText('Message sent.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Send another' })).toBeTruthy();
  });

  it('shows the server error in plain words and keeps the message', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({ error: 'Too many messages. Try again in a minute.' }),
    });
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<ContactForm />);
    fill(container, {
      name: 'Sarah B',
      email: 'sarah@example.co.nz',
      message: 'Let me put a job on the calendar in one tap.',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Too many messages. Try again in a minute.')).toBeTruthy();
    expect((container.querySelector('textarea[name="message"]') as HTMLTextAreaElement).value).toContain(
      'one tap'
    );
  });

  it('gives a plain fallback when the network fails', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('offline'));
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<ContactForm />);
    fill(container, {
      name: 'Sarah B',
      email: 'sarah@example.co.nz',
      message: 'This is a longer feedback message.',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText(/Could not send your message/)).toBeTruthy();
    expect(screen.queryByText('Message sent.')).toBeNull();
  });
});
