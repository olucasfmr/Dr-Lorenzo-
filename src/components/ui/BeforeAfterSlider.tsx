"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Placeholder } from "./Placeholder";
import { Icon } from "./Icon";

const clamp = (v: number) => Math.min(100, Math.max(0, v));

export function BeforeAfterSlider({
  before,
  after,
  label,
  initial = 50,
}: {
  before: string;
  after: string;
  label: string;
  initial?: number;
}) {
  const [value, setValue] = useState(initial);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r && r.width) setValue(clamp(Math.round(((clientX - r.left) / r.width) * 100)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    fromPointer(e.clientX);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = { ArrowRight: value + 5, ArrowUp: value + 5, ArrowLeft: value - 5, ArrowDown: value - 5, PageUp: value + 20, PageDown: value - 20, Home: 0, End: 100 };
    if (e.key in next) {
      e.preventDefault();
      setValue(clamp(next[e.key]));
    }
  };

  return (
    <div
      ref={box}
      onPointerDown={onPointerDown}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onLostPointerCapture={() => (dragging.current = false)}
      className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl shadow-soft"
    >
      <Placeholder label={after} ratio="4/5" className="!items-end !justify-end p-6" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <Placeholder label={before} ratio="4/5" className="!items-end !justify-start p-6 !from-marble !via-blush !to-nude" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-cream/85 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cocoa">Antes</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-cocoa/85 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cream">Depois</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-cream" style={{ left: `${value}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}% antes`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-cocoa shadow-soft ring-1 ring-cocoa/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
        style={{ left: `${value}%` }}
      >
        <span className="flex">
          <Icon name="chevron-left" className="size-4" />
          <Icon name="chevron-right" className="-ml-1.5 size-4" />
        </span>
      </div>
    </div>
  );
}
