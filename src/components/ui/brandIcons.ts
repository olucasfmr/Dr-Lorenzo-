import { Gem, Quote, ScanFace, Sparkles, Syringe, UserRound, type LucideIcon } from "lucide-react";

/** Ícones dos procedimentos e itens do site, iguais no menu e nos cards. */
export const brandIcons = {
  "full-face": ScanFace,
  botox: Syringe,
  "z-lips": Sparkles,
  metodo: Gem,
  doutor: UserRound,
  depoimentos: Quote,
} satisfies Record<string, LucideIcon>;

export type BrandIconId = keyof typeof brandIcons;
