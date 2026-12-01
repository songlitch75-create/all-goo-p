'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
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
} from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { AquaLogoMark } from '@/components/shared/BrandLogo';
import { ResilientImage } from '@/components/shared/ResilientImage';
import { fetchPublicServices } from '@/lib/services/firestore-service';
import { DEFAULT_SERVICES } from '@/lib/seed/default-data';
import type { ServiceOffering } from '@/types/agency';

const SERVICE_VISUALS = [
  { image: '/images/project_aqua_agency_1795429204489.jpg', icon: Layers },
  { image: '/images/studio_craft_workspace_1795429205136.jpg', icon: Globe },
  { image: '/images/project_north_fashion_1795429206515.jpg', icon: ShoppingCart },
  { image: '/images/hero_aqua_studio_1795429204370.jpg', icon: RefreshCw },
  { image: '/images/project_aquaria_resort_1795429205286.jpg', icon: Settings },
];

const WHY_CHOOSE_POINTS = [
  'Modern and custom architectural UI/UX design',
  'Clean, maintainable TypeScript & React engineering',
  'Verified responsiveness across all phone & desktop screens',
  'Ongoing maintenance and direct Client Portal updates',
  'Transparent deliverables and reliable launch timelines',
];

const WORK_PROCESS = [
  { step: '01', title: 'Discuss', detail: 'We understand your goals.', icon: MessageSquare },
  { step: '02', title: 'Plan', detail: 'We define the scope.', icon: ClipboardList },
  { step: '03', title: 'Design', detail: 'We craft clean UI systems.', icon: PenTool },
  { step: '04', title: 'Develop', detail: 'We build and integrate.', icon: Code2 },
  { step: '05', title: 'Launch', detail: 'We verify and deploy.', icon: Rocket },
];

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceOffering[]>(DEFAULT_SERVICES);

  useEffect(() => {
    void fetchPublicServices().then((res) => {
      setServices(res.filter((s) => s.isActive));
    });
  }, []);

  const platformMetrics = [
    { value: String(services.length || 5), label: 'Core Services', icon: Layers },
    { value: '3', label: 'Studio Packages', icon: LayoutGrid },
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

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-18 lg:pt-20 lg:pb-24">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#22D3EE]">Our Services</p>
            <h1
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Digital Solutions for Modern{' '}
              <span className="text-[#22D3EE]">Businesses.</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              Fast, scalable websites and online stores designed to attract customers and grow your business.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Request a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>View Pricing</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Offer — 3 + 2 Frosted Service Showcase Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-semibold text-[#0284C7]">Our Services</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
            What We Offer
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Complete web solutions tailored to build, modernize, and maintain your digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, idx) => {
            const visual = SERVICE_VISUALS[idx % SERVICE_VISUALS.length];
            const Icon = visual.icon;
            // First 3 cards span 2 columns each (3 across); remaining cards span 3 columns each (2 across on 5-item layout)
            const colSpanClass =
              services.length === 5 && idx >= 3 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <article
                key={service.id}
                id={service.slug}
                className={`${colSpanClass} aqua-glass-card group flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#06B6D4] scroll-mt-24`}
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden border-b border-sky-100 bg-sky-50">
                    <ResilientImage
                      src={visual.image}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <div className="shrink-0 rounded-xl bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200/70">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0B192C] leading-snug">
                          {service.title}
                        </h3>
                        <p className="font-mono text-xs text-[#0284C7]">
                          {service.deliveryEstimate || 'Custom Scope'}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-sky-100/80 pt-4">
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-[#0B192C]">Key Features</p>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {service.features.slice(0, 4).map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-[#0B192C]">Business Benefits</p>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {service.benefits.slice(0, 3).map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#06B6D4] shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-sky-100/80 bg-white/55 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-[180px] flex-1">
                    <p className="text-[11px] font-medium text-slate-500">Suitable For</p>
                    <p className="text-xs font-medium text-[#0B192C] leading-snug">
                      {service.suitableFor}
                    </p>
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#E0F7FA] px-4 py-2 text-xs font-semibold text-[#0284C7] hover:bg-[#06B6D4] hover:text-[#051426] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3. Why Choose AQUA STUDIO? + Our Work Process Unified Frosted Panel */}
        <div className="aqua-glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <AquaLogoMark className="w-14 h-14" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#0284C7]">Studio Standard</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  Why Choose Aqua Studio?
                </h2>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-slate-700">
              {WHY_CHOOSE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-sky-200/70 pt-8 lg:pt-0 lg:pl-10 space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0284C7]">Execution Workflow</p>
              <h3 className="font-display text-2xl font-semibold text-[#0B192C]">
                Our Work Process
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WORK_PROCESS.map((phase) => {
                const PhaseIcon = phase.icon;
                return (
                  <div
                    key={phase.step}
                    className="flex sm:flex-col items-start sm:items-center sm:text-center gap-3 sm:gap-2 rounded-2xl bg-white/80 border border-sky-100 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200">
                      <PhaseIcon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono text-xs font-semibold text-[#0B192C] tabular-nums">
                        {phase.step} {phase.title}
                      </p>
                      <p className="text-[11px] leading-relaxed text-slate-600">
                        {phase.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ocean Glass Metrics + Ready to Start CTA Banner */}
      <section className="relative overflow-hidden bg-[#051529] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src="/images/project_aquaria_resort_1795429205286.jpg"
            alt="Ocean horizon backdrop"
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051426]/70 via-[#072442]/70 to-[#051426]/92" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 space-y-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {platformMetrics.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#22D3EE]/35 bg-white/10 backdrop-blur-md p-5 sm:p-6 text-center space-y-2 shadow-lg"
                >
                  <StatIcon className="w-5 h-5 mx-auto text-[#22D3EE]" />
                  <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-200">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#22D3EE]/35 bg-gradient-to-r from-[#061B33]/92 via-[#0A3459]/88 to-[#0E5177]/85 backdrop-blur-lg p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Ready to Start Your Project?
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Let&apos;s turn your ideas into a fast, high-performing website engineered to help your business grow.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#051426] hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Request a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
