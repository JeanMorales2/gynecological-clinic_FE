import type { Consulta } from "@/features/consulta-medica";
import type { Patient } from "@/features/pacientes";
import { buildGeneralReportDocument, buildStudiesReportDocument } from "@/features/reportes-pdf/pdf/general-report-document";
import type { ConsultaResumenData } from "@/features/reportes-pdf/types";
import { generateDocumentBlob, resolveClinicLogoUrl } from "@/features/reportes-pdf/utils/pdf-actions";
import type { Estudio } from "../api";
import { bundleFromEstudio, buildNewStudyHeader } from "./estudio-bundle";

/** Los 3 PDF que se pueden imprimir desde una consulta. */
export type PrintKind = "ultrasonido" | "colposcopia" | "general";

export const PRINT_KIND_LABELS: Record<PrintKind, string> = {
  ultrasonido: "Ultrasonido",
  colposcopia: "Colposcopia",
  general: "General",
};

export function estudiosForKind(kind: PrintKind, estudios: Estudio[]): Estudio[] {
  if (kind === "ultrasonido") return estudios.filter((e) => e.categoria === "Ultrasonido");
  if (kind === "colposcopia") return estudios.filter((e) => e.categoria === "Colposcopia");
  return estudios;
}

function imcOf(consulta: Consulta): number | null {
  if (consulta.imc !== null) return consulta.imc;
  if (consulta.pesoKg === null || consulta.tallaCm === null || consulta.tallaCm <= 0) return null;
  const meters = consulta.tallaCm / 100;
  return Math.round((consulta.pesoKg / (meters * meters)) * 100) / 100;
}

export function consultaResumen(consulta: Consulta): ConsultaResumenData {
  return {
    fecha: consulta.fecha,
    presionSistolica: consulta.presionSistolica,
    presionDiastolica: consulta.presionDiastolica,
    pesoKg: consulta.pesoKg,
    tallaCm: consulta.tallaCm,
    imc: imcOf(consulta),
    motivoConsulta: consulta.motivoConsulta,
    padecimientoActual: consulta.padecimientoActual,
    hallazgosMamas: consulta.hallazgosMamas,
    hallazgosCervixGenitales: consulta.hallazgosCervixGenitales,
    hallazgosTactoBimanual: consulta.hallazgosTactoBimanual,
    ultrasonidoEndometrioMm: consulta.ultrasonidoEndometrioMm,
    ultrasonidoOvarioDerecho: consulta.ultrasonidoOvarioDerecho,
    ultrasonidoOvarioIzquierdo: consulta.ultrasonidoOvarioIzquierdo,
    ultrasonidoSacoGestacionalEmbrion: consulta.ultrasonidoSacoGestacionalEmbrion,
    diagnosticoCie: consulta.diagnosticoCie,
    diagnosticoDescripcion: consulta.diagnosticoDescripcion,
    estudiosSolicitados: consulta.estudiosSolicitados,
    indicacionesProximaCita: consulta.indicacionesProximaCita,
    medicamentos: [...consulta.prescriptionItems]
      .sort((a, b) => a.orden - b.orden)
      .map((item) => ({ medicamento: item.medicamento, dosis: item.dosis, via: item.via, frecuencia: item.frecuencia, duracionTexto: item.duracionTexto })),
  };
}

const slug = (value: string) =>
  value.trim().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");

export function printFilename(kind: PrintKind, patientName: string, fecha: string) {
  const base = kind === "general" ? "Informe_general" : kind === "ultrasonido" ? "Ultrasonido" : "Colposcopia";
  return [base, slug(patientName) || "Paciente", fecha || "sin-fecha"].join("_") + ".pdf";
}

/**
 * Arma el PDF de un tipo de impresión.
 * - ultrasonido / colposcopia: los estudios elegidos, cada uno con su encabezado y firma.
 * - general: portada con el resumen de la consulta + todos los estudios de la consulta.
 */
export async function buildPrintBlob({
  kind,
  estudios,
  consulta,
  patient,
}: {
  kind: PrintKind;
  estudios: Estudio[];
  consulta: Consulta;
  patient: Patient;
}): Promise<Blob> {
  const logoSrc = resolveClinicLogoUrl();
  const studies = estudios.map((e) => ({ tipo: e.tipo, bundle: bundleFromEstudio(e) }));
  const element =
    kind === "general"
      ? buildGeneralReportDocument({
          consulta: consultaResumen(consulta),
          estudios: studies,
          header: { ...buildNewStudyHeader(patient, consulta), observacionesGenerales: "" },
          logoSrc,
          pageSize: "LETTER",
        })
      : buildStudiesReportDocument({
          estudios: studies,
          logoSrc,
          pageSize: "LETTER",
          subject: kind === "ultrasonido" ? "INFORME DE ULTRASONIDO" : "INFORME DE COLPOSCOPIA",
        });
  return generateDocumentBlob(element);
}
