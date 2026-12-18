import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(site.hero.ctaMessage)}
      target="_blank"
      rel="noopener"
      aria-label="Agendar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-cocoa text-cream shadow-soft ring-4 ring-cream/70 transition-[scale,background-color] duration-200 ease-press hover:scale-105 hover:bg-ink active:scale-[0.97] motion-reduce:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}
