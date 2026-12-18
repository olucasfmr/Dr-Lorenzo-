"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { selectProcedure } from "@/lib/selectProcedure";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { NavbarMega, type NavMenu } from "@/components/ui/prestige-navbar-mega";
import { brandIcons, type BrandIconId } from "@/components/ui/brandIcons";

const leftMenus: NavMenu[] = [
  {
    label: site.nav.specialties.label,
    aside: site.nav.specialties.aside,
    items: site.procedures.map((p) => ({
      title: p.name,
      description: p.tagline,
      href: "#especialidades",
      icon: brandIcons[p.id],
      onSelect: () => selectProcedure(p.id),
    })),
  },
];

const rightMenus: NavMenu[] = [
  {
    label: site.nav.method.label,
    items: site.nav.method.items.map((i) => ({ title: i.title, description: i.description, href: i.href, icon: brandIcons[i.id as BrandIconId] })),
  },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <NavbarMega
      brand={<Logo />}
      leftMenus={leftMenus}
      rightMenus={rightMenus}
      rightLinks={site.nav.links}
      ctaLabel={site.hero.cta}
      ctaHref={whatsappLink(site.hero.ctaMessage)}
      ctaIcon={<Icon name="whatsapp" className="size-4" />}
      className={`transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-cream/95 shadow-[0_1px_0_rgb(107_76_53/0.08)] backdrop-blur" : "bg-cream"
      }`}
    />
  );
}
