'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Gem,
  Headphones,
  Layers,
  Minus,
  RefreshCw,
  Rocket,
  Settings,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { ResilientImage } from '@/components/shared/ResilientImage';
import { fetchPublicPricingPlans } from '@/lib/services/firestore-service';
import { DEFAULT_PRICING_PLANS } from '@/lib/seed/default-data';
import type { PricingPlan } from '@/types/agency';

interface ComparisonRow {
  label: string;
  launch: string | boolean;
  grow: string | boolean;
  signature: string | boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Ideal For', launch: 'Startups & launches', grow: 'Growing businesses', signature: 'Custom web platforms' },
  { label: 'Page Scope', launch: '1–3 pages', grow: 'Up to 8 pages', signature: 'Unlimited bespoke scope' },
  { label: 'Mobile-First Responsive UI', launch: true, grow: true, signature: true },
  { label: 'Technical SEO & OpenGraph', launch: true, grow: true, signature: true },
  { label: 'Admin Content Management', launch: 'Core copy', grow: 'Full CMS & catalog', signature: '17-module agency suite' },
  { label: 'Client Portal & Role Auth', launch: false, grow: 'Optional add-on', signature: true },
  { label: 'n8n & Webhook Automation', launch: 'Contact hook', grow: true, signature: true },
  { label: 'Server-Side AI Assistant', launch: false, grow: 'Public visitor guide', signature: true },
  { label: 'Post-Launch Support', launch: '14 days', grow: '30 days priority', signature: '60 days dedicated' },
  { label: 'Estimated Delivery', launch: '2–3 Weeks', grow: '4–6 Weeks', signature: '6–10 Weeks' },
];

const SPECIAL_OFFERS = [
  {
    title: 'Landing Page Sprint',
    tag: 'Fast Launch Offer',
    summary: 'A single high-converting landing page built to validate products and capture leads fast.',
    timeline: '2–3 Weeks',
    href: '/contact?service=Landing+Page+Development',
    icon: Rocket,
  },
  {
    title: 'Strategic Website Redesign',
    tag: 'Modernization Offer',
    summary: 'Upgrade outdated visuals and slow mobile layouts into a crisp, fast digital flagship.',
    timeline: '3–6 Weeks',
    href: '/contact?service=Website+Redesign',
    icon: RefreshCw,
  },
  {
    title: 'Website Maintenance Care',
    tag: 'Ongoing Retainer',
    summary: 'Monthly security audits, dependency updates, speed checks, and iterative improvements.',
    timeline: 'Monthly',
    href: '/contact?service=Website+Maintenance',
    icon: Settings,
  },
];

const QUALITY_PILLARS = [
  {
    title: 'High Quality',
    detail: 'Modern, clean, conversion-focused craft.',
    icon: Zap,
  },
  {
    title: 'Secure & Reliable',
    detail: 'Strict input validation and access rules.',
    icon: ShieldCheck,
  },
  {
    title: 'Scalable',
    detail: 'Clean architecture ready for future phases.',
    icon: Layers,
  },
  {
    title: 'Ongoing Support',
    detail: 'Direct studio care after launch.',
    icon: Headphones,
  },
];

const PLAN_ICONS = [Rocket, TrendingUp, Gem];

