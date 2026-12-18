import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { FooterGlow } from "@/components/ui/footer-glow";

export function Footer() {
  const { doctor, footer, contact, procedures, hero } = site;
  const booking = whatsappLink(hero.ctaMessage);
  return (
    <div className="bg-nude">
      <FooterGlow
        brand={<Logo className="!text-cream" />}
        description={footer.description}
        details={[
          { icon: Phone, text: doctor.phoneDisplay },
          { icon: Clock, text: contact.hours },
          { icon: MapPin, text: doctor.city },
        ]}
        socials={[
          { label: "Instagram", href: doctor.instagram, icon: <Icon name="instagram" className="size-5" /> },
          { label: "WhatsApp", href: booking, icon: <Icon name="whatsapp" className="size-5" /> },
        ]}
        columns={[
          { title: "Especialidades", links: procedures.map((p) => ({ label: p.name, href: "#especialidades", procedure: p.id })) },
          { title: "O Doutor", links: footer.doctorLinks },
          {
            title: "Atendimento",
            links: [{ label: "Agendar pelo WhatsApp", href: booking, external: true }, ...footer.careLinks],
          },
        ]}
        legal={`© ${doctor.copyrightYear} ${doctor.name} · ${doctor.registry} · ${footer.rights}`}
      />
    </div>
  );
}
