import React from 'react';

export const BrandPlaque: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ size = 'md', className = '' }) => {
  if (size === 'lg') {
    return (
      <div
        className={`group relative inline-flex items-center gap-3 select-none ${className}`}
        aria-label="OBJECT // 00"
      >
        <div className="relative h-16 w-[256px] overflow-hidden border border-[#3E3E3E] bg-[#0B0B0B] transition-colors duration-300 group-hover:border-[#787878]">
          <img
            src="/images/brand-logo-plaque-tight.jpg"
            alt="OBJECT // 00 Engraved Blackened Steel Plaque"
            className="h-full w-full object-cover brightness-125 contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
        <div className="hidden sm:flex h-16 w-12 flex-col items-center justify-center border border-[#3E3E3E] bg-[#111111] font-tech-mono text-xs tracking-[0.2em] text-[#E5E5E5]">
          <span>00</span>
          <span className="mt-1 h-px w-4 bg-[#3E3E3E]" />
          <span className="mt-1 text-[8px] text-[#7D7D7D]">LAB</span>
        </div>
      </div>
    );
  }

  const plateDims =
    size === 'sm' ? 'h-8 px-3.5 min-w-[144px]' : 'h-10 px-4 min-w-[168px]';
  const badgeDims = size === 'sm' ? 'h-8 w-8 text-[10px]' : 'h-10 w-9 text-[10px]';

  return (
    <div
      className={`group relative inline-flex items-center gap-2 select-none ${className}`}
      aria-label="OBJECT // 00"
    >
      {/* Distressed metallic texture backdrop + razor-sharp laser-etched typography for 100% legibility */}
      <div
        className={`relative flex items-center justify-center overflow-hidden border border-[#3D3D3D] bg-[#121212] transition-colors duration-300 group-hover:border-[#888888] ${plateDims}`}
      >
        <img
          src="/images/brand-logo-plaque-tight.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 brightness-125 contrast-125 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/40" />
        {/* Tiny corner architectural rivets */}
        <span className="pointer-events-none absolute left-1 top-1 h-[2px] w-[2px] bg-[#666666]" />
        <span className="pointer-events-none absolute right-1 top-1 h-[2px] w-[2px] bg-[#666666]" />
        <span className="pointer-events-none absolute bottom-1 left-1 h-[2px] w-[2px] bg-[#666666]" />
        <span className="pointer-events-none absolute bottom-1 right-1 h-[2px] w-[2px] bg-[#666666]" />

        <span
          className={`relative z-10 font-editorial font-semibold tracking-[0.22em] text-[#F2F2F2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] ${
            size === 'sm' ? 'text-[12px]' : 'text-[13px]'
          }`}
        >
          OBJECT <span className="text-[#8F8F8F]">//</span> 00
        </span>
      </div>

      {/* Square monogram stamp (Isaac Sellam plaque + monogram pairing) */}
      <div
        className={`hidden sm:flex items-center justify-center border border-[#3D3D3D] bg-[#0D0D0D] font-tech-mono tracking-[0.16em] text-[#CFCFCF] transition-colors duration-300 group-hover:border-[#888888] group-hover:text-white ${badgeDims}`}
      >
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
