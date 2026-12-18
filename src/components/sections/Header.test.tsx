import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "./Header";
import { SELECT_PROCEDURE_EVENT } from "@/content/site";

test("mega menu abre pelo clique, mostra procedimentos e fecha no Escape devolvendo o foco", async () => {
  const user = userEvent.setup();
  render(<Header />);
  const trigger = screen.getByRole("button", { name: "Especialidades" });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).not.toHaveAttribute("aria-controls");

  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(document.getElementById(trigger.getAttribute("aria-controls")!)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Z-Lips/ })).toBeInTheDocument();

  await user.keyboard("{Escape}");
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).toHaveFocus();
});

test("clicar num procedimento pede a aba certa", async () => {
  const user = userEvent.setup();
  const seen: string[] = [];
  const listener = (e: Event) => seen.push((e as CustomEvent<string>).detail);
  window.addEventListener(SELECT_PROCEDURE_EVENT, listener);
  render(<Header />);
  await user.click(screen.getByRole("button", { name: "Especialidades" }));
  await user.click(screen.getByRole("link", { name: /Z-Lips/ }));
  window.removeEventListener(SELECT_PROCEDURE_EVENT, listener);
  expect(seen).toEqual(["z-lips"]);
});

test("menu mobile abre, fecha no link e no Escape com foco no botão", async () => {
  const user = userEvent.setup();
  render(<Header />);
  const toggle = screen.getByRole("button", { name: "Abrir menu" });
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const mobile = screen.getByRole("navigation", { name: "Menu mobile" });
  expect(within(mobile).getByRole("link", { name: /Agendar avaliação/ })).toHaveAttribute(
    "href",
    expect.stringContaining("https://wa.me/557191659080"),
  );
  await user.click(within(mobile).getByRole("link", { name: "Contato" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");

  await user.click(toggle);
  await user.keyboard("{Escape}");
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});
