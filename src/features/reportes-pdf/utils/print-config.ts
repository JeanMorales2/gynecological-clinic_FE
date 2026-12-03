import type { ReportPrintConfig, ReportType } from "../types";

/** Configuración de impresión de un solo informe (el de ese tipo) para `pdf-actions`. */
export function printConfigForTipo(tipo: ReportType): ReportPrintConfig {
  if (tipo === "colposcopia") {
    return { mode: "colposcopia", ultrasoundType: "usg-pelvico" };
  }
  return { mode: "ultrasonido", ultrasoundType: tipo };
}
