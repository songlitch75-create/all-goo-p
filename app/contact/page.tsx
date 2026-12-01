'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  FolderKanban,
  Globe,
  Headphones,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
  Users,
  Zap,
} from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { ResilientImage } from '@/components/shared/ResilientImage';
import { useAuth } from '@/components/providers/AuthProvider';
import { validateInquiryInput } from '@/lib/domain/agency-logic';
import {
  fetchPublicServices,
  submitPublicInquiry,
} from '@/lib/services/firestore-service';
import { BUSINESS_EMAIL, DEFAULT_SERVICES } from '@/lib/seed/default-data';

const BUDGET_OPTIONS = [
  'Under $2,000 (LAUNCH)',
  '$2,000 – $5,000 (GROW)',
  '$5,000 – $10,000 (SIGNATURE)',
  '$10,000+ (Custom Platform)',
];

const REASSURANCE_PILLARS = [
  {
    title: 'Prompt Reply',
    detail: 'Structured studio review within 1 business day.',
    icon: Zap,
  },
  {
    title: 'Project Confidentiality',
    detail: 'Your inquiry data and scope remain private.',
    icon: ShieldCheck,
  },
  {
    title: 'Direct Communication',
    detail: 'Collaborate transparently via Client Portal.',
    icon: Users,
  },
  {
    title: 'Ongoing Support',
    detail: 'Long-term maintenance options post-launch.',
    icon: Headphones,
  },
];

function ContactFormContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const [servicesList, setServicesList] = useState<string[]>(
    DEFAULT_SERVICES.map((s) => s.title)
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    () => searchParams.get('service') || 'Business Website Development'
  );
  const [budget, setBudget] = useState(() => {
    const pkg = (searchParams.get('package') || '').toUpperCase();
    if (pkg.includes('LAUNCH')) return 'Under $2,000 (LAUNCH)';
    if (pkg.includes('SIGNATURE')) return '$5,000 – $10,000 (SIGNATURE)';
    if (pkg.includes('CUSTOM')) return '$10,000+ (Custom Platform)';
    return '$2,000 – $5,000 (GROW)';
  });
  const [expectedDeadline, setExpectedDeadline] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [webhookStatus, setWebhookStatus] = useState<string | null>(null);

  useEffect(() => {
    void fetchPublicServices().then((res) => {
      if (res.length > 0) {
        setServicesList(res.map((s) => s.title));
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateInquiryInput({
      fullName,
      email,
      companyName,
      serviceRequired,
      budget,
      projectDescription,
      expectedDeadline,
    });

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const id = await submitPublicInquiry({
        fullName,
        email,
        companyName,
        serviceRequired,
        budget,
        projectDescription,
        expectedDeadline,
        submittedByUid: user?.uid,
      });

      // Dispatch optional n8n webhook notification (never claims active if unconfigured)
      try {
        const hookRes = await fetch('/api/n8n/trigger', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            workflow: 'new_inquiry',
            payload: {
              inquiryId: id,
              fullName: fullName.trim(),
              email: email.trim(),
              companyName: companyName.trim(),
              serviceRequired,
              budget,
              expectedDeadline,
            },
          }),
        });
        if (hookRes.ok) {
          const hookData = (await hookRes.json()) as {
            dispatched?: boolean;
            configured?: boolean;
            statusText?: string;
          };
          setWebhookStatus(
            hookData.configured
              ? hookData.statusText || 'Automation webhook triggered.'
              : 'Saved to studio database (n8n email/webhook automation not yet configured).'
          );
        }
      } catch {
        setWebhookStatus('Saved to studio database.');
      }

      setSubmittedId(id);
      setFullName('');
      setEmail('');
      setCompanyName('');
      setProjectDescription('');
      setExpectedDeadline('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit inquiry right now. Please try again or email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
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
            <p className="text-xs font-medium tracking-wide text-[#22D3EE]">Contact Us</p>
            <h1
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Let&apos;s Build Something Amazing{' '}
              <span className="text-[#22D3EE]">Together.</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              Share your goals, required service, and target launch date—our team reviews every brief within 1 business day.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#contact-form"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/25 hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Send a Message</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/portal"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <FolderKanban className="w-4 h-4 text-[#22D3EE]" />
                <span>Client Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Split Form & Other Ways to Reach Us */}
      <section
        id="contact-form"
        className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 space-y-12 scroll-mt-20"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Send Us a Message Form */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0284C7]">Get in Touch</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0B192C]">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600">
                Fill out the project brief below and we will review your requirements promptly.
              </p>
            </div>

            <div className="aqua-glass-card rounded-3xl p-5 sm:p-8">
              {submittedId ? (
                <div className="space-y-4 py-6" role="status">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B192C]">
                    Project Inquiry Received
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Your inquiry reference is{' '}
                    <span className="font-mono font-semibold text-[#0B192C] break-all">
                      {submittedId}
                    </span>
                    . Our team will review your requirements and respond via email.
                  </p>
                  {webhookStatus && (
                    <p className="text-xs text-slate-500">{webhookStatus}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-2 min-h-[44px] rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-medium text-[#0B192C] hover:bg-sky-50 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Mercer"
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                        />
                      </div>
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                        />
                      </div>
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-companyName"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Company Name
                      </label>
                      <div className="relative">
                        <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="contact-companyName"
                          name="companyName"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Optional"
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-serviceRequired"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Service Required *
                      </label>
                      <div className="relative">
                        <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <select
                          id="contact-serviceRequired"
                          name="serviceRequired"
                          value={serviceRequired}
                          onChange={(e) => setServiceRequired(e.target.value)}
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0284C7] focus:outline-none"
                        >
                          {servicesList.map((svc) => (
                            <option key={svc} value={svc}>
                              {svc}
                            </option>
                          ))}
                          {!servicesList.includes(serviceRequired) && (
                            <option value={serviceRequired}>{serviceRequired}</option>
                          )}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Estimated Budget *
                      </label>
                      <div className="relative">
                        <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <select
                          id="contact-budget"
                          name="budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0284C7] focus:outline-none"
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-expectedDeadline"
                        className="block text-xs font-medium text-[#0B192C] mb-1.5"
                      >
                        Expected Deadline
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="contact-expectedDeadline"
                          name="expectedDeadline"
                          type="date"
                          value={expectedDeadline}
                          onChange={(e) => setExpectedDeadline(e.target.value)}
                          className="w-full min-h-[44px] rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0284C7] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-projectDescription"
                      className="block text-xs font-medium text-[#0B192C] mb-1.5"
                    >
                      Project Description *
                    </label>
                    <div className="relative">
                      <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                      <textarea
                        id="contact-projectDescription"
                        name="projectDescription"
                        rows={5}
                        required
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="Describe your product, target audience, key pages, or integrations needed..."
                        className="w-full rounded-xl border border-sky-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                      />
                    </div>
                    {fieldErrors.projectDescription && (
                      <p className="mt-1 text-xs text-red-600">
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#051426] shadow-lg shadow-cyan-500/20 hover:brightness-105 disabled:opacity-60 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending Inquiry...' : 'Send Message'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Other Ways to Reach Us Glass Card */}
          <div className="lg:col-span-5">
            <div className="aqua-glass-card overflow-hidden rounded-3xl">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-sky-100 bg-sky-50">
                <ResilientImage
                  src="/images/studio_craft_workspace_1795429205136.jpg"
                  alt="AQUA STUDIO coastal office visual"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <h3 className="font-display text-xl font-semibold text-[#0B192C]">
                  Other Ways to Reach Us
                </h3>

                <div className="divide-y divide-sky-100">
                  <div className="flex items-start gap-3.5 pb-4">
                    <div className="shrink-0 rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B192C]">Direct Studio Email</p>
                      <a
                        href={`mailto:${BUSINESS_EMAIL}`}
                        className="text-sm text-[#0284C7] hover:underline break-all"
                      >
                        {BUSINESS_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <div className="shrink-0 rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B192C]">Client Portal</p>
                      <Link
                        href="/portal"
                        className="text-sm text-[#0284C7] hover:underline"
                      >
                        Message the studio on your active project
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <div className="shrink-0 rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B192C]">Studio Availability</p>
                      <p className="text-sm text-slate-600">
                        Remote Digital Studio · Worldwide Client Delivery
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4">
                    <div className="shrink-0 rounded-full bg-gradient-to-br from-[#E0F7FA] to-[#BAE6FD] p-2.5 text-[#0284C7] ring-1 ring-sky-200">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B192C]">Inquiry Review Window</p>
                      <p className="text-sm text-slate-600">
                        Responses within 1 business day
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. 4-Item Reassurance Bar */}
        <div className="aqua-glass-card rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REASSURANCE_PILLARS.map((item) => {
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
                Ready to Start Your Project?
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Explore our transparent starting tiers or send your requirements above for a structured technical proposal.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/pricing"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#051426] hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Explore Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 text-sm text-slate-500">
            Loading inquiry form...
          </div>
        }
      >
        <ContactFormContent />
      </Suspense>
    </PublicShell>
  );
}
