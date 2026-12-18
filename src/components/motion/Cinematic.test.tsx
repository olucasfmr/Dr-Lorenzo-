import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import gsap from "gsap";
import { Cinematic } from "./Cinematic";
import Home from "@/app/page";

function mockMatchMedia(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: query.includes("no-preference") ? !reduce : query.includes(": reduce") ? reduce : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

test("com movimento reduzido nenhuma animação roda e o conteúdo fica visível", () => {
  mockMatchMedia(true);
  const from = vi.spyOn(gsap, "from");
  const set = vi.spyOn(gsap, "set");
  const { container } = render(
    <Cinematic>
      <h2 data-anim="reveal">Título</h2>
    </Cinematic>,
  );
  expect(from).not.toHaveBeenCalled();
  expect(set).not.toHaveBeenCalled();
  expect((container.querySelector("[data-anim]") as HTMLElement).style.opacity).toBe("");
});

test("o HTML do servidor não esconde com opacity-0 o conteúdo animado", () => {
  const doc = new DOMParser().parseFromString(renderToString(<Home />), "text/html");
  const animated = [...doc.querySelectorAll("[data-anim]")];
  expect(animated.length).toBeGreaterThan(0);
  const hidden = animated.filter((el) => el.closest(".opacity-0"));
  expect(hidden).toEqual([]);
});
