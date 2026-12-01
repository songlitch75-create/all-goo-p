'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Code2,
  FolderKanban,
  Globe,
  Layers,
  LayoutGrid,
  MessageSquare,
  PenTool,
  RefreshCw,
  Rocket,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Zap,
} from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { PortfolioModal } from '@/components/public/PortfolioModal';
import { ResilientImage } from '@/components/shared/ResilientImage';
import {
  fetchPublicPortfolioItems,
  fetchPublicPricingPlans,
  fetchPublicServices,
  fetchSiteContent,
} from '@/lib/services/firestore-service';
import {
  DEFAULT_PORTFOLIO_ITEMS,
  DEFAULT_PRICING_PLANS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONTENT,
} from '@/lib/seed/default-data';
import type {
  PortfolioItem,
  PricingPlan,
  ServiceOffering,
  SiteContent,
} from '@/types/agency';

const WORK_PROCESS = [
  {
    step: '01',
    title: 'Discuss',
    detail: 'Align on goals & vision.',
    icon: MessageSquare,
  },
  {
    step: '02',
    title: 'Plan',
    detail: 'Define scope & structure.',
    icon: ClipboardList,
  },
  {
    step: '03',
    title: 'Design',
    detail: 'Craft modern UI systems.',
    icon: PenTool,
  },
  {
    step: '04',
    title: 'Develop',
    detail: 'Engineer & integrate.',
    icon: Code2,
  },
  {
    step: '05',
    title: 'Launch',
    detail: 'Verify, deploy & support.',
    icon: Rocket,
  },
];

const WHY_WORK_POINTS = [
  {
    title: 'Modern Design',
    detail: 'Clean visual hierarchy and bespoke UI/UX craft.',
    icon: PenTool,
  },
  {
    title: 'Secure & Reliable',
    detail: 'Role-based access rules and validated workflows.',
    icon: ShieldCheck,
  },
  {
    title: 'Fast & Optimized',
    detail: 'Lightweight TypeScript engineering and SEO setup.',
    icon: Zap,
  },
  {
    title: 'Ongoing Support',
    detail: 'Direct Client Portal collaboration and updates.',
    icon: Settings,
  },
  {
    title: 'Responsive',
    detail: 'Verified layout parity from 320px phones to desktop.',
    icon: Smartphone,
  },
  {
    title: 'Transparent Scope',
    detail: 'Clear configurable tiers with zero hidden surprises.',
    icon: Layers,
  },
];

const SERVICE_VISUALS = [
  { image: '/images/project_aqua_agency_1795429204489.jpg', icon: Layers },
  { image: '/images/studio_craft_workspace_1795429205136.jpg', icon: Globe },
  { image: '/images/project_north_fashion_1795429206515.jpg', icon: ShoppingCart },
  { image: '/images/hero_aqua_studio_1795429204370.jpg', icon: RefreshCw },
  { image: '/images/project_aquaria_resort_1795429205286.jpg', icon: Settings },
];

function renderHeroHeadline(title: string) {
  const marker = 'Digital Business.';
  if (title.includes(marker)) {
    const prefix = title.slice(0, title.indexOf(marker));
    return (
      <>
        {prefix}
        <span className="text-[#22D3EE]">{marker}</span>
      </>
    );
  }
  return title;
}

