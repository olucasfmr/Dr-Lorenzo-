import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/ui/faq-section-image";

export function Faq() {
  const { faq } = site;
  return (
    <FaqSection
      id="faq"
      title={faq.title}
      items={faq.items.map((i) => ({ question: i.q, answer: i.a, image: i.image }))}
      cta={<Button href={whatsappLink(faq.ctaMessage)}>{faq.cta}</Button>}
    />
  );
}
