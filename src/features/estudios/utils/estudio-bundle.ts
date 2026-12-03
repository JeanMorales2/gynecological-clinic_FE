import type { Consulta } from "@/features/consulta-medica";
import type { Patient } from "@/features/pacientes";
import { createDefaultReportBundle, REPORT_TEMPLATES } from "@/features/reportes-pdf/defaults";
import type { ReportBundleState, ReportType, StudyHeaderData } from "@/features/reportes-pdf/types";
import { calculateYears } from "@/features/reportes-pdf/utils/patient-header";
import type { Estudio, EstudioDatos } from "../api";

export type StudyBlock<T extends ReportType = ReportType> = ReportBundleState[T];

export function templateMeta(tipo: ReportType) {
  return REPORT_TEMPLATES.find((item) => item.id === tipo) ?? REPORT_TEMPLATES[0];
}

/** Encabezado inicial de un estudio nuevo: datos de la paciente y de la consulta ya cargados. */
export function buildNewStudyHeader(patient: Patient, consulta: Consulta): StudyHeaderData {
  const base = createDefaultReportBundle().header;
  const fechaEstudio = consulta.fecha;
  return {
    ...base,
    pacienteNombre: patient.nombreCompleto,
    pacienteEdad: calculateYears(patient.fechaNacimiento, fechaEstudio),
    fechaEstudio,
    expediente: patient.documentoIdentidad ?? "",
    fum: consulta.fum ?? patient.fum ?? "",
    medicoRefiere: consulta.motivoConsulta,
  };
}

/** Bloque de datos inicial de un tipo de estudio (con las frases normales pre-redactadas). */
export function buildNewStudyBlock(tipo: ReportType, patient: Patient): StudyBlock {
  const block = createDefaultReportBundle()[tipo];
  if (tipo === "usg-gemelar") {
    const twin = block as ReportBundleState["usg-gemelar"];
    return {
      ...twin,
      gestas: patient.gestas !== null ? String(patient.gestas) : twin.gestas,
      partos: patient.partos !== null ? String(patient.partos) : twin.partos,
      cesareas: patient.cesareas !== null ? String(patient.cesareas) : twin.cesareas,
      abortos: patient.abortos !== null ? String(patient.abortos) : twin.abortos,
    };
  }
  return block;
}

/**
 * Convierte lo guardado en el servidor en el modelo que consumen los formularios y el PDF. Mezcla
 * sobre los valores por defecto para que un estudio viejo siga abriendo si después se agrega un campo.
 */
export function bundleFromStudy(
  tipo: ReportType,
  datos: EstudioDatos,
  fechaEstudio: string,
): ReportBundleState {
  const defaults = createDefaultReportBundle();
  return {
    ...defaults,
    header: { ...defaults.header, ...datos.header, fechaEstudio },
    [tipo]: { ...defaults[tipo], ...(datos.data as object) },
  };
}

export function bundleFromEstudio(estudio: Estudio): ReportBundleState {
  return bundleFromStudy(estudio.tipo, estudio.datos, estudio.fechaEstudio);
}

/** Lo que se envía al guardar: el encabezado y solo el bloque del tipo de estudio. */
export function datosFromBundle(tipo: ReportType, bundle: ReportBundleState): EstudioDatos {
  return { header: bundle.header, data: bundle[tipo] };
}
