export function PitchLineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 my-8 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[#087A42]/30" />
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
        <circle cx="14" cy="14" r="10" stroke="#242421" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="14" y1="2" x2="14" y2="26" stroke="#242421" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="14" cy="14" r="2" fill="#242421" fillOpacity="0.35" />
      </svg>
      <div className="h-px flex-1 bg-[#D62832]/30" />
    </div>
  );
}
