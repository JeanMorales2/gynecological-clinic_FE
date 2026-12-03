export {
  createDefaultReportBundle,
  REPORT_TEMPLATES,
} from "./defaults";
export { ClinicalReportDocument } from "./pdf/clinical-report-document";
export type {
  ColposcopiaData,
  EstructuralSegundoTrimestreData,
  PageSizeOption,
  ReportBundleState,
  ReportTemplateMeta,
  ReportType,
  StudyHeaderData,
  UsgGemelarData,
  UsgObstetricoData,
  UsgObstetricoTempranoData,
  UsgPelvicoData,
  UsPrimerTrimestreData,
} from "./types";
export {
  buildReportFilename,
  downloadClinicalReportPdf,
  generateClinicalReportBlob,
  printClinicalReportPdf,
} from "./utils/pdf-actions";
