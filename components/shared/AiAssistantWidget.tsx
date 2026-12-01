'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageSquare, Send, X } from 'lucide-react';
import { DEFAULT_PRICING_PLANS, DEFAULT_SERVICES } from '@/lib/seed/default-data';

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      content:
        'Hello. Ask about AQUA STUDIO services, compare LAUNCH, GROW, and SIGNATURE packages, or describe your website goals to get a scope recommendation.',
    },
  ]);

  const catalogSummary = [
    'Services: ' +
      DEFAULT_SERVICES.map((s) => `${s.title} (${s.deliveryEstimate})`).join('; '),
    'Packages: ' +
      DEFAULT_PRICING_PLANS.map(
        (p) => `${p.name} - $${p.price} ${p.currency} (${p.audience}, ${p.deliveryEstimate})`
      ).join('; '),
  ].join('\n');

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatTurn[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope: 'public',
          message: trimmed,
          history: nextMessages.slice(-6),
          catalogContext: catalogSummary,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Assistant is currently unavailable.');
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply! }]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not reach the assistant right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Studio Guide"
          aria-expanded={false}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-xl bg-[#0B192C] px-4 py-3 text-sm font-medium text-white shadow-lg hover:bg-[#132844] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4 text-[#06B6D4]" />
          <span>Studio Guide</span>
        </button>
      )}

      {open && (
        <aside
          aria-label="AQUA STUDIO Visitor Assistant"
          className="fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[#F0F9FF] px-5 py-3.5">
            <div className="min-w-0">
              <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                AQUA STUDIO Guide
              </h3>
              <p className="text-xs text-slate-600">
                Services, packages & project scoping
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/contact"
                className="text-xs font-medium text-[#0284C7] hover:underline whitespace-nowrap"
              >
                Project Form
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Studio Guide"
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-[#0B192C]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto p-4 space-y-3 bg-white">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-8 bg-[#0B192C] text-white'
                    : 'mr-6 bg-slate-50 border border-slate-200/80 text-slate-800'
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-6 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-500">
                Preparing response...
              </div>
            )}
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="border-t border-slate-100 p-3 flex items-center gap-2 bg-white"
          >
            <label htmlFor="public-ai-input" className="sr-only">
              Ask about services or pricing
            </label>
            <input
              id="public-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about LAUNCH, GROW, or your project..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="rounded-lg bg-[#0284C7] p-2.5 text-white hover:bg-[#0369A1] disabled:bg-slate-300 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
