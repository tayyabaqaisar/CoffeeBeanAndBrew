export default function BrandLogo({ variant = 'light', size = 'md' }) {
  const isLight = variant === 'light';
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div
        className={`${dim} rounded-2xl flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:rotate-6 ${
          isLight
            ? 'bg-gradient-to-br from-[#3E2723] to-[#2B1810] text-[#F9E79F] border border-[#E5B84B]/45'
            : 'bg-gradient-to-br from-[#FFF9DB] to-[#F2D06B] text-[#2B1810] border border-[#FFF9DB]/60'
        }`}
      >
        <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none" aria-hidden="true">
          <ellipse
            cx="32"
            cy="32"
            rx="14.5"
            ry="20"
            transform="rotate(-24 32 32)"
            fill="currentColor"
          />
          <path
            d="M25.5 14.5C29.5 23 27 31 32 34C37 37 34.5 44.5 38.5 50.5"
            stroke="#2B1810"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif font-bold tracking-tight text-base sm:text-lg ${
            isLight ? 'text-[#2B1810]' : 'text-[#FFF9DB]'
          }`}
        >
          Coffee Bean &amp; Brew
        </span>
        <span
          className={`font-serif italic text-[11px] font-semibold tracking-[0.06em] ${
            isLight ? 'text-[#8B5E3C]' : 'text-[#F9E79F]'
          }`}
        >
          by Tayyaba
        </span>
      </div>
    </div>
  );
}
