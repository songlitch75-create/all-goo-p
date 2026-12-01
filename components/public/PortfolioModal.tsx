'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import { ResilientImage } from '@/components/shared/ResilientImage';
import type { PortfolioItem } from '@/types/agency';

interface PortfolioModalProps {
  project: PortfolioItem | null;
  initialTab?: 'case-study' | 'live-preview';
  onClose: () => void;
}

export function PortfolioModal({
  project,
  initialTab = 'case-study',
  onClose,
}: PortfolioModalProps) {
  const [tab, setTab] = useState<'case-study' | 'live-preview'>(initialTab);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/55 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-100 bg-white/95 backdrop-blur-xs px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {project.category} · {project.isConcept ? 'Concept Showcase' : project.status}
            </p>
            <h2
              id="portfolio-modal-title"
              className="font-display text-lg font-semibold text-[#0B192C] truncate"
            >
              {project.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setTab('case-study')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'case-study'
                    ? 'bg-white text-[#0B192C] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                Case Study
              </button>
              <button
                type="button"
                onClick={() => setTab('live-preview')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'live-preview'
                    ? 'bg-white text-[#0B192C] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                Live Preview
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.name} details`}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-[#0B192C]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {tab === 'case-study' ? (
            <>
              <div className="h-60 sm:h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <ResilientImage
                  src={project.previewImage}
                  alt={project.name}
                  fallbackTitle={project.name}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                    01. Challenge
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {project.caseStudyChallenge || project.description}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                    02. Architecture & Design
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {project.caseStudySolution || project.description}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                    03. Outcome & Scope
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {project.caseStudyOutcome || 'Structured production architecture ready for scaling.'}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Stack: {project.technologies.join(' · ')}
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-medium text-white hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#F0F9FF]">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                  <span className="font-mono truncate">
                    preview://aquastudio.digital/{project.slug}
                  </span>
                  <span>{project.isConcept ? 'Interactive Concept Frame' : 'Live Platform'}</span>
                </div>

                {project.slug === 'north-fashion' ? (
                  <div className="p-6 sm:p-10 bg-stone-50 text-stone-900 space-y-6">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                      <span className="font-display text-lg font-semibold tracking-tight">NØRTH</span>
                      <span className="text-xs text-stone-500">Outerwear · Essentials · Journal</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="space-y-3">
                        <p className="text-xs text-stone-500">Autumn / Winter Concept</p>
                        <h3 className="font-display text-2xl font-semibold">
                          Technical Wool Parka Collection
                        </h3>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          Engineered weatherproof silhouettes with minimalist Nordic proportions and transparent material sourcing.
                        </p>
                        <Link
                          href="/contact?service=E-commerce+Website+Design"
                          className="inline-block rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-white"
                        >
                          Commission E-commerce Build
                        </Link>
                      </div>
                      <div className="aspect-[4/3] rounded-lg overflow-hidden border border-stone-200">
                        <ResilientImage src={project.previewImage} alt={project.name} />
                      </div>
                    </div>
                  </div>
                ) : project.slug === 'aquaria-resort' ? (
                  <div className="p-6 sm:p-10 bg-[#F0F9FF] text-[#0B192C] space-y-6">
                    <div className="flex items-center justify-between border-b border-sky-200/70 pb-4">
                      <span className="font-display text-lg font-semibold tracking-tight">AQUARIA</span>
                      <span className="text-xs text-slate-600">Suites · Dining · Sanctuary</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="space-y-3">
                        <p className="text-xs text-[#0284C7] font-medium">Hospitality Concept</p>
                        <h3 className="font-display text-2xl font-semibold">
                          Coastal Cliffside Suites & Retreat
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Unhurried architectural booking journey designed around natural horizon imagery and clear suite availability.
                        </p>
                        <Link
                          href="/contact?service=Business+Website+Development"
                          className="inline-block rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
                        >
                          Build Hospitality Experience
                        </Link>
                      </div>
                      <div className="aspect-[4/3] rounded-lg overflow-hidden border border-sky-200">
                        <ResilientImage src={project.previewImage} alt={project.name} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 sm:p-10 bg-white text-[#0B192C] space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                      <span className="font-display text-lg font-semibold">AQUA STUDIO 2.0</span>
                      <span className="text-xs text-slate-500">Live Platform Architecture</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="space-y-3">
                        <p className="text-sm text-slate-600 leading-relaxed">
                          You are currently navigating the live AQUA STUDIO 2.0 platform—featuring editable catalogs, the Client Portal, and the 17-module Admin Console.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <Link
                            href="/portal"
                            className="rounded-lg bg-[#0B192C] px-4 py-2 text-xs font-medium text-white"
                          >
                            Open Client Portal
                          </Link>
                          <Link
                            href="/admin"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-[#0B192C]"
                          >
                            Open Admin Console
                          </Link>
                        </div>
                      </div>
                      <div className="aspect-[4/3] rounded-lg overflow-hidden border border-slate-200">
                        <ResilientImage src={project.previewImage} alt={project.name} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