function ComparisonCell({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-[#0284C7]">
        <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
        <span>Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1 text-slate-400">
        <Minus className="w-4 h-4 shrink-0" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return (
    <span className={highlight ? 'font-semibold text-[#0B192C]' : 'text-slate-600'}>
      {value}
    </span>
  );
}

export default function PricingPage() {
  const [plans, setPlans] = useState<PricingPlan[]>(DEFAULT_PRICING_PLANS);

  useEffect(() => {
    void fetchPublicPricingPlans().then((res) => {
      setPlans(res.filter((p) => p.isActive));
    });
  }, []);

  return (
    <PublicShell>
      {/* 1. Panoramic Coastal Hero */}
      <section className="relative overflow-hidden border-b border-[#22D3EE]/25 bg-[#051529] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src="/images/hero_aqua_studio_1795429204370.jpg"
            alt="AQUA STUDIO coastal workspace"
            priority
            sizes="100vw"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041326]/90 via-[#07213E]/70 to-[#0B345B]/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-18 lg:pt-20 lg:pb-24">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#22D3EE]">
              Pricing &amp; Offers
            </p>
            <h1
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Flexible Plans for Your{' '}
              <span className="text-[#22D3EE]">Digital Growth</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              Clear packages, transparent deliverables, and tailored offers—pick the exact tier that matches your launch stage.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/contact?package=Custom+Project"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Get a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#comparison"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/35 bg-[#051426]/45 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-[#22D3EE]" />
                <span>Compare Plans &amp; Offers</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Choose Your Plan — 3-Column Coastal Pricing Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-semibold text-[#0284C7]">Core Packages</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
            Choose Your Plan
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Structured tiers with fixed delivery scopes—configurable to fit startups, growing businesses, and custom platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3 items-stretch">
          {plans.map((plan, index) => {
            const Icon = PLAN_ICONS[index % PLAN_ICONS.length];
            const isHighlighted = plan.highlighted;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#06203E] via-[#09325A] to-[#061D36] text-white ring-2 ring-[#22D3EE]/75 shadow-2xl'
                    : 'aqua-glass-card text-[#0B192C]'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`shrink-0 rounded-2xl p-3 ${
                          isHighlighted
                            ? 'bg-[#06B6D4]/20 text-[#22D3EE] ring-1 ring-[#22D3EE]/40'
                            : 'bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight">
                          {plan.name}
                        </h3>
                        <p
                          className={`font-mono text-xs ${
                            isHighlighted ? 'text-[#22D3EE]' : 'text-[#0284C7]'
                          }`}
                        >
                          {isHighlighted
                            ? `Most Popular · ${plan.deliveryEstimate}`
                            : plan.deliveryEstimate}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {plan.audience}
                  </p>

                  <div className="pt-1 flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-4xl font-semibold tabular-nums">
                      ${plan.price.toLocaleString()}
                    </span>
                    <span
                      className={`text-xs ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      / {plan.billingType || 'project'} · {plan.currency}
                    </span>
                  </div>

                  <ul
                    className={`space-y-3 border-t pt-5 text-sm ${
                      isHighlighted
                        ? 'border-white/15 text-slate-100'
                        : 'border-sky-100 text-slate-600'
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlighted ? 'text-[#22D3EE]' : 'text-[#0284C7]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?package=${encodeURIComponent(plan.name)}`}
                  className={`mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    isHighlighted
                      ? 'bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105'
                      : 'border border-sky-300 bg-white/85 text-[#0B192C] hover:bg-[#0B192C] hover:text-white hover:border-[#0B192C]'
                  }`}
                >
                  <span>
                    {plan.name.toUpperCase() === 'SIGNATURE'
                      ? 'Get a Custom Quote'
                      : `Choose ${plan.name}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* 3. Package & Offers Comparison Matrix (#comparison) */}
        <div id="comparison" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0284C7]">Side-by-Side Comparison</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                Compare Plans &amp; Included Features
              </h2>
              <p className="text-sm text-slate-600">
                Compare exact deliverables, portal capabilities, and delivery timelines at a glance.
              </p>
            </div>
            <Link
              href="/contact?package=Custom+Project"
              className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
            >
              Need mixed features? Request custom scope &rarr;
            </Link>
          </div>

          <div className="aqua-glass-card overflow-x-auto rounded-3xl">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-sky-100 bg-sky-50/80">
                <tr>
                  <th className="px-5 py-4 font-display font-semibold text-[#0B192C]">
                    Capability
                  </th>
                  <th className="px-5 py-4 font-display font-semibold text-[#0B192C]">
                    LAUNCH
                    <span className="block font-mono text-xs font-normal text-slate-500 tabular-nums">
                      $1,800
                    </span>
                  </th>
                  <th className="px-5 py-4 font-display font-semibold text-[#0284C7] bg-[#E0F7FA]/45">
                    GROW
                    <span className="block font-mono text-xs font-normal text-[#0284C7] tabular-nums">
                      $3,800 · Popular
                    </span>
                  </th>
                  <th className="px-5 py-4 font-display font-semibold text-[#0B192C]">
                    SIGNATURE
                    <span className="block font-mono text-xs font-normal text-slate-500 tabular-nums">
                      $7,500
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-100/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-sky-50/35">
                    <td className="px-5 py-3.5 font-medium text-[#0B192C]">{row.label}</td>
                    <td className="px-5 py-3.5">
                      <ComparisonCell value={row.launch} />
                    </td>
                    <td className="px-5 py-3.5 bg-[#E0F7FA]/20">
                      <ComparisonCell value={row.grow} highlight />
                    </td>
                    <td className="px-5 py-3.5">
                      <ComparisonCell value={row.signature} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Specialized Studio Offers & Retainers */}
        <div className="space-y-6">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-[#0284C7]">Focused Offers</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C]">
              Specialized Studio Offers
            </h2>
            <p className="text-sm text-slate-600">
              Need a fast single-page launch, site modernization, or monthly care instead of a full build?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SPECIAL_OFFERS.map((offer) => {
              const Icon = offer.icon;
              return (
                <article
                  key={offer.title}
                  className="aqua-glass-card flex flex-col justify-between rounded-2xl p-6 space-y-5 hover:border-[#06B6D4] transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex rounded-xl bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#0284C7]">
                        {offer.tag} · {offer.timeline}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#0B192C]">
                      {offer.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {offer.summary}
                    </p>
                  </div>

                  <Link
                    href={offer.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]"
                  >
                    <span>Request Offer</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* 5. 4-Item Trust & Engineering Pillars Bar */}
        <div className="aqua-glass-card rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. Coastal Panoramic Bottom CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-[#22D3EE]/35 bg-[#051529] text-white shadow-2xl">
          <div className="absolute inset-0">
            <ResilientImage
              src="/images/project_aquaria_resort_1795429205286.jpg"
              alt="Coastal horizon"
              className="h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#051426]/65 via-[#072442]/85 to-[#05162B]/95" />
          </div>

          <div className="relative px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
                Not Sure Which Plan Fits You?
              </h2>
              <p className="text-sm text-slate-100 leading-relaxed">
                Tell us your goals and timeline—we will recommend the best package or prepare a tailored offer.
              </p>
            </div>
            <Link
              href="/contact?package=Custom+Project"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#051426] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
