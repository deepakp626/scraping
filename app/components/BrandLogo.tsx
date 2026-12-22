
'use client';

import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showDomain?: boolean;
  iconOnly?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: {
    iconClass: 'w-9 h-9',
    titleClass: 'text-lg',
    domainClass: 'text-[10px]',
  },
  md: {
    iconClass: 'w-10 h-10',
    titleClass: 'text-xl',
    domainClass: 'text-[10px]',
  },
  lg: {
    iconClass: 'w-14 h-14',
    titleClass: 'text-2xl',
    domainClass: 'text-xs',
  },
};

/**
 * CompilePilot brand logo:
 * AI Robot + Orange C + Code Editor + Database.
 */
export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showDomain = true,
  iconOnly = false,
  className = '',
}: BrandLogoProps) {
  const cfg = sizeConfig[size];

  const isDark = variant === 'dark';

  const compileColor = isDark
    ? 'text-white'
    : 'text-slate-900';

  const pilotColor = isDark
    ? 'text-orange-400'
    : 'text-orange-600';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* New CompilePilot AI Robot Logo */}
      <div
        className={`${cfg.iconClass} relative shrink-0`}
      >
        <Image
          src="/brand/compilepilot-mark-transparent.png"
          alt="CompilePilot AI logo"
          fill
          sizes="56px"
          priority
          className="
            object-contain
            drop-shadow-[0_4px_12px_rgba(249,115,22,0.25)]
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </div>

      {/* Brand Name */}
      {!iconOnly && (
        <div className="flex flex-col">
          <span
            className={`
              font-bold
              leading-none
              tracking-tight
              ${cfg.titleClass}
              ${compileColor}
            `}
          >
            Compile
            <span className={pilotColor}>
              Pilot
            </span>
          </span>

          {showDomain && (
            <span
              className={`
                mt-1
                font-semibold
                tracking-wider
                ${cfg.domainClass}
                ${pilotColor}
              `}
            >
              compilepilot.com
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default BrandLogo;
