import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";

export function Contact() {
  const { contact, doctor } = site;
  const rows = [
    { icon: "pin" as const, text: contact.address },
    { icon: "clock" as const, text: contact.hours },
    { icon: "whatsapp" as const, text: doctor.phoneDisplay },
  ];
  return (
    <section id="contato" aria-labelledby="contato-title" className="scroll-mt-20 bg-nude py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-10">
        <div>
          <h2 id="contato-title" data-anim="reveal" className="font-serif text-4xl font-semibold text-ink lg:text-5xl">{contact.title}</h2>
          <p data-anim="reveal" className="mt-4 text-[0.95rem] text-ink/80">{contact.text}</p>
          <ul className="mt-8 space-y-4">
            {rows.map((r) => (
              <li key={r.text} className="flex items-start gap-3 text-[0.92rem] text-ink">
                <Icon name={r.icon} className="mt-0.5 size-5 shrink-0 text-cocoa" />
                {r.text}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={whatsappLink(site.hero.ctaMessage)}>{contact.cta}</Button>
            <a
              href={doctor.instagram}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cream/80 px-6 py-3 text-sm font-medium text-cocoa ring-1 ring-cocoa/25 transition-[color,background-color,scale] duration-200 ease-press active:scale-[0.97] hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
            >
              <Icon name="instagram" className="size-4" />
              {doctor.instagramHandle}
            </a>
          </div>
        </div>
        <Placeholder label="Mapa da clínica" ratio="16/9" className="rounded-3xl lg:aspect-[4/3]" />
      </div>
    </section>
  );
}
