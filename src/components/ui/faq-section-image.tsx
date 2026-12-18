"use client";

// Adaptado do bloco "FAQ Section with Image" (21st.dev).
// Mudanças: paleta e tipografia do site, placeholders no lugar das fotos
// (a foto entra por cima quando `src` existir), sem estado de carregamento,
// contraste AA nas perguntas fechadas e alvos de toque de 44px.

import * as React from "react";
import { cn } from "@/lib/utils";
import { Placeholder } from "./Placeholder";

export type FaqItem = {
  question: string;
  answer: React.ReactNode;
  /** Descrição da imagem; vira o texto do placeholder enquanto não há foto. */
  image: string;
  src?: string;
};

type FaqSectionProps = {
  id?: string;
  title: string;
  items: FaqItem[];
  cta?: React.ReactNode;
  /** Pergunta aberta ao carregar; -1 começa tudo fechado. */
  defaultOpenIndex?: number;
  className?: string;
};

export function FaqSection({ id, title, items, cta, defaultOpenIndex = 0, className }: FaqSectionProps) {
  const baseId = React.useId();
  const titleId = `${baseId}-title`;
  const [openIndex, setOpenIndex] = React.useState(defaultOpenIndex);
  // A imagem da última pergunta aberta continua visível quando tudo fecha.
  const [shownIndex, setShownIndex] = React.useState(Math.max(defaultOpenIndex, 0));

  const toggle = (index: number) => {
    if (index === openIndex) return setOpenIndex(-1);
    setOpenIndex(index);
    setShownIndex(index);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[
      event.key
    ];
    if (target === undefined) return;
    event.preventDefault();
    document.getElementById(`${baseId}-trigger-${target}`)?.focus();
  };

  return (
    <section id={id} aria-labelledby={titleId} className={cn("scroll-mt-20 bg-cream py-24 lg:py-32", className)}>
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <h2 id={titleId} data-anim="reveal" className="font-serif text-4xl font-semibold text-ink lg:text-5xl">
          {title}
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 lg:mt-14 lg:gap-20">
          <div data-anim="reveal" className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-soft md:aspect-[4/5]">
            {items.map((item, index) => {
              const active = index === shownIndex;
              return (
                <div
                  key={item.image}
                  aria-hidden={!active}
                  className={cn(
                    "absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                  )}
                >
                  {active ? <Placeholder label={item.image} className="size-full" /> : <Placeholder label="" className="size-full" />}
                  {item.src && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.src} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-10">
            <ul data-anim="stagger" className="flex flex-col gap-1 md:pt-6">
              {items.map((item, index) => {
                const open = index === openIndex;
                const triggerId = `${baseId}-trigger-${index}`;
                const panelId = `${baseId}-panel-${index}`;
                return (
                  <li key={item.question} className="group relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-y-0 left-0 w-0.5 rounded-full transition-colors duration-300",
                        open ? "bg-cocoa" : "bg-transparent group-hover:bg-cocoa/25",
                      )}
                    />
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => toggle(index)}
                        onKeyDown={(event) => onKeyDown(event, index)}
                        className={cn(
                          "min-h-11 w-full rounded-sm py-3 pl-5 pr-2 text-left font-serif text-xl font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa lg:text-2xl",
                          open ? "text-ink" : "text-muted hover:text-cocoa",
                        )}
                      >
                        {item.question}
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      data-state={open ? "open" : "closed"}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                        open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-4 pl-5 pr-2 text-[0.95rem] leading-relaxed text-muted">{item.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {cta && <div className="pl-5">{cta}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
