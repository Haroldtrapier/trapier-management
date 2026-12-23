'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { site } from '@/lib/site';

type Message = { role: 'user' | 'assistant'; content: string; mode?: 'ai' | 'guide' };

const destinations = new Map([
  ['/ai-maturity-assessment', 'AI readiness assessment'],
  ['/government-contracting', 'Government contracting'],
  ['/federal', 'Federal buyers'],
  ['/contact', 'Contact our team'],
  ['/ai-maturity-model', 'AI maturity model'],
  ['/roi-calculator', 'ROI calculator'],
  ['/about', 'About us'],
  ['/enterprise', 'Enterprise AI'],
  ['/products/sturgeon-ai', 'Sturgeon AI'],
  ['/products/govcon-command-center', 'GovCon Command Center'],
  ['/products/harpoon-ai', 'Harpoon AI'],
  ['/products/empire-build-lab', 'Empire Build Lab'],
  ['/contact?topic=assessment', 'Request a strategy session'],
  ['/contact?topic=capture-desk&source=capture-desk', 'Contact Capture Desk'],
  ['/contact?topic=teaming&source=federal', 'Discuss teaming'],
  ['/contact?topic=govcon&source=sturgeon', 'Request a walkthrough'],
]);

const questions = ['Which product fits my needs?', 'How can Capture Desk help?', 'What does my score mean?'];

// Never render model-generated HTML or link to arbitrary model-generated URLs.
function Reply({ text, close }: { text: string; close: () => void }) {
  return <>{text.split(/(?<!\S)(\/[a-z][a-z0-9/?=&-]*|[\w.+-]+@[\w-]+\.[a-z]+)(?=$|\s|[.,!;:](?=\s|$))/gi).map((part, i) => {
    const label = destinations.get(part);
    const style = 'font-semibold text-ink-accent underline underline-offset-4';
    if (label) return <Link key={i} href={part} className={style} onClick={close}>{label}</Link>;
    if (part === site.email) return <a key={i} href={`mailto:${site.email}`} className={style}>{part}</a>;
    return part;
  })}</>;
}

export default function MorganChatWidget() {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending]);

  async function send(question: string) {
    if (!question || pending) return;
    const history: Message[] = [...messages, { role: 'user', content: question }];
    setMessages(history);
    setPending(true);
    if (input.current) {
      if (input.current.value.trim() === question) input.current.value = '';
      input.current.focus();
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 14000);
    try {
      const response = await fetch('/api/morgan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-12).map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      const { mode, reply } = await response.json();
      if (typeof reply !== 'string' || !reply.trim()) throw new Error();
      setMessages([...history, { role: 'assistant', content: reply, mode: mode === 'ai' ? 'ai' : 'guide' }]);
    } catch {
      setMessages([...history, {
        role: 'assistant',
        mode: 'guide',
        content: `Chat is unavailable. Try /ai-maturity-assessment, /government-contracting or /federal. You can also email ${site.email}.`,
      }]);
    } finally {
      window.clearTimeout(timer);
      setPending(false);
    }
  }

  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-navy-700 bg-navy-900 text-gold-400 shadow-lg hover:bg-navy-800 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        aria-label="Open chat with Morgan"
        aria-haspopup="dialog"
      >
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="morgan-title"
        className="theme-dark fixed inset-auto bottom-3 right-3 m-0 h-[35rem] max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/40 open:flex sm:bottom-6 sm:right-6 sm:max-h-[calc(100dvh-3rem)]"
      >
        <header className="flex shrink-0 items-center justify-between border-b border-line-strong px-4 py-3">
          <div>
            <h2 id="morgan-title" className="title-2 text-ink-accent">Morgan</h2>
            <p className="caption-3 text-ink-secondary">Trapier Management site guide</p>
          </div>
          <button type="button" aria-label="Close chat" onClick={close} className="btn h-11 w-11 hover:bg-surface-raised">
            <Icon name="x" />
          </button>
        </header>
        <div ref={log} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          <p className="body-4 text-ink-secondary">Choose a page or ask about our services.</p>
          <nav className="my-3 grid grid-cols-2 gap-1" aria-label="Morgan quick links">
            {Array.from(destinations).slice(0, 4).map(([href, label]) => (
              <Link key={href} href={href} onClick={close} className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 text-sm font-semibold hover:bg-surface-raised">
                {label}<Icon name="arrow-right" className="h-4 w-4 shrink-0 text-ink-accent" />
              </Link>
            ))}
          </nav>
          {!messages.length && (
            <div className="space-y-1" aria-label="Suggested questions" role="group">
              {questions.map(question => (
                <button key={question} type="button" onClick={() => send(question)}
                  className="block min-h-10 rounded-xl border border-line-strong px-3 py-2 text-left text-sm text-ink-accent hover:bg-surface-raised">
                  {question}
                </button>
              ))}
            </div>
          )}
          <div role="log" aria-label="Conversation" className="space-y-4">
            {messages.map((message, i) => (
              <div key={i} className={message.role === 'user' ? 'ml-6 rounded-xl bg-navy-800 p-3' : 'mr-3'}>
                <p className="caption-3 mb-1 text-ink-muted">
                  {message.role === 'user' ? 'You' : message.mode === 'ai' ? 'Morgan AI' : 'Site guide'}
                </p>
                <p className="body-4 whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {message.role === 'user' ? message.content : <Reply text={message.content} close={close} />}
                </p>
              </div>
            ))}
          </div>
          <p role="status" className="body-4 mt-2 text-ink-muted">{pending && 'Looking up your question…'}</p>
        </div>
        <form onSubmit={event => { event.preventDefault(); void send(input.current?.value.trim() ?? ''); }} className="shrink-0 border-t border-line-strong p-3">
          <p id="morgan-notice" className="caption-3 mb-2 text-ink-secondary">
            AI may process messages. Leave out sensitive details.{' '}
            <Link href="/privacy" className="underline underline-offset-2" onClick={close}>Privacy</Link>
          </p>
          <div className="flex items-center gap-2">
            <input ref={input} aria-label="Ask Morgan a question" aria-describedby="morgan-notice" className="field min-w-0 flex-1" placeholder="Ask a question" maxLength={2000} autoComplete="off" required pattern=".*\S.*" />
            <button type="submit" aria-label="Send message" className="btn-md btn-primary h-11 w-11" disabled={pending}>
              <Icon name="send" className="h-5 w-5" />
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
