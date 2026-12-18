import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Faq } from "./Faq";
import { site } from "@/content/site";

const [first, second] = site.faq.items;
const panelOf = (btn: HTMLElement) => document.getElementById(btn.getAttribute("aria-controls")!)!;

test("a primeira pergunta abre por padrão e mostra a imagem dela", () => {
  render(<Faq />);
  const btn = screen.getByRole("button", { name: first.q });
  expect(btn).toHaveAttribute("aria-expanded", "true");
  expect(panelOf(btn)).toHaveAttribute("data-state", "open");
  expect(panelOf(btn)).toHaveTextContent(first.a);
  expect(screen.getByRole("img", { name: first.image })).toBeInTheDocument();
  expect(screen.queryByRole("img", { name: second.image })).not.toBeInTheDocument();
});

test("abrir outra pergunta fecha a anterior e troca a imagem; clicar de novo fecha", async () => {
  const user = userEvent.setup();
  render(<Faq />);
  const a = screen.getByRole("button", { name: first.q });
  const b = screen.getByRole("button", { name: second.q });

  await user.click(b);
  expect(b).toHaveAttribute("aria-expanded", "true");
  expect(a).toHaveAttribute("aria-expanded", "false");
  expect(panelOf(a)).toHaveAttribute("data-state", "closed");
  expect(screen.getByRole("img", { name: second.image })).toBeInTheDocument();

  await user.click(b);
  expect(b).toHaveAttribute("aria-expanded", "false");
});

test("setas do teclado navegam entre as perguntas", async () => {
  const user = userEvent.setup();
  render(<Faq />);
  const buttons = site.faq.items.map((i) => screen.getByRole("button", { name: i.q }));
  buttons[0].focus();
  await user.keyboard("{ArrowDown}");
  expect(buttons[1]).toHaveFocus();
  await user.keyboard("{End}");
  expect(buttons.at(-1)).toHaveFocus();
  await user.keyboard("{ArrowDown}");
  expect(buttons[0]).toHaveFocus();
});

test("o botão final leva ao WhatsApp", () => {
  render(<Faq />);
  expect(screen.getByRole("link", { name: site.faq.cta })).toHaveAttribute("href", expect.stringContaining("wa.me"));
});
