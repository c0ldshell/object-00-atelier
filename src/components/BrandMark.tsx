import React from 'react';

export const BrandPlaque: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ size = 'md', className = '' }) => {
  const dims =
    size === 'sm'
      ? 'h-8 w-[124px]'
      : size === 'lg'
        ? 'h-16 w-[256px]'
        : 'h-10 w-[164px]';

  return (
    <div
      className={`group relative inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="OBJECT // 00"
    >
      <div
        className={`relative overflow-hidden border border-[#343434] bg-[#0B0B0B] transition-colors duration-300 group-hover:border-[#6A6A6A] ${dims}`}
      >
        <img
          src="/images/brand-logo-plaque-tight.jpg"
          alt="OBJECT // 00 Engraved Steel Plaque"
          className="h-full w-full object-cover contrast-110 brightness-95 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/5" />
      </div>
      <div className="hidden sm:flex h-8 w-8 items-center justify-center border border-[#343434] bg-[#111111] font-tech-mono text-[10px] tracking-[0.18em] text-[#CFCFCF] transition-colors group-hover:border-[#6A6A6A] group-hover:text-white">
        00
      </div>
    </div>
  );
};

export const BrandWordmarkSVG: React.FC<{ className?: string }> = ({ className = 'h-5' }) => (
  <svg
    viewBox="0 0 260 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="OBJECT // 00"
  >
    <text
      x="0"
      y="21"
      fill="currentColor"
      fontFamily="Saira, Jura, sans-serif"
      fontWeight="600"
      fontSize="20"
      letterSpacing="5.5"
    >
      OBJECT // 00
    </text>
  </svg>
);
