import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "./Tabs";

const items = [
  { id: "a", label: "Full Face", content: <p>Painel A</p> },
  { id: "b", label: "Botox", content: <p>Painel B</p> },
  { id: "c", label: "Z-Lips", content: <p>Painel C</p> },
];

test("abas seguem o padrão WAI-ARIA com setas e volta ao início", async () => {
  const user = userEvent.setup();
  render(<Tabs label="Especialidades" items={items} />);
  const tabs = screen.getAllByRole("tab");
  expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel A");

  tabs[0].focus();
  await user.keyboard("{ArrowRight}");
  expect(tabs[1]).toHaveFocus();
  expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel B");

  await user.keyboard("{ArrowRight}{ArrowRight}");
  expect(tabs[0]).toHaveAttribute("aria-selected", "true");

  await user.click(tabs[2]);
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel C");
});

test("seleciona a aba por evento externo", () => {
  render(<Tabs label="Especialidades" items={items} selectEvent="pick-tab" />);
  act(() => {
    window.dispatchEvent(new CustomEvent("pick-tab", { detail: "c" }));
  });
  expect(screen.getAllByRole("tab")[2]).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel C");
});
