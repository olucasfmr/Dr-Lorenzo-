export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#inicio" aria-label="Dr. Lorenzo Zachariades, início" className={`flex items-center gap-2.5 rounded-sm text-cocoa active:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-11 shrink-0" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M24 2.5 45.5 24 24 45.5 2.5 24Z" />
        <path d="M24 7 41 24 24 41 7 24Z" strokeOpacity={0.45} />
        <path d="M15.5 15v17h7.5" strokeWidth={1.3} />
        <path d="M25 15h8.5L24.5 32h9" strokeWidth={1.3} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] font-semibold tracking-wide">Lorenzo Zachariades</span>
        <span className="mt-1 font-serif text-[0.7rem] italic tracking-[0.18em]">Harmonização Facial</span>
      </span>
    </a>
  );
}
