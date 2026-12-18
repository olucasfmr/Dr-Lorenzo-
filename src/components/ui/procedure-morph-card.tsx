"use client";

/**
 * Card de procedimento com duas faces, adaptado do "Reading Morph Card"
 * (21st.dev). Em repouso: imagem escura em tela cheia, nome e chamada no topo,
 * botão de agendar translúcido e números embaixo. Ao passar o mouse, focar
 * pelo teclado ou tocar, o card clareia: a imagem vira um quadro com carrossel,
 * o nome desce e cresce, o botão vira sólido e a descrição aparece.
 *
 * Como funciona: as duas faces existem no DOM como layouts invisíveis
 * ("ghosts"), cujas caixas são medidas; cada camada visível é levada de uma
 * caixa à outra por uma única mola. Cada texto tem duas tintas (clara e
 * escura) recortadas na borda do quadro, para não perder contraste no meio do
 * caminho. Com prefers-reduced-motion, a troca é instantânea.
 *
 * Mudanças em relação ao original: paleta e fontes do site, placeholders no
 * lugar das fotos, botão como link de agendamento, textos em português e
 * indicações abaixo da descrição.
 */

import * as React from "react";
import { Placeholder } from "./Placeholder";

export type MorphStat = {
  value: string;
  label: string;
  /** Só aparece na face escura (a clara mantém três números ao lado do botão). */
  restOnly?: boolean;
};

export type MorphScene = {
  /** Descrição da imagem; vira o texto do placeholder enquanto não há foto. */
  label: string;
  src?: string;
};

type ProcedureMorphCardProps = {
  title: string;
  tagline: string;
  description: string;
  indications: string[];
  stats: MorphStat[];
  /** A primeira é a capa da face escura; as demais entram no carrossel. */
  scenes: MorphScene[];
  ctaLabel: string;
  ctaHref: string;
  /** Altura definida, ex.: "h-[620px] lg:h-[560px]". */
  className?: string;
};

// #region motion
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progresso de x entre a e b, suavizado nas pontas. */
function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
/** Um passo exato de mola criticamente amortecida: sem ultrapassar, reversível no meio. */
function springStep(x: number, v: number, target: number, omega: number, dt: number) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
/** Deslocamento, em larguras de slide, do slide j em relação à posição s num anel de n slides. */
function ringOffset(j: number, s: number, n: number) {
  return j + n * Math.round((s - j) / n) - s;
}
/** Curva que chega ao fim antes de p. */
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
/** Recortes de uma caixa (topo y, altura h) na borda fb do quadro: [base da tinta clara, topo da tinta escura]. */
function inkCut(y: number, h: number, fb: number) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}
// #endregion motion

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  frame: [Box, Box];
  title: [Box, Box];
  tagline: [Box, Box];
  btn: [Box, Box];
  stats: [Box, Box][];
  dividers: Box[];
  body: Box;
};

const R_OUT = 24;
const INSET = 8;
const R_IN = R_OUT - INSET;
const OMEGA = 6;
const T_REST = 30;
const T_OPEN = 36;

