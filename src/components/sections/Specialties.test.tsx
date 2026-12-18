import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Specialties } from "./Specialties";
import { site } from "@/content/site";

const [fullFace, botox] = site.procedures;

test("cada aba mostra o card do procedimento com números, indicações e agendamento", () => {
  render(<Specialties />);
  const card = screen.getByRole("group", { name: new RegExp(fullFace.name) });
  const c = within(card);
  expect(c.getAllByText(fullFace.stats.session).length).toBeGreaterThan(0);
  expect(c.getAllByText(fullFace.stats.result).length).toBeGreaterThan(0);
  expect(c.getAllByText(fullFace.description).length).toBeGreaterThan(0);
  expect(c.getAllByText(new RegExp(fullFace.indications[0])).length).toBeGreaterThan(0);
  expect(c.getByRole("link", { name: `Agendar ${fullFace.name}` })).toHaveAttribute("href", expect.stringContaining("wa.me"));
});

test("o carrossel tem uma imagem por área e controles em português", () => {
  render(<Specialties />);
  const card = screen.getByRole("group", { name: new RegExp(fullFace.name) });
  const c = within(card);
  expect(c.getByRole("button", { name: "Imagem anterior" })).toBeInTheDocument();
  expect(c.getByRole("button", { name: "Próxima imagem" })).toBeInTheDocument();
  expect(c.getAllByRole("button", { name: /^Mostrar imagem/ })).toHaveLength(fullFace.areas.length + 1);
});

test("os cards de áreas continuam abaixo do card principal", async () => {
  const user = userEvent.setup();
  render(<Specialties />);
  for (const a of fullFace.areas) expect(screen.getByRole("heading", { name: a.title })).toBeInTheDocument();
  await user.click(screen.getByRole("tab", { name: botox.name }));
  expect(screen.getByRole("group", { name: new RegExp(botox.name) })).toBeVisible();
  for (const a of botox.areas) expect(screen.getByRole("heading", { name: a.title })).toBeVisible();
});
