import { whatsappLink } from "./whatsapp";

test("link sem mensagem", () => {
  expect(whatsappLink()).toBe("https://wa.me/557191659080");
});

test("mensagem com acentos e & é codificada", () => {
  expect(whatsappLink("Olá, quero Z-Lips & Botox")).toBe(
    "https://wa.me/557191659080?text=Ol%C3%A1%2C%20quero%20Z-Lips%20%26%20Botox",
  );
});
