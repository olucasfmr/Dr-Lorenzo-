import { site } from "@/content/site";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function Results() {
  const { results } = site;
  return (
    <section id="resultados" aria-labelledby="resultados-title" className="scroll-mt-20 bg-cream pb-36 pt-24 lg:pb-44 lg:pt-28">
      <div className="mx-auto max-w-7xl px-5 text-center lg:px-10">
        <h2 id="resultados-title" data-anim="reveal" className="font-serif text-4xl font-semibold text-ink lg:text-5xl">
          {results.title}
        </h2>
        <p data-anim="reveal" className="mt-3 text-[0.95rem] text-muted">{results.subtitle}</p>
      </div>
      <ul
        data-anim="stagger"
        className="mx-auto mt-12 grid max-w-sm gap-10 px-5 sm:max-w-6xl sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 lg:px-10"
      >
        {results.cases.map((c) => (
          <li key={c.label}>
            <BeforeAfterSlider before={c.before} after={c.after} label={`Comparar antes e depois: ${c.label}`} />
            <p className="mt-4 text-center font-serif text-lg font-semibold text-cocoa">{c.label}</p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-xl px-5 text-center text-xs leading-relaxed text-muted">{results.disclaimer}</p>
    </section>
  );
}
