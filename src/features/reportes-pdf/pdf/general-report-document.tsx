import { Document } from "@react-pdf/renderer";
import { REPORT_TEMPLATES } from "../defaults";
import type { ConsultaResumenData, PageSizeOption, ReportBundleState, ReportType, StudyHeaderData } from "../types";
import { renderStudyContent } from "./clinical-report-document";
import { formatDisplayDate, ClinicalPdfPage } from "./primitives";
import { ConsultaResumenPdfContent } from "./templates/consulta-resumen-pdf";

export type GeneralReportStudy = { tipo: ReportType; bundle: ReportBundleState };

const templateMeta = (tipo: ReportType) => REPORT_TEMPLATES.find((item) => item.id === tipo) ?? REPORT_TEMPLATES[0];

function studyPages(estudios: GeneralReportStudy[], logoSrc: string, pageSize: PageSizeOption) {
  return estudios.map((estudio, position) => (
    <ClinicalPdfPage
      header={estudio.bundle.header}
      key={`${estudio.tipo}-${position}`}
      logoSrc={logoSrc}
      pageSize={pageSize}
      title={templateMeta(estudio.tipo).pdfTitle}
    >
      {renderStudyContent(estudio.tipo, estudio.bundle)}
    </ClinicalPdfPage>
  ));
}

/**
 * Uno o varios estudios del mismo tipo en un solo archivo: cada uno con su propio encabezado,
 * contenido y firma, exactamente como se imprime por separado.
 */
export function buildStudiesReportDocument({
  estudios,
  subject,
  logoSrc,
  pageSize,
}: {
  estudios: GeneralReportStudy[];
  subject: string;
  logoSrc: string;
  pageSize: PageSizeOption;
}) {
  const first = estudios[0]?.bundle.header;
  return (
    <Document
      author={first?.medicoRealiza || "Dra. María Isabela Pavón"}
      creator="Software Ginecología — Dra. María Isabela Pavón"
      subject={subject}
      title={`${subject} - ${first?.pacienteNombre || "Plantilla"}`}
    >
      {studyPages(estudios, logoSrc, pageSize)}
    </Document>
  );
}

/**
 * PDF "General": una portada con el resumen de la consulta y, a continuación, cada estudio
 * realizado en esa consulta con su propio encabezado, exactamente como se imprime por separado.
 */
export function buildGeneralReportDocument({
  header,
  consulta,
  estudios,
  logoSrc,
  pageSize,
}: {
  header: StudyHeaderData;
  consulta: ConsultaResumenData;
  estudios: GeneralReportStudy[];
  logoSrc: string;
  pageSize: PageSizeOption;
}) {
  const index = estudios.map((e) => ({ title: templateMeta(e.tipo).title, fecha: formatDisplayDate(e.bundle.header.fechaEstudio), isUltrasound: e.tipo !== "colposcopia" }));

  return (
    <Document
      author={header.medicoRealiza || "Dra. María Isabela Pavón"}
      creator="Software Ginecología — Dra. María Isabela Pavón"
      subject="INFORME GENERAL DE CONSULTA"
      title={`Informe general - ${header.pacienteNombre || "Plantilla"}`}
    >
      <ClinicalPdfPage header={{ ...header, observacionesGenerales: "" }} logoSrc={logoSrc} pageSize={pageSize} title="INFORME DE CONSULTA MÉDICA">
        <ConsultaResumenPdfContent consulta={consulta} estudios={index} />
      </ClinicalPdfPage>

      {studyPages(estudios, logoSrc, pageSize)}
    </Document>
  );
}
