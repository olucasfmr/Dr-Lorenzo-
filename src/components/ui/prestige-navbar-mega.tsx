"use client";

// Adaptado de Prestige UI (prestigeui.com), MIT License.
// Fonte: https://github.com/vora-aryan/Prestige-UI/blob/main/components/prestigeui/navbar-mega.tsx
// Mudanças: logo centralizada, menus mega dos dois lados, paleta e tipografia do site,
// itens com ação ao selecionar, menu mobile com botão de agendamento e animações
// em GSAP (padrão do site) no lugar de motion.

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { ArrowUpRight, ChevronDown, Menu, X, type LucideIcon } from "lucide-react";

gsap.registerPlugin(useGSAP);

type MenuItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  /** Ação extra ao escolher o item (ex.: selecionar uma aba). */
  onSelect?: () => void;
};

type NavMenu = {
  label: string;
  items: MenuItem[];
  /** Coluna opcional de links simples ao lado dos itens. */
  aside?: { title: string; links: { label: string; href: string }[] };
};

type NavLink = { label: string; href: string };

type NavbarMegaProps = {
  brand: React.ReactNode;
  leftMenus?: NavMenu[];
  leftLinks?: NavLink[];
  rightMenus?: NavMenu[];
  rightLinks?: NavLink[];
  /** Botão de destaque exibido no fim do menu mobile. */
  ctaLabel?: string;
  ctaHref?: string;
  ctaIcon?: React.ReactNode;
  className?: string;
};

// Movimento: ease-out ao entrar, curva suave ao deslizar entre menus, saídas mais rápidas.
const EASE_OUT = "expo.out";
const EASE_EXIT = "power1.out";
const GLIDE_EASE = "power2.inOut";
const OPEN_DELAY = 80;
const CLOSE_DELAY = 160;

const SIZE_TRANSITION =
  "width 500ms cubic-bezier(0.65, 0, 0.35, 1), height 500ms cubic-bezier(0.65, 0, 0.35, 1)";

const linkClass =
  "relative inline-flex h-10 items-center gap-1 px-3 text-[0.82rem] font-medium tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa rounded-full";

// Mede o conteúdo para o painel animar largura e altura reais (sem distorcer texto).
function Measure({ onSize, children }: { onSize: (size: { width: number; height: number }) => void; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const report = () => onSize({ width: node.offsetWidth, height: node.offsetHeight });
    report();
    const observer = new ResizeObserver(report);
    observer.observe(node);
    return () => observer.disconnect();
  }, [onSize]);
  return (
    <div ref={ref} className="w-max">
      {children}
    </div>
  );
}

/** Abre e fecha o conteúdo animando a altura; desmonta ao terminar de fechar. */
function Collapse({ open, reduce, className, children }: { open: boolean; reduce: boolean; className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = React.useState(open);
  if (open && !rendered) setRendered(true);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (open) {
        gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: reduce ? 0 : 0.28, ease: EASE_OUT, overwrite: true });
      } else {
        gsap.to(el, { height: 0, opacity: 0, duration: reduce ? 0 : 0.2, ease: EASE_EXIT, overwrite: true, onComplete: () => setRendered(false) });
      }
    },
    { dependencies: [open, rendered] },
  );

  return rendered ? (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  ) : null;
}

