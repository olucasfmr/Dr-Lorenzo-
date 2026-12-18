import { site, SELECT_PROCEDURE_EVENT, type Procedure } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { ProcedureMorphCard } from "@/components/ui/procedure-morph-card";

const bookMessage = (name: string) => `Olá! Gostaria de agendar uma avaliação de ${name}.`;

function ProcedurePanel({ p }: { p: Procedure }) {
  return (
    <div className="space-y-6">
      <ProcedureMorphCard
        title={p.name}
        tagline={p.tagline}
        description={p.description}
        indications={p.indications}
        stats={[
          { value: p.stats.session, label: "Sessão" },
          { value: p.stats.recovery, label: "Recuperação" },
          { value: p.stats.result, label: "Resultado" },
          { value: String(p.areas.length), label: "Áreas tratadas", restOnly: true },
        ]}
        scenes={[{ label: p.image }, ...p.areas.map((a) => ({ label: a.image }))]}
        ctaLabel={`Agendar ${p.name}`}
        ctaHref={whatsappLink(bookMessage(p.name))}
        className="h-[640px] md:h-[580px]"
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {p.areas.map((a) => (
          <li key={a.title} className="flex flex-col items-center rounded-2xl bg-white/90 px-6 pb-8 pt-8 text-center shadow-soft ring-1 ring-cocoa/5">
            <Placeholder label={a.image} ratio="1/1" className="w-28 rounded-full ring-4 ring-cream" />
            <h4 className="mt-5 font-serif text-xl font-semibold text-ink">{a.title}</h4>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{a.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Specialties() {
  return (
    <section id="especialidades" aria-labelledby="especialidades-title" className="marble relative scroll-mt-20 pb-24 pt-20 lg:pb-32">
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-20 w-full fill-cream lg:h-28">
        <path d="M0 0h1440v40C1200 110 960 120 720 120S240 110 0 40Z" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5 pt-10 lg:px-10">
        <header className="text-center">
          <h2 id="especialidades-title" data-anim="reveal" className="font-serif text-4xl font-semibold text-ink lg:text-5xl">
            {site.specialties.title}
          </h2>
          <p data-anim="reveal" className="mt-3 text-[0.95rem] text-muted">{site.specialties.subtitle}</p>
        </header>
        <div className="mt-10">
          <Tabs
            label="Procedimentos"
            selectEvent={SELECT_PROCEDURE_EVENT}
            items={site.procedures.map((p) => ({ id: p.id, label: p.name, content: <ProcedurePanel p={p} /> }))}
          />
        </div>
        <div className="mt-14 flex justify-center">
          <Button href={whatsappLink(site.hero.ctaMessage)} variant="ghost">Agendar consulta</Button>
        </div>
      </div>
    </section>
  );
}