const css =
  ".pmc-card{position:relative;width:100%;overflow:hidden;border-radius:24px;contain:layout paint;isolation:isolate;background:#fff;font-family:var(--font-sans);-webkit-tap-highlight-color:transparent;outline:none;box-shadow:var(--shadow-soft),0 0 0 1px rgb(107 76 53 / .06)}" +
  ".pmc-card *,.pmc-card *::before,.pmc-card *::after{box-sizing:border-box}" +
  ".pmc-card:focus-visible{box-shadow:var(--shadow-soft),0 0 0 2px var(--color-cocoa)}" +
  ".pmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}" +
  ".pmc-ghost-a{padding:28px 32px 26px;container-type:inline-size}" +
  ".pmc-ghost-a .pmc-head{display:flex;align-items:flex-start;gap:16px}" +
  ".pmc-ghost-a .pmc-headtxt{flex:1;min-width:0}" +
  ".pmc-ghost-a .pmc-gstats{margin-top:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}" +
  ".pmc-ghost-a .pmc-gstat{padding:0 10px 0 16px}" +
  ".pmc-ghost-a .pmc-gstat:first-child{padding-left:0}" +
  ".pmc-ghost-b{padding:8px;container-type:inline-size}" +
  ".pmc-ghost-b .pmc-gframe{flex:1 1 auto;min-height:120px}" +
  ".pmc-ghost-b .pmc-body{flex:none;padding:18px 16px 12px}" +
  ".pmc-ghost-b .pmc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:18px}" +
  ".pmc-ghost-b .pmc-gstats{display:flex;gap:20px}" +
  ".pmc-ghost-b .pmc-gbtn{margin-left:auto}" +
  ".pmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--font-serif);font-weight:600;line-height:1.1}" +
  ".pmc-a{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--font-serif);font-style:italic;font-size:17px;line-height:1.3;margin-top:4px}" +
  ".pmc-syn{font-size:14px;line-height:1.55;margin:12px 0 0;color:var(--color-muted)}" +
  ".pmc-syn p{margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}" +
  ".pmc-ind{margin-top:8px;font-size:13px;line-height:1.5;color:var(--color-ink)}" +
  ".pmc-ind b{font-weight:600;letter-spacing:.14em;text-transform:uppercase;font-size:11px;color:var(--color-cocoa);margin-right:6px}" +
  ".pmc-gs{display:inline-block;vertical-align:top}" +
  ".pmc-sv{display:block;font-family:var(--font-serif);font-weight:600;font-size:20px;line-height:1.15;white-space:nowrap}" +
  ".pmc-sl{display:block;font-size:12px;line-height:1.3;margin-top:3px;white-space:nowrap}" +
  ".pmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:14px;font-weight:500;line-height:1;white-space:nowrap;height:44px;padding:0 24px}" +
  ".pmc-live{position:absolute;left:0;top:0;will-change:transform}" +
  ".pmc-ink>span{display:block}" +
  ".pmc-ink>.pmc-inkd{position:absolute;left:0;top:0;width:100%}" +
  ".pmc-inkl .pmc-t,.pmc-inkl .pmc-sv{color:#fbf8f5}.pmc-inkd .pmc-t,.pmc-inkd .pmc-sv{color:var(--color-ink)}" +
  ".pmc-inkl .pmc-a{color:rgb(251 248 245 / .82)}.pmc-inkd .pmc-a{color:var(--color-sand)}" +
  ".pmc-inkl .pmc-sl{color:rgb(251 248 245 / .78)}.pmc-inkd .pmc-sl{color:var(--color-muted)}" +
  ".pmc-div{background:rgb(251 248 245 / .3)}" +
  ".pmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:var(--color-ink);z-index:0}" +
  ".pmc-slide{position:absolute;inset:0;width:100%;height:100%}" +
  ".pmc-slide img{width:100%;height:100%;object-fit:cover;display:block}" +
  // Em repouso, um véu cor de cacau garante contraste do texto claro sobre o placeholder rosé.
  ".pmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgb(42 31 26 / .78) 0%,rgb(63 49 40 / .5) 45%,rgb(42 31 26 / .85) 100%)}" +
  ".pmc-ctl{position:absolute;inset:0;pointer-events:none}" +
  ".pmc-arrow{position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:999px;border:1px solid rgb(255 255 255 / .5);background:rgb(63 49 40 / .35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;transition:background-color .2s}" +
  ".pmc-arrow:hover{background:rgb(63 49 40 / .6)}" +
  ".pmc-arrow svg{width:16px;height:16px;display:block}" +
  ".pmc-dots{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);display:flex}" +
  ".pmc-dot{width:24px;height:24px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}" +
  ".pmc-dot::before{content:'';width:7px;height:7px;border-radius:999px;background:rgb(63 49 40 / .35);transition:background-color .3s}" +
  ".pmc-dot[aria-current=true]::before{background:var(--color-cocoa)}" +
  ".pmc-btn{position:absolute;left:0;top:0;border-radius:999px;font-size:14px;font-weight:500;line-height:1;white-space:nowrap;display:grid;place-items:center;overflow:hidden;text-decoration:none;z-index:3}" +
  ".pmc-btn>.pmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgb(255 255 255 / .16);box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}" +
  ".pmc-btn>.pmc-solid{position:absolute;inset:0;border-radius:inherit;background:var(--color-cocoa);transition:background-color .3s}" +
  ".pmc-btn:hover>.pmc-solid{background:var(--color-ink)}" +
  ".pmc-btn>.pmc-bl{position:absolute;inset:0;display:grid;place-items:center;color:#fbf8f5}" +
  ".pmc-btn:focus-visible,.pmc-arrow:focus-visible,.pmc-dot:focus-visible{outline:2px solid var(--color-cocoa);outline-offset:2px}" +
  ".pmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 10px 22px -8px rgb(63 49 40 / .45);z-index:2}" +
  // Cards estreitos: números no tamanho do conteúdo e, na face clara, o botão em linha própria.
  "@container (max-width:420px){.pmc-ghost-a{padding:22px 22px 22px}.pmc-ghost-a .pmc-head{flex-direction:column;gap:14px}.pmc-ghost-a .pmc-gstats{grid-template-columns:repeat(2,auto);gap:14px 0;justify-content:start}.pmc-ghost-a .pmc-gstat,.pmc-ghost-a .pmc-gstat:first-child{padding:0 18px 0 0}}" +
  "@container (max-width:460px){.pmc-ghost-b .pmc-gbtn{flex:1 1 100%;margin-left:0}.pmc-ghost-b .pmc-gstats{gap:16px}}";

