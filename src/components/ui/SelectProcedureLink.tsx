"use client";

import type { ReactNode } from "react";
import type { ProcedureId } from "@/content/site";
import { selectProcedure } from "@/lib/selectProcedure";

/** Link para Especialidades que já abre a aba do procedimento. */
export function SelectProcedureLink({ id, className, children }: { id: ProcedureId; className?: string; children: ReactNode }) {
  return (
    <a href="#especialidades" onClick={() => selectProcedure(id)} className={className}>
      {children}
    </a>
  );
}
