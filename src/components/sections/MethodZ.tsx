import { site } from "@/content/site";

export function MethodZ() {
  const { method } = site;
  return (
    <section id="metodo-z" aria-labelledby="metodo-title" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-cream lg:py-32">
      <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute -right-24 top-1/2 size-[34rem] -translate-y-1/2 text-cream/[0.05]" fill="none" stroke="currentColor" strokeWidth={0.4}>
        <path d="M24 2.5 45.5 24 24 45.5 2.5 24Z" />
        <path d="M17 17h14L17 31h14" />
      </svg>
      <div data-method-pin className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <div className="max-w-xl">
          <p data-anim="reveal" className="text-xs font-semibold uppercase tracking-[0.28em] text-blush">{method.eyebrow}</p>
          <h2 id="metodo-title" data-anim="reveal" className="mt-3 font-serif text-5xl font-semibold lg:text-6xl">{method.title}</h2>
          <p data-anim="reveal" className="mt-5 text-[0.95rem] leading-relaxed text-cream/80">{method.text}</p>
        </div>
        <ol data-anim="steps" className="mt-16 grid border-t border-cream/15 sm:grid-cols-2 lg:grid-cols-4">
          {method.steps.map((s, i) => (
            <li key={s.title} data-step className="border-b border-cream/15 p-8 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:p-10 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0">
              <span className="font-serif text-6xl font-semibold italic text-rose">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-serif text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-cream/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
