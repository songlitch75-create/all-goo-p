'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PublicShell } from '@/components/public/PublicShell';
import { PortfolioModal } from '@/components/public/PortfolioModal';
import { ResilientImage } from '@/components/shared/ResilientImage';
import { fetchPublicPortfolioItems } from '@/lib/services/firestore-service';
import { DEFAULT_PORTFOLIO_ITEMS } from '@/lib/seed/default-data';
import type { PortfolioItem } from '@/types/agency';

export default function ProjectsPage() {
  const [items, setItems] = useState<PortfolioItem[]>(DEFAULT_PORTFOLIO_ITEMS);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const [modalTab, setModalTab] = useState<'case-study' | 'live-preview'>('case-study');

  useEffect(() => {
    void fetchPublicPortfolioItems().then(setItems);
  }, []);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const visibleItems = useMemo(
    () =>
      categoryFilter === 'all'
        ? items
        : items.filter((item) => item.category === categoryFilter),
    [items, categoryFilter]
  );

  return (
    <PublicShell>
      <section className="relative overflow-hidden border-b border-[#06B6D4]/25 bg-gradient-to-r from-[#06162A] via-[#0B223F] to-[#0F3156] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#06B6D4]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
          <p className="text-xs font-medium text-[#22D3EE]">Portfolio Showcase</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-3xl">
            Selected builds and architectural concepts.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Explore our flagship platform alongside transparently labeled concept studies for fashion retail and coastal hospitality.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-1 w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#06B6D4] text-[#051426] font-semibold shadow-xs'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Projects' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="aqua-glass-card flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 hover:border-[#06B6D4]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                <ResilientImage
                  src={item.previewImage}
                  alt={item.name}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-500">
                    {item.category} · {item.isConcept ? 'Concept Project' : item.status}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#0B192C]">
                    {item.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <p className="pt-1 font-mono text-xs text-slate-500">
                    {item.technologies.join(' · ')}
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setModalTab('case-study');
                      setSelected(item);
                    }}
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-[#0B192C] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    Case Study
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalTab('live-preview');
                      setSelected(item);
                    }}
                    className="flex-1 rounded-lg bg-[#0284C7] px-3 py-2 text-xs font-medium text-white hover:bg-[#0369A1] transition-colors whitespace-nowrap"
                  >
                    Live Preview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PortfolioModal
        project={selected}
        initialTab={modalTab}
        onClose={() => setSelected(null)}
      />
    </PublicShell>
  );
}
