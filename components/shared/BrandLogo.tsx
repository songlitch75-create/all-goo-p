import React from 'react';
import Image from 'next/image';

const LOGO_SRC = '/assets/aistudio/Minimalist_Aqua_Studio_Wave_Logo_336c0cdd.png';

interface BrandMarkProps {
  className?: string;
}

export function AquaLogoMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#06B6D4]/40 shadow-xs ${className}`}
    >
      <Image
        src={LOGO_SRC}
        alt="AQUA STUDIO Wave Logo"
        width={80}
        height={80}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover scale-105"
        priority
      />
    </span>
  );
}

export function BrandLogo({
  showMark = true,
  variant = 'light',
}: {
  showMark?: boolean;
  variant?: 'light' | 'dark';
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {showMark && <AquaLogoMark className="w-9 h-9" />}
      <span
        className={`font-display text-base font-semibold tracking-tight ${
          variant === 'dark' ? 'text-white' : 'text-[#0B192C]'
        }`}
      >
        AQUA{' '}
        <span className={variant === 'dark' ? 'text-[#22D3EE]' : 'text-[#0284C7]'}>
          STUDIO
        </span>
      </span>
    </span>
  );
}