function MenuPanel({ menu, onChoose }: { menu: NavMenu; onChoose: () => void }) {
  return (
    <div className="flex gap-2 p-2">
      <ul className={cn("grid gap-1", menu.items.length > 3 ? "w-[480px] grid-cols-2" : "w-[300px] grid-cols-1")}>
        {menu.items.map((item) => (
          <li key={item.title}>
            <a
              href={item.href}
              onClick={() => {
                item.onSelect?.();
                onChoose();
              }}
              className="group flex items-start gap-3 rounded-xl p-3 transition-colors duration-150 hover:bg-blush/70 focus-visible:bg-blush/70 focus-visible:outline-2 focus-visible:outline-cocoa"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-cocoa transition-colors duration-150 group-hover:bg-cocoa group-hover:text-cream">
                <item.icon className="size-[18px]" strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block font-serif text-lg font-semibold leading-tight text-ink">{item.title}</span>
                <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{item.description}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {menu.aside ? (
        <div className="w-44 border-l border-cocoa/10 py-3 pl-5 pr-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-sand">{menu.aside.title}</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {menu.aside.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={onChoose}
                  className="group inline-flex items-center gap-1 text-[0.88rem] text-ink/80 transition-colors duration-150 hover:text-cocoa focus-visible:underline focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5 text-sand opacity-0 transition-opacity duration-150 group-hover:opacity-100" strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Grupo de menus com um painel compartilhado que desliza até o gatilho ativo. */
function MegaGroup({
  menus,
  links,
  align,
  label,
}: {
  menus: NavMenu[];
  links: NavLink[];
  align: "left" | "right";
  label: string;
}) {
  const reduce = usePrefersReducedMotion();
  const [open, setOpen] = React.useState<number | null>(null);
  // Menu exibido: continua montado durante a animação de saída.
  const [shown, setShown] = React.useState<number | null>(null);
  if (open !== null && shown !== open) setShown(open);
  const prevOpen = React.useRef<number | null>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [offset, setOffset] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const [size, setSize] = React.useState<{ width: number; height: number } | null>(null);
  const handleSize = React.useCallback((next: { width: number; height: number }) => setSize(next), []);
  const navRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const triggerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const openTimer = React.useRef<number | undefined>(undefined);
  const closeTimer = React.useRef<number | undefined>(undefined);
  const openedByHover = React.useRef(false);
  const panelId = React.useId();

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };

  const show = (index: number) => {
    clearTimers();
    const trigger = triggerRefs.current[index];
    const nav = navRef.current;
    if (trigger && nav) {
      const t = trigger.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      // À direita, o painel se alinha pela borda direita do gatilho para não sair da tela.
      setOffset(align === "left" ? t.left - n.left : t.right - n.right);
    }
    if (open === null) setSize(null);
    setDirection(open === null ? 0 : Math.sign(index - open));
    setOpen(index);
  };

  const hoverTrigger = (event: React.PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    clearTimers();
    const hover = () => {
      openedByHover.current = true;
      show(index);
    };
    if (open !== null) hover();
    else openTimer.current = window.setTimeout(hover, OPEN_DELAY);
  };

  const pressTrigger = (index: number) => {
    const keepOpen = open === index && openedByHover.current;
    openedByHover.current = false;
    if (keepOpen) clearTimers();
    else if (open === index) setOpen(null);
    else show(index);
  };

  const scheduleClose = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  };

  React.useEffect(() => {
    if (open === null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  React.useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      triggerRefs.current[open]?.focus();
      setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  React.useEffect(() => clearTimers, []);

  // Painel compartilhado: entra, desliza até o gatilho ativo e sai mais rápido do que entra.
  useGSAP(
    () => {
      const panel = panelRef.current;
      const prev = prevOpen.current;
      prevOpen.current = open;
      if (!panel) return;
      const k = reduce ? 0 : 1;
      if (open !== null && prev === null) {
        gsap.fromTo(
          panel,
          { autoAlpha: 0, y: -4, scale: 0.98, x: offset },
          { autoAlpha: 1, y: 0, scale: 1, x: offset, duration: 0.28 * k, ease: EASE_OUT, overwrite: true },
        );
      } else if (open !== null && prev !== null && prev !== open) {
        gsap.to(panel, { x: offset, duration: 0.5 * k, ease: GLIDE_EASE, overwrite: "auto" });
        if (contentRef.current)
          gsap.fromTo(contentRef.current, { opacity: 0, x: direction * 6 }, { opacity: 1, x: 0, duration: 0.36 * k, delay: 0.08 * k, ease: EASE_OUT });
      } else if (open === null && prev !== null) {
        gsap.to(panel, { autoAlpha: 0, y: -4, scale: 0.98, duration: 0.16 * k, ease: EASE_EXIT, overwrite: true, onComplete: () => setShown(null) });
      }
    },
    { dependencies: [open, shown] },
  );

  const panelItems = () =>
    open === null ? [] : [...(panelRef.current?.querySelectorAll<HTMLElement>(`[data-menu="${open}"] :is(a[href], button)`) ?? [])];

  const triggerKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "Tab" || event.shiftKey || open !== index) return;
    const first = panelItems()[0];
    if (!first) return;
    event.preventDefault();
    first.focus();
  };

  const panelKey = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || open === null) return;
    const items = panelItems();
    const trigger = triggerRefs.current[open];
    if (!trigger || !items.length) return;
    if (event.shiftKey && document.activeElement === items[0]) {
      event.preventDefault();
      trigger.focus();
    } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
      const bar = [...(navRef.current?.querySelectorAll<HTMLElement>("nav :is(a[href], button)") ?? [])];
      const next = bar[bar.indexOf(trigger) + 1];
      if (!next) return;
      event.preventDefault();
      setOpen(null);
      next.focus();
    }
  };

  const activeMenu = shown === null ? null : menus[shown];

  return (
    <div
      ref={navRef}
      className={cn("relative hidden lg:flex", align === "right" && "justify-self-end")}
      onPointerLeave={scheduleClose}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(null);
      }}
    >
      <nav aria-label={label} className="flex items-center gap-1">
        {menus.map((menu, index) => {
          const isOpen = open === index;
          return (
            <button
              key={menu.label}
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              type="button"
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onPointerEnter={(event) => hoverTrigger(event, index)}
              onClick={() => pressTrigger(index)}
              onKeyDown={(event) => triggerKey(event, index)}
              className={cn(linkClass, "cursor-pointer", isOpen ? "text-cocoa" : "text-ink/80 hover:text-cocoa")}
            >
              {menu.label}
              <ChevronDown
                aria-hidden
                className={cn("size-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", isOpen && "rotate-180")}
                strokeWidth={1.75}
              />
            </button>
          );
        })}
        {links.map((link) => (
          <a key={link.label} href={link.href} onPointerEnter={scheduleClose} className={cn(linkClass, "text-ink/80 hover:text-cocoa")}>
            {link.label}
          </a>
        ))}
      </nav>

      {activeMenu ? (
        <div
          ref={panelRef}
          id={panelId}
          onPointerEnter={clearTimers}
          onKeyDown={panelKey}
          style={{ transformOrigin: align === "left" ? "top left" : "top right" }}
          className={cn("absolute top-full pt-3", align === "left" ? "left-0" : "right-0")}
        >
          <div
            style={{
              width: size ? size.width + 2 : undefined,
              height: size ? size.height + 2 : undefined,
              transition: reduce ? undefined : SIZE_TRANSITION,
            }}
            className="relative overflow-hidden rounded-2xl border border-cocoa/10 bg-cream shadow-soft"
          >
            <div ref={contentRef} key={activeMenu.label} data-menu={shown ?? undefined}>
              <Measure onSize={handleSize}>
                <MenuPanel menu={activeMenu} onChoose={() => setOpen(null)} />
              </Measure>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function NavbarMega({
  brand,
  leftMenus = [],
  leftLinks = [],
  rightMenus = [],
  rightLinks = [],
  ctaLabel,
  ctaHref,
  ctaIcon,
  className,
}: NavbarMegaProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<number | null>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const reduce = usePrefersReducedMotion();
  const allMenus = [...leftMenus, ...rightMenus];
  const allLinks = [...leftLinks, ...rightLinks];

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={cn("sticky top-0 z-40 w-full", className)}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <MegaGroup menus={leftMenus} links={leftLinks} align="left" label="Menu principal, esquerda" />
          {brand}
          <MegaGroup menus={rightMenus} links={rightLinks} align="right" label="Menu principal, direita" />

          <button
            ref={toggleRef}
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "menu-mobile" : undefined}
            onClick={() => setMobileOpen((value) => !value)}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-cocoa ring-1 ring-cocoa/20 transition-transform active:scale-[0.97] lg:hidden"
          >
            {mobileOpen ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>

        <Collapse open={mobileOpen} reduce={reduce} className="border-t border-cocoa/10 bg-cream lg:hidden">
          <nav id="menu-mobile" aria-label="Menu mobile">
              <div className="px-5 pb-6">
                {allMenus.map((menu, index) => {
                  const expanded = mobileSection === index;
                  return (
                    <div key={menu.label} className="border-b border-cocoa/10">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileSection(expanded ? null : index)}
                        className="flex min-h-11 w-full cursor-pointer items-center justify-between py-4 font-serif text-xl text-ink"
                      >
                        {menu.label}
                        <ChevronDown aria-hidden className={cn("size-4 text-muted transition-transform duration-200", expanded && "rotate-180")} strokeWidth={1.75} />
                      </button>
                      <Collapse open={expanded} reduce={reduce}>
                        <ul>
                            {menu.items.map((item) => (
                              <li key={item.title}>
                                <a
                                  href={item.href}
                                  onClick={() => {
                                    item.onSelect?.();
                                    closeMobile();
                                  }}
                                  className="flex min-h-11 items-center gap-3 py-2.5 text-[0.95rem] text-ink/85"
                                >
                                  <item.icon className="size-4 text-cocoa" strokeWidth={1.5} />
                                  {item.title}
                                </a>
                              </li>
                            ))}
                            {menu.aside?.links.map((link) => (
                              <li key={link.label}>
                                <a href={link.href} onClick={closeMobile} className="flex min-h-11 items-center gap-3 py-2.5 pl-7 text-[0.9rem] text-muted">
                                  {link.label}
                                </a>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden />
                        </ul>
                      </Collapse>
                    </div>
                  );
                })}
                {allLinks.map((link) => (
                  <a key={link.label} href={link.href} onClick={closeMobile} className="block border-b border-cocoa/10 py-4 font-serif text-xl text-ink">
                    {link.label}
                  </a>
                ))}
                {ctaLabel && ctaHref ? (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener"
                    onClick={closeMobile}
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-medium text-cream"
                  >
                    {ctaIcon}
                    {ctaLabel}
                  </a>
                ) : null}
              </div>
          </nav>
        </Collapse>
    </header>
  );
}

export { NavbarMega, type NavbarMegaProps, type NavMenu, type MenuItem, type NavLink };
export default NavbarMega;
