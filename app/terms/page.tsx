import React from 'react';
import { PublicShell } from '@/components/public/PublicShell';
import { BUSINESS_EMAIL } from '@/lib/seed/default-data';

export default function TermsOfServicePage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-4xl px-6 py-16 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-[#0284C7]">Legal</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C]">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500">Effective Date: November 2026</p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            1. Scope of Engagements
          </h2>
          <p>
            All website design, development, redesign, and maintenance engagements with AQUA STUDIO are governed by a written project proposal specifying deliverables, milestones, timeline estimates, and payment schedules.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            2. Intellectual Property & Concept Showcases
          </h2>
          <p>
            Upon final settlement of agreed project invoices, clients receive ownership of bespoke deliverables specified in their agreement. Concept showcases marked in our portfolio remain studio demonstration works.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            3. Client Portal Access & Contact
          </h2>
          <p>
            Client Portal accounts are provisioned for authorized stakeholders to review milestones, shared files, and billing records. Questions regarding these terms may be directed to{' '}
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="font-medium text-[#0284C7] hover:underline"
            >
              {BUSINESS_EMAIL}
            </a>
            .
          </p>
        </section>
      </article>
    </PublicShell>
  );
}