type Live = {
  frame: HTMLDivElement | null;
  scrim: HTMLDivElement | null;
  ctl: HTMLDivElement | null;
  title: HTMLDivElement | null;
  tagline: HTMLDivElement | null;
  btn: HTMLAnchorElement | null;
  btnShadow: HTMLDivElement | null;
  glass: HTMLSpanElement | null;
  solid: HTMLSpanElement | null;
  body: HTMLDivElement | null;
  slides: (HTMLDivElement | null)[];
  stats: (HTMLDivElement | null)[];
  dividers: (HTMLDivElement | null)[];
};

export function ProcedureMorphCard({
  title,
  tagline,
  description,
  indications,
  stats,
  scenes,
  ctaLabel,
  ctaHref,
  className,
}: ProcedureMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const ghostA = React.useRef<HTMLDivElement>(null);
  const ghostB = React.useRef<HTMLDivElement>(null);
  const live = React.useRef<Live>({
    frame: null, scrim: null, ctl: null, title: null, tagline: null, btn: null, btnShadow: null,
    glass: null, solid: null, body: null, slides: [], stats: [], dividers: [],
  });
  const geo = React.useRef<Geo | null>(null);
  const anim = React.useRef({ m: 0, mv: 0, s: 0, sv: 0, raf: 0, last: 0, reduced: false });
  const target = React.useRef({ m: 0, s: 0 });

  const [hovered, setHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const isOpen = hovered || focusOpen || tapped;
  const n = Math.max(scenes.length, 1);
  const shownStats = stats.filter((s) => !s.restOnly);

  // ---- desenha um quadro a partir dos valores atuais da mola ----
  const draw = React.useCallback(() => {
    const g = geo.current;
    const L = live.current;
    if (!g) return;
    const { s } = anim.current;
    // O quadro sai na frente, o texto um pouco depois e o botão por último,
    // para tudo estar fora da borda antes da descrição e dos controles chegarem.
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);
    const at = (p: [Box, Box], k: number) => ({
      x: lerp(p[0].x, p[1].x, k), y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k), h: lerp(p[0].h, p[1].h, k),
    });
    const place = (el: HTMLElement, b: Box) => { el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`; };
    const ink = (el: HTMLElement, b: Box, fb: number) => {
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0] as HTMLElement | undefined;
      const d = el.children[1] as HTMLElement | undefined;
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`;
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      place(L.frame, f);
      L.frame.style.width = `${f.w}px`;
      L.frame.style.height = `${f.h}px`;
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.5));
    const ctl = seg(m, 0.9, 1);
    if (L.ctl) {
      L.ctl.style.opacity = String(ctl);
      L.ctl.style.pointerEvents = ctl > 0.6 ? "auto" : "none";
    }
    L.slides.forEach((el, j) => {
      if (!el) return;
      const o = ringOffset(j, s, n);
      const near = Math.abs(o) < 0.999;
      el.style.transform = `translate3d(${near ? o * f.w : 2 * f.w}px,0,0)`;
      el.style.visibility = near ? "visible" : "hidden";
    });

    const t = at(g.title, mt);
    if (L.title) {
      place(L.title, t);
      L.title.style.width = `${t.w + 1}px`;
      L.title.style.fontSize = `${lerp(T_REST, T_OPEN, mt)}px`;
      ink(L.title, t, fb);
    }
    const a = at(g.tagline, mt);
    if (L.tagline) {
      place(L.tagline, a);
      L.tagline.style.width = `${a.w + 1}px`;
      ink(L.tagline, a, fb);
    }
    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    for (const el of [L.btn, L.btnShadow]) {
      if (!el) continue;
      place(el, b);
      el.style.width = `${b.w}px`;
      el.style.height = `${b.h}px`;
    }
    if (L.btnShadow) L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
    if (L.glass) L.glass.style.clipPath = `inset(0 0 ${cut[0]}px 0)`;
    if (L.solid) L.solid.style.clipPath = `inset(${cut[1]}px 0 0 0)`;

    g.stats.forEach((p, i) => {
      const el = L.stats[i];
      if (!el) return;
      const r = at(p, m);
      place(el, r);
      el.style.opacity = String(stats[i]?.restOnly ? 1 - seg(m, 0, 0.25) : 1);
      ink(el, r, fb);
    });
    g.dividers.forEach((d, i) => {
      const el = L.dividers[i];
      if (!el) return;
      place(el, d);
      el.style.height = `${d.h}px`;
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });
    const body = seg(m, 0.84, 1);
    if (L.body) {
      L.body.style.transform = `translate3d(${g.body.x}px,${g.body.y + (1 - body) * 8}px,0)`;
      L.body.style.width = `${g.body.w}px`;
      L.body.style.opacity = String(body);
      L.body.style.visibility = body > 0 ? "visible" : "hidden";
    }
  }, [n, stats]);

  // ---- mede as duas faces invisíveis ----
  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;
    const cr = card.getBoundingClientRect();
    if (cr.width === 0) return; // aba escondida: mede de novo quando aparecer
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
    };
    const q = (root: HTMLElement, sel: string) => root.querySelector(sel);
    const qa = (root: HTMLElement, sel: string) => Array.from(root.querySelectorAll(sel));
    const statsA = qa(A, ".pmc-gs").map(r);
    const statsB = qa(B, ".pmc-gs").map(r);
    let bi = 0;
    const pairs: [Box, Box][] = statsA.map((sa, i) => {
      if (stats[i]?.restOnly) {
        const prev = statsB[Math.max(bi - 1, 0)] ?? sa;
        const prevA = statsA[Math.max(i - 1, 0)];
        return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }];
      }
      return [sa, statsB[bi++] ?? sa];
    });
    geo.current = {
      // Em repouso o quadro passa 1px da borda, para não aparecer cor do card nos cantos.
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, ".pmc-gframe"))],
      title: [r(q(A, ".pmc-t")), r(q(B, ".pmc-t"))],
      tagline: [r(q(A, ".pmc-a")), r(q(B, ".pmc-a"))],
      btn: [r(q(A, ".pmc-gbtn")), r(q(B, ".pmc-gbtn"))],
      stats: pairs,
      dividers: qa(A, ".pmc-gdiv").map(r),
      body: r(q(B, ".pmc-syn")),
    };
    draw();
  }, [draw, stats]);

  // ---- laço da mola ----
  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0;
      } else {
        [st.m, st.mv] = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        [st.s, st.sv] = springStep(st.s, st.sv, tg.s, 7.5, dt);
      }
      const settled =
        Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3 && Math.abs(st.s - tg.s) < 5e-4 && Math.abs(st.sv) < 5e-3;
      if (settled) {
        st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  React.useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => { anim.current.reduced = mq.matches; };
    onMq();
    mq.addEventListener("change", onMq);
    measure();
    // Mede de novo quando o card ou uma caixa muda de tamanho: resize, fonte carregada ou aba aberta.
    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    for (const gh of [ghostA.current, ghostB.current]) {
      gh?.querySelectorAll(".pmc-t,.pmc-a,.pmc-gbtn,.pmc-gs,.pmc-syn,.pmc-gframe").forEach((el) => ro.observe(el));
    }
    let alive = true;
    const onFonts = () => { if (alive) measure(); };
    document.fonts?.ready.then(onFonts);
    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      mq.removeEventListener("change", onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure]);

  // Um toque fora fecha o card aberto por toque.
  React.useEffect(() => {
    if (!tapped) return;
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) setTapped(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [tapped]);

  const go = (d: number) => setIndex((i) => i + d);
  const current = ((index % n) + n) % n;
  const goTo = (j: number) =>
    setIndex((i) => {
      let d = j - (((i % n) + n) % n);
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return i + d;
    });
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  const L = live.current;
  const statBlock = (s: MorphStat) => (
    <>
      <span className="pmc-sv">{s.value}</span>
      <span className="pmc-sl">{s.label}</span>
    </>
  );
  const bodyContent = (
    <>
      <p>{description}</p>
      <p className="pmc-ind"><b>Indicações</b>{indications.join(" · ")}</p>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`pmc-card${className ? ` ${className}` : ""}`}
      tabIndex={0}
      role="group"
      aria-roledescription="card de procedimento"
      aria-label={`${title}: ${tagline}`}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHovered(false); }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") return;
        if ((e.target as Element).closest("button,a")) return;
        setTapped((v) => !v);
      }}
      onFocus={(e) => {
        let visible = false;
        try { visible = (e.target as Element).matches(":focus-visible"); } catch { visible = true; }
        if (visible) setFocusOpen(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current?.contains(e.relatedTarget as Node)) setFocusOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") { setFocusOpen(false); setTapped(false); return; }
        if (!isOpen) return;
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      }}
    >
      <style>{css}</style>

      {/* Faces invisíveis: diagramadas de verdade, nunca exibidas, medidas para a transição. */}
      <div ref={ghostA} className="pmc-ghost pmc-ghost-a" aria-hidden="true">
        <div className="pmc-head">
          <div className="pmc-headtxt">
            <span className="pmc-t" style={{ fontSize: T_REST }}>{title}</span>
            <span className="pmc-a">{tagline}</span>
          </div>
          <span className="pmc-gbtn">{ctaLabel}</span>
        </div>
        <div className="pmc-gstats">
          {stats.map((s, i) => (
            <div key={s.label} style={{ position: "relative" }}>
              {i > 0 ? <span className="pmc-gdiv" style={{ position: "absolute", left: 0, top: 2, bottom: 2, width: 1 }} /> : null}
              <div className="pmc-gstat"><span className="pmc-gs">{statBlock(s)}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div ref={ghostB} className="pmc-ghost pmc-ghost-b" aria-hidden="true">
        <div className="pmc-gframe" />
        <div className="pmc-body">
          <span className="pmc-t" style={{ fontSize: T_OPEN }}>{title}</span>
          <span className="pmc-a">{tagline}</span>
          <div className="pmc-syn">{bodyContent}</div>
          <div className="pmc-foot">
            <div className="pmc-gstats">
              {shownStats.map((s) => (
                <div key={s.label} className="pmc-gstat"><span className="pmc-gs">{statBlock(s)}</span></div>
              ))}
            </div>
            <span className="pmc-gbtn">{ctaLabel}</span>
          </div>
        </div>
      </div>

      {/* Camadas visíveis. */}
      <div className="pmc-frame" ref={(el) => { L.frame = el; }}>
        {scenes.map((sc, j) => (
          <div
            key={sc.label}
            ref={(el) => { L.slides[j] = el; }}
            className="pmc-slide"
            aria-hidden={j === current ? undefined : true}
          >
            {sc.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sc.src} alt={sc.label} draggable={false} />
            ) : (
              <Placeholder label={sc.label} className="size-full" />
            )}
          </div>
        ))}
        <div className="pmc-scrim" ref={(el) => { L.scrim = el; }} />
        <div className="pmc-ctl" ref={(el) => { L.ctl = el; }} style={{ opacity: 0 }}>
          <button type="button" className="pmc-arrow" style={{ left: 12 }} aria-label="Imagem anterior" onClick={() => go(-1)} onPointerUp={stop}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" /></svg>
          </button>
          <button type="button" className="pmc-arrow" style={{ right: 12 }} aria-label="Próxima imagem" onClick={() => go(1)} onPointerUp={stop}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
          <div className="pmc-dots">
            {scenes.map((sc, j) => (
              <button
                key={sc.label}
                type="button"
                className="pmc-dot"
                aria-label={`Mostrar imagem ${j + 1} de ${n}: ${sc.label}`}
                aria-current={j === current ? "true" : "false"}
                onClick={() => goTo(j)}
                onPointerUp={stop}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="pmc-live pmc-ink" ref={(el) => { L.title = el; }} style={{ zIndex: 2 }}>
        <span className="pmc-inkl"><span className="pmc-t" style={{ fontSize: "inherit" }}>{title}</span></span>
        <span className="pmc-inkd" aria-hidden="true"><span className="pmc-t" style={{ fontSize: "inherit" }}>{title}</span></span>
      </div>
      <div className="pmc-live pmc-ink" ref={(el) => { L.tagline = el; }} style={{ zIndex: 2 }}>
        <span className="pmc-inkl"><span className="pmc-a" style={{ marginTop: 0 }}>{tagline}</span></span>
        <span className="pmc-inkd" aria-hidden="true"><span className="pmc-a" style={{ marginTop: 0 }}>{tagline}</span></span>
      </div>
      <div className="pmc-live pmc-syn" ref={(el) => { L.body = el; }} style={{ margin: 0, opacity: 0, zIndex: 1 }}>
        {bodyContent}
      </div>
      {stats.map((s, i) => (
        <div key={s.label} className="pmc-live pmc-ink" ref={(el) => { L.stats[i] = el; }} style={{ zIndex: 2 }}>
          <span className="pmc-inkl">{statBlock(s)}</span>
          <span className="pmc-inkd" aria-hidden="true">{statBlock(s)}</span>
        </div>
      ))}
      {stats.slice(1).map((s, i) => (
        <div key={s.label} className="pmc-live pmc-div" ref={(el) => { L.dividers[i] = el; }} style={{ width: 1, zIndex: 2 }} aria-hidden="true" />
      ))}
      <div className="pmc-btnshadow" ref={(el) => { L.btnShadow = el; }} aria-hidden="true" />
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener"
        className="pmc-btn"
        ref={(el) => { L.btn = el; }}
        onPointerUp={stop}
      >
        <span className="pmc-glass" ref={(el) => { L.glass = el; }} />
        <span className="pmc-solid" ref={(el) => { L.solid = el; }} />
        <span className="pmc-bl">{ctaLabel}</span>
      </a>
    </div>
  );
}
