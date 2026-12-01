'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { fetchSiteContent } from '@/lib/services/firestore-service';
import { DEFAULT_SITE_CONTENT } from '@/lib/seed/default-data';
import type { FaqEntry } from '@/types/agency';

export default function FaqPage() {
  const [faqs, setFaqs] = useState<FaqEntry[]>(DEFAULT_SITE_CONTENT.faqs || []);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    void fetchSiteContent().then((res) => {
      if (res.faqs && res.faqs.length > 0) setFaqs(res.faqs);
    });
  }, []);

  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  const visibleFaqs =
    categoryFilter === 'All'
      ? faqs
      : faqs.filter((f) => f.category === categoryFilter);

  return (
    <PublicShell>
      <section className="relative overflow-hidden border-b border-[#06B6D4]/25 bg-gradient-to-r from-[#06162A] via-[#0B223F] to-[#0F3156] text-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <p className="text-xs font-medium text-[#22D3EE]">Frequently Asked Questions</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white">
            Clear answers on scope, pricing, and delivery.
          </h1>
          <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-white/10 border border-white/15 p-1 w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  setOpenIndex(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#06B6D4] text-[#051426] font-semibold shadow-xs'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14 space-y-4">
        {visibleFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="aqua-glass-card rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/70 transition-colors"
              >
                <div>
                  <p className="text-xs text-[#0284C7] font-medium mb-1">
                    {faq.category}
                  </p>
                  <h2 className="font-display text-base font-semibold text-[#0B192C]">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}

        <div className="pt-8 text-center">
          <p className="text-sm text-slate-600">
            Have a specific technical question?{' '}
            <Link href="/contact" className="font-medium text-[#0284C7] hover:underline">
              Send us a project inquiry
            </Link>
            .
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
