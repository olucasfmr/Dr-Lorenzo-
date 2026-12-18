import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export function Testimonials() {
  const { testimonials } = site;
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="marble scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <h2 id="depoimentos-title" data-anim="reveal" className="text-center font-serif text-4xl font-semibold text-ink lg:text-5xl">
          {testimonials.title}
        </h2>
        <ul data-anim="stagger" className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.items.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl bg-white/90 p-8 shadow-soft ring-1 ring-cocoa/5">
                <div className="flex items-start justify-between">
                  <Icon name="quote" className="size-8 text-rose" />
                  <span className="rounded-full bg-blush px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-cocoa">Depoimento ilustrativo</span>
                </div>
                <blockquote className="mt-4 flex-1 font-serif text-xl italic leading-snug text-ink">“{t.text}”</blockquote>
                <figcaption className="mt-6 border-t border-cocoa/10 pt-4 text-sm">
                  <span className="font-semibold text-ink">{t.name}</span>
                  <span className="text-muted"> · {t.procedure}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Button href={whatsappLink(site.hero.ctaMessage)}>{site.hero.cta}</Button>
        </div>
      </div>
    </section>
  );
}
