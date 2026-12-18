"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({
  label,
  items,
  selectEvent,
}: {
  label: string;
  items: { id: string; label: string; content: ReactNode }[];
  /** Nome de um CustomEvent global (detail = id da aba) que seleciona a aba. */
  selectEvent?: string;
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  useEffect(() => {
    if (!selectEvent) return;
    const onSelect = (e: Event) => {
      const i = items.findIndex((t) => t.id === (e as CustomEvent<string>).detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(selectEvent, onSelect);
    return () => window.removeEventListener(selectEvent, onSelect);
  }, [selectEvent, items]);

  const select = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: items.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key]);
    }
  };

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap justify-center gap-3">
        {items.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-md px-7 py-2.5 font-serif text-base font-semibold transition-[color,background-color,scale] duration-200 ease-press active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa ${
                selected ? "bg-rose text-ink" : "bg-white text-ink/80 ring-1 ring-cocoa/10 hover:bg-blush"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {items.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
