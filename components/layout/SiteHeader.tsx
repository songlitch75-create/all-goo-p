'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 backdrop-blur-lg ${
        scrolled
          ? 'border-b border-[#22D3EE]/35 bg-[#051223]/95 shadow-lg shadow-[#0284C7]/20'
          : 'border-b border-[#06B6D4]/20 bg-gradient-to-r from-[#071426]/92 via-[#0B1E38]/92 to-[#0D2A4A]/92'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 transition-all duration-200 ${
          scrolled ? 'py-2.5' : 'py-3'
        }`}
      >
        {/* Zone 1: Brand Emblem & Wordmark */}
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] rounded-md"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#22D3EE] ${
                  active
                    ? 'text-[#22D3EE] font-semibold underline decoration-[#22D3EE] decoration-2 underline-offset-8'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/portal"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#06B6D4] px-4 py-2 text-xs font-semibold text-[#071426] hover:bg-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
          >
            Client Portal
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-white hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#06B6D4]/20 bg-[#08172B] px-4 sm:px-6 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === item.href
                    ? 'bg-[#06B6D4]/15 text-[#22D3EE]'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-[#06B6D4] px-4 py-2.5 text-center text-sm font-semibold text-[#071426]"
            >
              Client Portal
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
