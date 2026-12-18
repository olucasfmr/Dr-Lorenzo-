type Ratio = "1/1" | "4/5" | "3/4" | "16/9";

const ratioClass: Record<Ratio, string> = {
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "16/9": "aspect-video",
};

export function Placeholder({
  label,
  ratio,
  className = "",
}: {
  label: string;
  ratio?: Ratio;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-blush via-nude to-rose ${ratio ? ratioClass[ratio] : ""} ${className}`}
    >
      <span className="px-3 text-center font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink">
        {label}
      </span>
    </div>
  );
}
