import { site } from "@/content/site";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { about, doctor } = site;
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="scroll-mt-20 bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10">
        <div data-anim="portrait" className="relative mx-auto w-full max-w-lg lg:max-w-2xl">
          <Image src={about.photo} alt={about.image} width={1131} height={1391} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
        </div>
        <div>
          <p data-anim="reveal" className="text-xs font-semibold uppercase tracking-[0.28em] text-sand">{about.eyebrow}</p>
          <h2 id="sobre-title" data-anim="reveal" className="mt-3 font-serif text-4xl font-semibold text-ink lg:text-5xl">{about.title}</h2>
          {about.text.map((t) => (
            <p key={t} data-anim="reveal" className="mt-5 text-[0.95rem] leading-relaxed text-ink/75">{t}</p>
          ))}
          <ul data-anim="stagger" className="mt-8 space-y-3">
            {about.credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 text-[0.92rem] text-ink">
                <span className="grid size-8 place-items-center rounded-full bg-blush text-cocoa">
                  <Icon name="check" className="size-4" />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted">{doctor.registry}</p>
        </div>
      </div>
    </section>
  );
}
