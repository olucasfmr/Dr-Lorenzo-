import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Footer } from "./Footer";
import { SELECT_PROCEDURE_EVENT } from "@/content/site";

test("rodapé tem Instagram e WhatsApp com o link correto", () => {
  render(<Footer />);
  const social = screen.getByRole("list", { name: "Redes sociais" });
  expect(within(social).getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/dr.zachariads");
  expect(within(social).getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", expect.stringContaining("https://wa.me/557191659080"));
});

test("colunas do rodapé têm os grupos combinados", () => {
  render(<Footer />);
  for (const title of ["Especialidades", "O Doutor", "Atendimento"]) {
    expect(screen.getByRole("heading", { name: title, level: 2 })).toBeInTheDocument();
  }
  expect(screen.getByRole("link", { name: /Agendar pelo WhatsApp/ })).toHaveAttribute("href", expect.stringContaining("wa.me"));
  expect(screen.queryByRole("heading", { name: "Contato", level: 2 })).not.toBeInTheDocument();
  expect(screen.getByText("(71) 9165-9080")).toBeInTheDocument();
  expect(screen.getByText(/Todos os direitos reservados/)).toBeInTheDocument();
});

test("procedimento no rodapé abre a aba certa", async () => {
  const user = userEvent.setup();
  const seen: string[] = [];
  const listener = (e: Event) => seen.push((e as CustomEvent<string>).detail);
  window.addEventListener(SELECT_PROCEDURE_EVENT, listener);
  render(<Footer />);
  await user.click(screen.getByRole("link", { name: "Botox" }));
  window.removeEventListener(SELECT_PROCEDURE_EVENT, listener);
  expect(seen).toEqual(["botox"]);
});
