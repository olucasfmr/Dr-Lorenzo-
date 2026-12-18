import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export function Hero() {
  const { hero } = site;
  return (
    <section id="inicio" className="relative scroll-mt-20 overflow-hidden bg-nude" aria-labelledby="hero-title">
      <div data-anim="parallax" aria-hidden="true" className="absolute inset-0 -top-20 bg-[radial-gradient(70%_80%_at_80%_30%,#e9ded8_0%,transparent_60%),radial-gradient(60%_70%_at_10%_90%,#c9b0a3_0%,transparent_65%)]" />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 pt-14 md:grid-cols-[1.25fr_0.75fr] md:gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-10 lg:pt-20">
        <div className="pb-2 md:pb-24 lg:pb-56">
          <h1 id="hero-title" className="font-serif text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl md:text-[2.4rem] lg:text-[4.4rem]">
            <span data-anim="line" className="block">{hero.titleStart}</span>
            <span data-anim="line" className="block italic text-cocoa">{hero.titleAccent}</span>
          </h1>
          <p data-anim="fade" className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink/90">
            {hero.text}
          </p>
          <div data-anim="fade" className="mt-8">
            <Button href={whatsappLink(hero.ctaMessage)}>{hero.cta}</Button>
          </div>
        </div>
        <div data-anim="portrait" className="relative mx-auto w-full max-w-xl self-end lg:-mr-10 lg:max-w-2xl">
          <Image src={hero.photo} alt={hero.image} width={1117} height={1408} sizes="(min-width: 1024px) 672px, (min-width: 768px) 40vw, 100vw" preload fetchPriority="high" className="h-auto w-full" />
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-20 w-full fill-cream lg:h-28">
        <path d="M0 120V60C240 110 480 120 720 90S1200 0 1440 30v90Z" />
      </svg>
    </section>
  );
}
