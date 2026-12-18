import { render, screen } from "@testing-library/react";
import { Testimonials } from "./Testimonials";
import { site } from "@/content/site";

test("depoimentos provisórios são marcados visivelmente", () => {
  render(<Testimonials />);
  expect(screen.getAllByText("Depoimento ilustrativo")).toHaveLength(site.testimonials.items.length);
});
