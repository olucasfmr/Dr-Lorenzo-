import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { Results } from "@/components/sections/Results";
import { Specialties } from "@/components/sections/Specialties";
import { MethodZ } from "@/components/sections/MethodZ";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Cinematic } from "@/components/motion/Cinematic";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <Cinematic>
      <main>
        <Hero />
        <ServiceCards />
        <Results />
        <Specialties />
        <MethodZ />
        <About />
        {/* Depoimentos fora por enquanto: para voltar, importe Testimonials e recoloque <Testimonials /> aqui,
            e restaure os links "Depoimentos" no menu (header.method) e no rodapé (footer.doctorLinks) em site.ts. */}
        <Faq />
        <Contact />
      </main>
      <Footer />
      </Cinematic>
      <WhatsAppFloat />
    </>
  );
}
