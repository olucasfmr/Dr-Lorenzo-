# Site Dr. Lorenzo Zachariades Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing page única para o Dr. Lorenzo Zachariades que convence quem não o conhece e leva ao WhatsApp.

**Architecture:** Next.js App Router com uma rota (`/`), uma seção por componente em `src/components/sections`, todo texto em `src/content/site.ts` e a camada de animação GSAP isolada em `src/components/motion`. Componentes interativos (slider, abas, FAQ, menu) são client components testados com Vitest + Testing Library.

**Tech Stack:** Next.js (latest, App Router, TypeScript, `src/`), React, Tailwind CSS, GSAP + ScrollTrigger (`@gsap/react`), Vitest, @testing-library/react, jsdom.

**Spec:** `docs/superpowers/specs/2026-12-18-site-dr-lorenzo-design.md`

## Global Constraints

- Idioma: português do Brasil; `<html lang="pt-BR">`.
- Nome exibido: "Dr. Lorenzo Zachariades"; assinatura "Método Z".
- Procedimentos: exatamente Full Face, Botox, Z-Lips.
- WhatsApp: +55 71 9165-9080 → `https://wa.me/557191659080`.
- Instagram: `https://www.instagram.com/dr.zachariads`.
- Cidade: Salvador, BA.
- Tom de texto: luxo e exclusividade, sem prometer resultados.
- Paleta nude/rosé da referência; títulos Cormorant Garamond, texto Inter (`next/font/google`).
- Imagens: placeholders com rótulo e proporção fixa (componente `Placeholder`).
- Aviso no slider: "Resultados variam de pessoa para pessoa. Imagens publicadas com autorização do paciente."
- Toda animação desligada sob `prefers-reduced-motion: reduce` (conteúdo visível, sem movimento).
- Contraste AA; navegação por teclado no menu, slider, abas e FAQ.
- Responsivo de 375px a 1440px sem rolagem horizontal.

## Review Focus

- Conteúdo invisível sem JS/animação: elementos com estado inicial `opacity:0` só via GSAP (`gsap.from`), nunca via CSS — teste em Task 7 verifica que nenhuma seção tem classe `opacity-0` no HTML.
- Usuário com movimento reduzido: `prefers-reduced-motion` deve pular todos os timelines — teste em Task 7.
- Slider no toque/teclado: setas mudam 5 pontos, valor limitado a 0–100 — teste em Task 4.
- Mensagem do WhatsApp com acentos e "&": precisa de `encodeURIComponent` — teste em Task 1.
- Menu mobile aberto e clique em âncora: o menu deve fechar — teste em Task 3.

---

### Task 1: Projeto, tokens e conteúdo

**Files:**
- Create: projeto via `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` (pasta já tem `docs/`; mover temporariamente se o CLI recusar)
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Create: `src/lib/whatsapp.ts`, `src/lib/whatsapp.test.ts`
- Create: `src/content/site.ts`
- Modify: `src/app/globals.css` (tokens `@theme`), `src/app/layout.tsx` (fontes, metadata, lang)

**Interfaces:**
- Produces: `WHATSAPP_NUMBER = "557191659080"`; `whatsappLink(message?: string): string`
- Produces: `site` com `{ doctor, nav, hero, serviceCards, results, procedures, method, about, testimonials, faq, contact }`; `Procedure = { id: "full-face" | "botox" | "z-lips"; name; tagline; description; indications: string[]; duration: string; image: string }`
- Produces: tokens Tailwind `bg-cream`, `bg-nude`, `bg-rose`, `text-cocoa`, `text-ink`, `font-serif`, `font-sans`

- [ ] **Step 1: Scaffold e dependências** — `npm i gsap @gsap/react` e `npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`; script `"test": "vitest run"`.
- [ ] **Step 2: Teste falhando** `src/lib/whatsapp.test.ts`:

```ts
expect(whatsappLink()).toBe("https://wa.me/557191659080");
expect(whatsappLink("Olá, quero Z-Lips & Botox"))
  .toBe("https://wa.me/557191659080?text=Ol%C3%A1%2C%20quero%20Z-Lips%20%26%20Botox");
```

- [ ] **Step 3:** `npm test` → FAIL (módulo não existe).
- [ ] **Step 4:** Implementar `whatsappLink`, `site.ts` (textos de luxo provisórios, marcados com `// PROVISÓRIO` onde for placeholder: registro, endereço, depoimentos), tokens e `layout.tsx` (metadata title "Dr. Lorenzo Zachariades | Harmonização Facial em Salvador").
- [ ] **Step 5:** `npm test` → PASS; `npm run build` → sucesso.
- [ ] **Step 6: Commit** `git add -A && git commit -m "chore: scaffold next app, tokens and content"`

### Task 2: Base da referência com Image to UI

Invocar a skill `image-to-ui` com a referência (`1.jpg` da conversa) para: TopBar, Header, Hero, ServiceCards, carrossel de resultados (estrutura), abas e cards de Especialidades, botão final. Renderizar e comparar com a referência; corrigir diferenças visíveis.

