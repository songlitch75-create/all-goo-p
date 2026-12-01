'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  const canOptimize =
    Boolean(src) && (src.startsWith('/') || src.startsWith('https://'));

  if (failed || !src || !canOptimize) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F9FF] via-[#E0F7FA] to-slate-100 text-[#0B192C] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-xl bg-[#0B192C]/5 border border-[#0284C7]/20 flex items-center justify-center mb-2">
          <span className="font-display text-xs font-semibold text-[#0284C7]">AQ</span>
        </div>
        <span className="text-xs font-medium text-slate-600">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      quality={76}
      sizes={sizes}
      priority={priority}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
