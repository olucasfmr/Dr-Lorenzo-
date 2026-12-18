"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const EASE = "expo.out";

// Elementos do hero escondidos via CSS (globals.css) antes da hidratação, para não piscarem.
export const HERO_HIDDEN = "#hero-title, #inicio [data-anim='fade'], #inicio [data-anim='portrait']";

export function Cinematic({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference)",
          canPin: "(min-width: 1024px) and (min-height: 860px)",
        },
        (ctx) => {
          const { motionOK, canPin } = ctx.conditions as { motionOK: boolean; canPin: boolean };
          if (!motionOK) return;

          // Hero: título por linha atrás de máscara, depois texto, botão e retrato.
          gsap.set(q(HERO_HIDDEN), { visibility: "visible" });
          const heroTitle = q("#hero-title")[0];
          if (heroTitle) {
            SplitText.create(heroTitle, {
              type: "lines",
              mask: "lines",
              // Mantém o espaço inseparável de "revelar a" para o "a" não ficar sozinho na linha.
              reduceWhiteSpace: false,
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, { yPercent: 110, duration: 1.3, stagger: 0.14, ease: EASE, delay: 0.15 }),
            });
          }
          gsap.from(q("#inicio [data-anim='fade']"), { opacity: 0, y: 18, duration: 1, stagger: 0.12, ease: EASE, delay: 0.7 });
          gsap.from(q("#inicio [data-anim='portrait']"), {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.6,
            ease: "power4.inOut",
            delay: 0.3,
          });

          // Gatilhos de rolagem criados na ordem do documento, para que o espaço
          // da seção fixa do Método Z seja considerado pelos gatilhos abaixo dela.
          q("[data-anim]").forEach((el) => {
            switch (el.dataset.anim) {
              case "parallax":
                gsap.to(el, { yPercent: 18, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true } });
                break;
              case "portrait": {
                const img = el.querySelector("[role='img']");
                if (img)
                  gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
                break;
              }
              case "reveal":
                gsap.from(el, { opacity: 0, y: 24, duration: 1, ease: EASE, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
                break;
              case "stagger":
                gsap.from(el.children, { opacity: 0, y: 32, duration: 1, stagger: 0.1, ease: EASE, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
                break;
              case "steps": {
                const steps = el.querySelectorAll("[data-step]");
                if (canPin) {
                  gsap
                    .timeline({ scrollTrigger: { trigger: el.closest("section"), start: "top 80px", end: "+=1400", pin: true, scrub: 1 } })
                    .from(steps, { opacity: 0.12, y: 40, stagger: 0.5, duration: 1, ease: "power2.out" });
                } else {
                  gsap.from(steps, { opacity: 0, y: 32, duration: 1, stagger: 0.12, ease: EASE, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
                }
                break;
              }
            }
          });
        },
      );
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
