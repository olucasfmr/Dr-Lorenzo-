import type { ReactNode } from "react";
import { site, type ProcedureId } from "@/content/site";
import { brandIcons, type BrandIconId } from "@/components/ui/brandIcons";
import { SelectProcedureLink } from "@/components/ui/SelectProcedureLink";

export function ServiceCards() {
  return (
    <section aria-labelledby="destaques-title" className="relative z-10 -mt-32 px-5 md:-mt-12 lg:-mt-40 lg:px-10">
      <h2 id="destaques-title" className="sr-only">Destaques</h2>
      <ul data-anim="stagger" className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {site.serviceCards.map((c) => {
          const CardIcon = brandIcons[c.icon as BrandIconId];
          return (
          <li key={c.title}>
            <CardLink
              procedure={"procedure" in c ? c.procedure : undefined}
              href={c.href}
              className="group flex h-full flex-col items-center rounded-2xl bg-white px-6 py-8 text-center shadow-soft ring-1 ring-cocoa/5 transition-[translate,scale] duration-300 ease-press hover:-translate-y-1 active:scale-[0.98] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
            >
              <span className="grid size-12 place-items-center rounded-full bg-blush text-cocoa transition-colors duration-500 group-hover:bg-cocoa group-hover:text-cream">
                <CardIcon className="size-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{c.text}</p>
            </CardLink>
          </li>
          );
        })}
      </ul>
    </section>
  );
}

// Cards de procedimento abrem a aba certa em Especialidades; os demais são âncoras simples.
function CardLink({ procedure, href, className, children }: { procedure?: ProcedureId; href: string; className: string; children: ReactNode }) {
  if (procedure) return <SelectProcedureLink id={procedure} className={className}>{children}</SelectProcedureLink>;
  return <a href={href} className={className}>{children}</a>;
}
