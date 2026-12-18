// Adaptado do bloco "FooterGlow" do Mvpblocks (mvpblocks.com).
// Mudanças: dados por props, paleta do site no lugar do rose/preto, vidro em
// Tailwind (sem styled-jsx), ícones de marca próprios, alvos de toque de 44px
// no celular e respiro inferior para o botão flutuante do WhatsApp.

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { ProcedureId } from "@/content/site";
import { cn } from "@/lib/utils";
import { SelectProcedureLink } from "./SelectProcedureLink";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  /** Abre a aba do procedimento em Especialidades. */
  procedure?: ProcedureId;
};

type FooterColumn = { title: string; links: FooterLink[] };

type FooterGlowProps = {
  brand: ReactNode;
  description: string;
  details: { icon: LucideIcon; text: string }[];
  socials: { label: string; href: string; icon: ReactNode }[];
  columns: FooterColumn[];
  legal: string;
  className?: string;
};

const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded text-[0.95rem] text-cream/75 transition-colors duration-200 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream sm:min-h-0";

const externalProps = { target: "_blank", rel: "noopener" } as const;

function FooterGlow({ brand, description, details, socials, columns, legal, className }: FooterGlowProps) {
  return (
    <footer className={cn("relative w-full overflow-hidden rounded-t-[2rem] bg-ink pb-28 pt-16 text-cream sm:pb-10", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute -top-32 left-1/4 size-72 rounded-full bg-rose/25 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 size-80 rounded-full bg-sand/30 blur-3xl" />
      </div>

      <div
        data-anim="reveal"
        className="relative mx-5 flex max-w-6xl flex-col items-center gap-10 rounded-2xl border border-cream/10 bg-[radial-gradient(circle,rgb(251_248_245/0.08)_0%,rgb(201_176_163/0.06)_60%,rgb(63_49_40/0.4)_100%)] px-6 py-10 backdrop-blur-sm md:flex-row md:items-start md:justify-between md:gap-12 lg:mx-auto lg:px-10"
      >
        <div className="flex flex-col items-center md:items-start">
          {brand}
          <p className="mt-5 max-w-xs text-center text-sm leading-relaxed text-cream/80 md:text-left">{description}</p>
          <ul className="mt-5 space-y-2 text-sm text-cream/75">
            {details.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center justify-center gap-2 md:justify-start">
                <Icon className="size-4 shrink-0 text-rose" strokeWidth={1.5} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <ul aria-label="Redes sociais" className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...externalProps}
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full text-rose ring-1 ring-cream/20 transition-colors duration-200 hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Rodapé" className="flex w-full flex-col gap-9 text-center md:w-auto md:flex-row md:justify-end md:text-left">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose">{col.title}</h2>
              <ul className="space-y-0 sm:space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.procedure ? (
                      <SelectProcedureLink id={l.procedure} className={linkClass}>
                        {l.label}
                      </SelectProcedureLink>
                    ) : (
                      <a href={l.href} {...(l.external ? externalProps : {})} className={linkClass}>
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="relative mt-10 px-5 text-center text-xs text-cream/70">{legal}</p>
    </footer>
  );
}

export { FooterGlow, type FooterGlowProps, type FooterColumn, type FooterLink };
export default FooterGlow;
