import { SELECT_PROCEDURE_EVENT, type ProcedureId } from "@/content/site";

/** Pede à seção Especialidades que abra a aba do procedimento. */
export const selectProcedure = (id: ProcedureId) =>
  window.dispatchEvent(new CustomEvent(SELECT_PROCEDURE_EVENT, { detail: id }));