export function HomeView() {
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [services, setServices] = useState<ServiceOffering[]>(DEFAULT_SERVICES);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(DEFAULT_PORTFOLIO_ITEMS);
  const [plans, setPlans] = useState<PricingPlan[]>(DEFAULT_PRICING_PLANS);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [modalTab, setModalTab] = useState<'case-study' | 'live-preview'>('case-study');

  useEffect(() => {
    void (async () => {
      const [contentRes, servicesRes, portfolioRes, plansRes] = await Promise.all([
        fetchSiteContent(),
        fetchPublicServices(),
        fetchPublicPortfolioItems(),
        fetchPublicPricingPlans(),
      ]);
      setSiteContent(contentRes);
      setServices(servicesRes.filter((s) => s.isActive));
      setPortfolio(portfolioRes);
      setPlans(plansRes.filter((p) => p.isActive));
    })();
  }, []);

  const platformMetrics = [
    { value: String(services.length || 5), label: 'Core Services', icon: Layers },
    { value: String(plans.length || 3), label: 'Studio Packages', icon: LayoutGrid },
    { value: '17', label: 'Admin Modules', icon: ShieldCheck },
    { value: '8', label: 'Client Portal Views', icon: FolderKanban },
  ];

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

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#22D3EE]">
                Digital Design & Web Development Studio
              </p>
              <h1
                className="font-display font-semibold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.85rem)', lineHeight: 1.08 }}
              >
                {renderHeroHeadline(siteContent.heroTitle)}
              </h1>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-200/95">
                {siteContent.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 sm:px-6 py-3 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-5 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <span>View Selected Work</span>
                </Link>
              </div>

              {/* 4 Honest Platform Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-white/15">
                {platformMetrics.map((m) => (
                  <div key={m.label} className="min-w-0">
                    <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums text-white">
                      {m.value}
                    </p>
                    <p className="text-xs text-slate-200/85 mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Floating Frosted About & Consultation Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl border border-[#22D3EE]/40 bg-[#05182E]/75 backdrop-blur-lg p-6 text-white shadow-2xl space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#22D3EE]">About Aqua Studio</p>
                  <h2 className="font-display text-lg font-semibold">
                    Crafted for Speed, Clarity &amp; Growth
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-100/95">
                    {siteContent.studioIntro}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
                  <Link
                    href="/about"
                    className="text-xs font-medium text-[#22D3EE] hover:underline whitespace-nowrap"
                  >
                    Our Story &amp; Values
                  </Link>
                  <Link
                    href="/contact"
                    aria-label="Get project advice"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#06B6D4] px-3.5 py-1.5 text-xs font-semibold text-[#051426] hover:bg-[#22D3EE] transition-colors whitespace-nowrap"
                  >
                    <span>Get Advice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Offer — 5-Card Horizontal Services Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0284C7]">Our Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
              What We <span className="text-[#0284C7]">Offer</span>
            </h2>
            <p className="max-w-xl text-sm text-slate-600">
              Professional web solutions to help your business grow online with modern, secure, and scalable digital systems.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => {
            const visual = SERVICE_VISUALS[index % SERVICE_VISUALS.length];
            const Icon = visual.icon;
            return (
              <article
                key={service.id}
                className="aqua-glass-card group flex flex-col justify-between rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#06B6D4]"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden border-b border-sky-100 bg-sky-50">
                    <ResilientImage
                      src={visual.image}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="inline-flex rounded-xl bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2 text-[#0284C7] ring-1 ring-sky-200/70">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#0B192C] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {service.shortDescription || service.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-slate-500">
                    {service.deliveryEstimate || 'Custom'}
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    aria-label={`Request ${service.title}`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E0F7FA] text-[#0284C7] hover:bg-[#06B6D4] hover:text-white transition-colors shrink-0"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Our Latest Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0284C7]">Featured Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
              Our Latest <span className="text-[#0284C7]">Projects</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap"
          >
            <span>View all projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolio.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="aqua-glass-card flex flex-col justify-between overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 hover:border-[#06B6D4]"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-sky-100 bg-sky-50">
                  <ResilientImage
                    src={item.previewImage}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <p className="text-xs text-[#0284C7] font-medium">
                    {item.category} · {item.isConcept ? 'Concept Showcase' : item.status}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0B192C]">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    {item.technologies.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-sky-100/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setModalTab('case-study');
                      setSelectedProject(item);
                    }}
                    className="text-xs font-medium text-[#0B192C] hover:text-[#0284C7] transition-colors whitespace-nowrap"
                  >
                    Case Study
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    /
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setModalTab('live-preview');
                      setSelectedProject(item);
                    }}
                    className="text-xs font-medium text-[#0284C7] hover:underline whitespace-nowrap"
                  >
                    Live Preview
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setModalTab('case-study');
                    setSelectedProject(item);
                  }}
                  aria-label={`Open ${item.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E0F7FA] text-[#0284C7] hover:bg-[#06B6D4] hover:text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Why Work With Aqua Studio + Tech Stack Visual */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0284C7]">Why Choose Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
                Why Work With Aqua Studio?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                We combine visual craft, clean TypeScript engineering, and transparent strategy to deliver digital platforms that make a lasting difference.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_WORK_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="flex items-start gap-3.5">
                    <div className="shrink-0 rounded-xl bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200/70">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-display text-sm font-semibold text-[#0B192C]">
                        {point.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">
                        {point.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aqua-glass-card rounded-3xl p-6 sm:p-8 space-y-5 bg-gradient-to-br from-white/90 via-[#F0F9FF]/90 to-[#E0F7FA]/80">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-sky-200/80">
                <ResilientImage
                  src="/images/studio_craft_workspace_1795429205136.jpg"
                  alt="Modern engineering stack at AQUA STUDIO"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { name: 'React', role: 'UI Systems' },
                  { name: 'TypeScript', role: 'Type Safety' },
                  { name: 'Tailwind CSS', role: 'Responsive Design' },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl bg-white/90 border border-sky-100 px-3.5 py-2.5 text-center"
                  >
                    <p className="font-display text-sm font-semibold text-[#0B192C]">
                      {tech.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{tech.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works (5-Step Frosted Strip) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 sm:pb-20 space-y-8">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold text-[#0284C7]">Our Process</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0B192C]">
            How It Works?
          </h2>
          <p className="text-sm text-slate-600">
            A clear, disciplined five-phase path from discovery to production launch.
          </p>
        </div>

        <div className="aqua-glass-card rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((phase) => {
              const PhaseIcon = phase.icon;
              return (
                <div
                  key={phase.step}
                  className="flex flex-col items-start sm:items-center sm:text-center space-y-2.5 rounded-2xl bg-white/70 border border-sky-100 p-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#06B6D4] to-[#0284C7] text-white shadow-sm">
                    <PhaseIcon className="w-5 h-5" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                    {phase.step} · {phase.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">{phase.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Transparent Pricing & Verified Engagement Standard */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 sm:pb-20 space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0284C7]">Transparent Packages</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0B192C]">
              Clear starting tiers for every stage
            </h2>
          </div>
          <Link
            href="/pricing#comparison"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7] hover:underline whitespace-nowrap"
          >
            <span>Compare plans &amp; offers</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-7 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-[#06203E] via-[#09325A] to-[#061D36] text-white ring-2 ring-[#22D3EE]/70 shadow-2xl'
                  : 'aqua-glass-card text-[#0B192C]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                  <span
                    className={`font-mono text-xs ${
                      plan.highlighted ? 'text-[#22D3EE]' : 'text-slate-500'
                    }`}
                  >
                    {plan.deliveryEstimate}
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    plan.highlighted ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {plan.audience}
                </p>
                <p className="font-display text-3xl font-semibold tabular-nums">
                  ${plan.price.toLocaleString()}
                  <span
                    className={`ml-1.5 text-xs font-normal ${
                      plan.highlighted ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {plan.currency}
                  </span>
                </p>
                <ul
                  className={`space-y-2.5 pt-2 text-sm ${
                    plan.highlighted ? 'text-slate-100' : 'text-slate-600'
                  }`}
                >
                  {plan.features.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-[#22D3EE]' : 'text-[#06B6D4]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/contact?package=${encodeURIComponent(plan.name)}`}
                className={`mt-8 block rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] text-[#051426] hover:brightness-105'
                    : 'bg-[#0B192C] text-white hover:bg-[#132844]'
                }`}
              >
                Select {plan.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Honest Client Feedback & Transparency Card */}
        <div className="aqua-glass-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 space-y-1.5">
            <p className="text-xs font-semibold text-[#0284C7]">
              Client Feedback & Transparency
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B192C]">
              Verified engagements only—zero fabricated reviews
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              AQUA STUDIO publishes testimonials strictly from verified completed client engagements with explicit permission. Concept projects are clearly labeled so prospective partners evaluate our craft honestly.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/projects"
              className="rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0B192C] hover:bg-sky-50 whitespace-nowrap"
            >
              View Concept Work
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Bottom Coastal Metrics & Ready to Start Banner */}
      <section className="relative overflow-hidden bg-[#051529] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src="/images/project_aquaria_resort_1795429205286.jpg"
            alt="Ocean horizon backdrop"
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051426]/70 via-[#072442]/70 to-[#051426]/92" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="rounded-3xl border border-[#22D3EE]/35 bg-gradient-to-r from-[#061B33]/92 via-[#0A3459]/88 to-[#0E5177]/85 backdrop-blur-lg p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center shadow-2xl">
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {platformMetrics.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center space-y-1.5"
                  >
                    <StatIcon className="w-4 h-4 mx-auto text-[#22D3EE]" />
                    <p className="font-display text-2xl font-semibold tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-slate-200 leading-tight">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6 flex flex-col sm:flex-row lg:items-center justify-between gap-5 lg:border-l border-white/15 lg:pl-8">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Ready to Start Your Project?
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Let&apos;s turn your ideas into a resilient, high-performing digital platform.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#051426] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PortfolioModal
        project={selectedProject}
        initialTab={modalTab}
        onClose={() => setSelectedProject(null)}
      />
    </PublicShell>
  );
}
