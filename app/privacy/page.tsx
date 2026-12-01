import React from 'react';
import { PublicShell } from '@/components/public/PublicShell';
import { BUSINESS_EMAIL } from '@/lib/seed/default-data';

export default function PrivacyPolicyPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-4xl px-6 py-16 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-[#0284C7]">Legal</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C]">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">Effective Date: November 2026</p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            1. Information We Collect
          </h2>
          <p>
            AQUA STUDIO collects only the information voluntarily submitted through our project inquiry form (name, business email, company name, project scope, budget, and timeline) and authentication profile details when accessing the Client Portal or Admin Dashboard.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            2. How Information Is Used
          </h2>
          <p>
            Submitted inquiry data is used strictly to evaluate project scope, prepare proposals, and manage active client engagements. Client Portal data is strictly isolated per authenticated account so no client can view another client&apos;s projects, messages, files, or invoices.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-semibold text-[#0B192C]">
            3. Data Protection & Contact
          </h2>
          <p>
            We enforce server-side credential isolation, role-based access rules, and verified authentication. For data export or deletion requests, contact{' '}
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
