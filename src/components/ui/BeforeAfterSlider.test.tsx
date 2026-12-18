import { render, screen, fireEvent } from "@testing-library/react";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

test("teclado move a alça em passos de 5, limitado a 0–100", () => {
  render(<BeforeAfterSlider before="Antes" after="Depois" label="Comparar Z-Lips" />);
  const s = screen.getByRole("slider", { name: "Comparar Z-Lips" });
  expect(s).toHaveAttribute("aria-valuenow", "50");
  expect(s).toHaveAttribute("aria-valuemin", "0");
  expect(s).toHaveAttribute("aria-valuemax", "100");
  fireEvent.keyDown(s, { key: "ArrowRight" });
  expect(s).toHaveAttribute("aria-valuenow", "55");
  fireEvent.keyDown(s, { key: "ArrowLeft" });
  fireEvent.keyDown(s, { key: "ArrowLeft" });
  expect(s).toHaveAttribute("aria-valuenow", "45");
  fireEvent.keyDown(s, { key: "Home" });
  expect(s).toHaveAttribute("aria-valuenow", "0");
  fireEvent.keyDown(s, { key: "End" });
  expect(s).toHaveAttribute("aria-valuenow", "100");
  fireEvent.keyDown(s, { key: "ArrowRight" });
  expect(s).toHaveAttribute("aria-valuenow", "100");
  fireEvent.keyDown(s, { key: "PageDown" });
  expect(s).toHaveAttribute("aria-valuenow", "80");
  fireEvent.keyDown(s, { key: "PageUp" });
  expect(s).toHaveAttribute("aria-valuenow", "100");
});
