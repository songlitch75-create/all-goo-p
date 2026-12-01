import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AquaLogoMark, BrandLogo } from '@/components/shared/BrandLogo';
import { BUSINESS_EMAIL } from '@/lib/seed/default-data';

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#06B6D4]/25 bg-gradient-to-b from-[#061426] via-[#051020] to-[#030A15] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.18),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-xs">
              From Design to Digital Business. Digital design and web development studio serving founders and companies worldwide.
            </p>
            <p className="text-xs font-medium text-[#22D3EE]">
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="hover:text-white transition-colors"
              >
                {BUSINESS_EMAIL}
              </a>
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#22D3EE] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#22D3EE] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#22D3EE] transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">
              Company
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#22D3EE] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#22D3EE] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#22D3EE] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#22D3EE] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#22D3EE] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">
              Workspaces
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/portal" className="hover:text-[#22D3EE] transition-colors">
                  Client Portal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#22D3EE] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <Link href="/services#landing-page-development" className="hover:text-[#22D3EE] transition-colors">
                  Landing Pages
                </Link>
              </li>
              <li>
                <Link href="/services#e-commerce-website-design" className="hover:text-[#22D3EE] transition-colors">
                  E-commerce Websites
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-semibold text-white">
              Start a Build
            </h4>
            <p className="text-xs leading-relaxed text-slate-300/85">
              Share your scope and target launch timeline for a tailored studio proposal.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06B6D4] px-4 py-2 text-xs font-semibold text-[#051426] hover:bg-[#22D3EE] transition-colors whitespace-nowrap"
            >
              <span>Request Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AQUA STUDIO. All rights reserved.</p>
          <AquaLogoMark className="w-7 h-7" />
          <p>From Design to Digital Business.</p>
        </div>
      </div>
    </footer>
  );
}