**Files:**
- Create: `src/components/ui/Placeholder.tsx`, `src/components/ui/Logo.tsx` (SVG monograma LZ em linha fina + nome), `src/components/ui/Button.tsx`
- Create: `src/components/sections/{TopBar,Header,Hero,ServiceCards}.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: `Placeholder({ label: string; ratio: "1/1" | "4/5" | "3/4" | "16/9"; className?: string })`
- Produces: `Button({ href: string; children; variant?: "primary" | "ghost" })` — link `<a>` com `target="_blank" rel="noopener"` quando externo
- Produces: cada seção com `id` âncora: `inicio`, `especialidades`, `resultados`, `metodo-z`, `sobre`, `depoimentos`, `faq`, `contato`

- [ ] **Step 1:** Rodar a skill e implementar os componentes lendo de `site`.
- [ ] **Step 2:** `npm run dev`; screenshot em 1440px comparado à referência; corrigir.
- [ ] **Step 3: Commit** `git commit -m "feat: reference base layout"`

### Task 3: Menu responsivo

**Files:**
- Modify: `src/components/sections/Header.tsx`
- Test: `src/components/sections/Header.test.tsx`

- [ ] **Step 1: Teste falhando:** botão "Abrir menu" tem `aria-expanded="false"`; clicar → `"true"` e links visíveis; clicar no link "Especialidades" → `aria-expanded="false"`; `Escape` fecha.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar menu mobile (< `lg`) com estado local.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `git commit -m "feat: responsive header menu"`

### Task 4: Slider comparativo de resultados

**Files:**
- Create: `src/components/ui/BeforeAfterSlider.tsx`, `src/components/ui/BeforeAfterSlider.test.tsx`
- Create: `src/components/sections/Results.tsx`

**Interfaces:**
- Produces: `BeforeAfterSlider({ before: string; after: string; label: string; initial?: number })` — alça `role="slider"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow`, `aria-label={label}`; arrastar com pointer events.

- [ ] **Step 1: Teste falhando:** inicial 50; `ArrowRight` → 55; `ArrowLeft` duas vezes → 45; `Home` → 0; `End` → 100; `ArrowRight` em 100 permanece 100.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar com `clip-path: inset(0 ${100-v}% 0 0)` na camada "antes". `Results` mostra casos de `site.results.cases` com setas anterior/próximo e o aviso legal.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `git commit -m "feat: before/after slider"`

### Task 5: Especialidades em abas

**Files:**
- Create: `src/components/ui/Tabs.tsx`, `src/components/ui/Tabs.test.tsx`, `src/components/sections/Specialties.tsx`

**Interfaces:**
- Produces: `Tabs({ items: { id: string; label: string; content: ReactNode }[] })` — padrão WAI-ARIA tabs (`tablist`/`tab`/`tabpanel`, roving tabindex).

- [ ] **Step 1: Teste falhando:** primeira aba `aria-selected="true"`; `ArrowRight` foca e seleciona a segunda; `ArrowRight` na última volta à primeira; painel visível corresponde à aba.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar; `Specialties` monta uma aba por `site.procedures` com imagem, descrição, indicações, duração e `Button` para `whatsappLink("Olá! Gostaria de agendar uma avaliação de " + name + ".")`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `git commit -m "feat: specialties tabs"`

### Task 6: Seções novas com UI-UX Pro Max

Invocar a skill `ui-ux-pro-max` para revisar paleta, tipografia e acessibilidade da base e desenhar as seções novas no mesmo sistema.

**Files:**
- Create: `src/components/sections/{MethodZ,About,Testimonials,Faq,Contact,Footer}.tsx`, `src/components/ui/WhatsAppFloat.tsx`
- Test: `src/components/sections/Faq.test.tsx`

- [ ] **Step 1: Teste falhando (FAQ):** cada pergunta é `<button aria-expanded="false" aria-controls>`; clicar abre (`true`) e mostra a resposta; clicar de novo fecha.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar as seções; `WhatsAppFloat` fixo no canto inferior direito com `aria-label="Agendar pelo WhatsApp"`; depoimentos com selo visual discreto "exemplo" enquanto provisórios.
- [ ] **Step 4:** `npm test` → PASS; checar contraste dos pares de cor com o verificador de contraste.
- [ ] **Step 5: Commit** `git commit -m "feat: method, about, testimonials, faq, contact"`

### Task 7: Animação cinemática

**Files:**
- Create: `src/components/motion/useCinematic.ts`, `src/components/motion/Cinematic.tsx`, `src/components/motion/Cinematic.test.tsx`
- Modify: `src/app/page.tsx` (envolver o conteúdo em `<Cinematic>`)

**Interfaces:**
- Produces: `Cinematic({ children })` — registra ScrollTrigger com `useGSAP`; anima elementos marcados por `data-anim="reveal" | "parallax" | "split" | "stagger"`; usa `gsap.matchMedia()` com `"(prefers-reduced-motion: no-preference)"`, então nada roda com movimento reduzido.

- [ ] **Step 1: Teste falhando:** com `matchMedia` simulando `reduce`, `gsap.from` não é chamado (spy) e todos os `[data-anim]` continuam sem `style.opacity`; HTML renderizado de `page.tsx` não contém a classe `opacity-0`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar: hero com entrada em sequência (título por linha, foto com máscara), parallax do fundo, cards em stagger, etapas do Método Z reveladas em sequência pinada no desktop (sem pin < 1024px).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `git commit -m "feat: cinematic gsap motion"`

### Task 8: Verificação final

- [ ] **Step 1:** `npm run lint && npm test && npm run build` → tudo verde.
- [ ] **Step 2:** `npm run dev`; no navegador em 1440px e 375px: sem rolagem horizontal, menu funciona, slider arrasta, abas trocam, FAQ abre, links do WhatsApp corretos; console sem erros.
- [ ] **Step 3:** Comparar 1440px com a referência e corrigir diferenças visíveis.
- [ ] **Step 4: Commit** `git commit -m "chore: final verification fixes"`
