import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function Button({
  href,
  children,
  variant = "primary",
  icon = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: boolean;
  className?: string;
}) {
  const external = href.startsWith("http");
  const styles =
    variant === "primary"
      ? "bg-cocoa text-cream hover:bg-ink"
      : "bg-cream/80 text-cocoa ring-1 ring-cocoa/25 hover:bg-cream";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-[color,background-color,scale] duration-200 ease-press active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa ${styles} ${className}`}
    >
      {icon && <Icon name="whatsapp" className="size-4" />}
      {children}
    </a>
  );
}
