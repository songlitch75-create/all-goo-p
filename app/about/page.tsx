'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Eye,
  FolderKanban,
  Layers,
  LayoutGrid,
  PenTool,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { ResilientImage } from '@/components/shared/ResilientImage';
import { fetchSiteContent } from '@/lib/services/firestore-service';
import { DEFAULT_SITE_CONTENT } from '@/lib/seed/default-data';
import type { SiteContent } from '@/types/agency';

const CORE_VALUES = [
  'Quality & Attention to Detail',
  'Transparency & Honest Communication',
  'Client Success & Long-Term Support',
  'Continuous Improvement & Modern Stack',
];

const STUDIO_HIGHLIGHTS = [
  { value: '5', label: 'Core Services', icon: Layers },
  { value: '3', label: 'Studio Packages', icon: LayoutGrid },
  { value: '17', label: 'Admin Modules', icon: ShieldCheck },
  { value: '8', label: 'Portal Views', icon: FolderKanban },
];

const STUDIO_PILLARS = [
  {
    title: 'Design Clarity',
    detail: 'Clean typography, coastal minimalism, and interfaces built around conversion.',
    icon: PenTool,
  },
  {
    title: 'Reliable Engineering',
    detail: 'Modular React & TypeScript built for speed, SEO, and long-term scale.',
    icon: Code2,
  },
  {
    title: 'Transparent Delivery',
    detail: 'Track milestones, shared files, and invoices directly inside your Client Portal.',
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    void fetchSiteContent().then(setContent);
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

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#22D3EE]">About Us</p>
            <h1
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Meet <span className="text-[#22D3EE]">Aqua Studio</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              Your design and engineering partner—turning ideas into fast, scalable websites built to grow your business.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/35 bg-[#051426]/45 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-[#22D3EE]" />
                <span>Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are Split Section — Rich Studio Story + Pillars */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 space-y-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] overflow-hidden rounded-3xl border border-sky-200/80 shadow-xl bg-sky-50">
              <ResilientImage
                src="/images/studio_craft_workspace_1795429205136.jpg"
                alt="AQUA STUDIO architectural design workspace"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0284C7]">Our Story</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B192C]">
                Who We Are
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {content.studioIntro}
              </p>
            </div>

            {/* 3 Concise Craft Pillars */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 pt-1">
              {STUDIO_PILLARS.map((pillar) => {
                const PillarIcon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white/80 border border-sky-100 p-4 space-y-1.5"
                  >
                    <PillarIcon className="w-4 h-4 text-[#0284C7]" />
                    <h3 className="font-display text-xs font-semibold text-[#0B192C]">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-slate-600">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-sky-200/70 pt-6">
              {STUDIO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="space-y-1">
                    <Icon className="w-5 h-5 text-[#0284C7]" />
                    <p className="font-display text-2xl font-semibold text-[#0B192C] tabular-nums">
                      {item.value}
                    </p>
                    <p className="text-xs text-slate-600 leading-tight">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Mission / Vision / Values Trio */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="aqua-glass-card rounded-2xl p-7 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#0B192C]">
              Our Mission
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">{content.mission}</p>
          </div>

          <div className="aqua-glass-card rounded-2xl p-7 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#0B192C]">
              Our Vision
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">{content.vision}</p>
          </div>

          <div className="aqua-glass-card rounded-2xl p-7 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] text-[#0284C7] ring-1 ring-sky-200">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#0B192C]">
              Our Values
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {CORE_VALUES.map((val) => (
                <li key={val} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. Coastal Panoramic Bottom CTA Banner */}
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
                Let&apos;s Build Something Great Together.
              </h2>
              <p className="text-sm text-slate-100 leading-relaxed">
                Share your goals and launch timeline—we will craft a clear digital roadmap for your brand.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#051426] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
