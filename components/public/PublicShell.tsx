'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

const AiAssistantWidget = dynamic(
  () =>
    import('@/components/shared/AiAssistantWidget').then(
      (mod) => mod.AiAssistantWidget
    ),
  { ssr: false }
);

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col aqua-canvas text-[#0B192C] overflow-x-clip">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <AiAssistantWidget />
    </div>
  );
}
