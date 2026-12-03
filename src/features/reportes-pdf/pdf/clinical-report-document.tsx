import { Document } from "@react-pdf/renderer";
import { REPORT_TEMPLATES } from "../defaults";
import type {
  PageSizeOption,
  ReportBundleState,
  ReportPrintConfig,
  ReportType,
  UltrasoundReportType,
} from "../types";
import { ClinicalPdfPage } from "./primitives";
import { ColposcopiaPdfContent } from "./templates/colposcopia-pdf";
import { EstructuralSegundoTrimestrePdfContent } from "./templates/estructural-segundo-trimestre-pdf";
import { UsgGemelarPdfContent } from "./templates/usg-gemelar-pdf";
import { UsgObstetricoPdfContent } from "./templates/usg-obstetrico-pdf";
import { UsgObstetricoTempranoPdfContent } from "./templates/usg-obstetrico-temprano-pdf";
import { UsgPelvicoPdfContent } from "./templates/usg-pelvico-pdf";
import { UsPrimerTrimestrePdfContent } from "./templates/us-primer-trimestre-pdf";

export type ClinicalReportDocumentProps = {
  printConfig: ReportPrintConfig;
  data: ReportBundleState;
  logoSrc: string;
  pageSize: PageSizeOption;
};

function renderUltrasoundByType(
  type: UltrasoundReportType,
  data: ReportBundleState,
) {
  switch (type) {
    case "usg-pelvico":
      return <UsgPelvicoPdfContent data={data["usg-pelvico"]} />;
    case "usg-obstetrico-temprano":
      return (
        <UsgObstetricoTempranoPdfContent
          data={data["usg-obstetrico-temprano"]}
        />
      );
    case "usg-obstetrico":
      return <UsgObstetricoPdfContent data={data["usg-obstetrico"]} />;
    case "us-primer-trimestre":
      return (
        <UsPrimerTrimestrePdfContent data={data["us-primer-trimestre"]} />
      );
    case "estructural-segundo-trimestre":
      return (
        <EstructuralSegundoTrimestrePdfContent
          data={data["estructural-segundo-trimestre"]}
        />
      );
    case "usg-gemelar":
      return <UsgGemelarPdfContent data={data["usg-gemelar"]} />;
  }
}

/** Contenido (sin encabezado ni firma) de un informe de cualquier tipo, para armar documentos compuestos. */
export function renderStudyContent(tipo: ReportType, data: ReportBundleState) {
  return tipo === "colposcopia" ? <ColposcopiaPdfContent data={data.colposcopia} /> : renderUltrasoundByType(tipo, data);
}

export function resolvePdfHeaderTitle(printConfig: ReportPrintConfig): {
  title: string;
  pdfTitle: string;
} {
  const id = printConfig.mode === "colposcopia" ? "colposcopia" : printConfig.ultrasoundType;
  const meta = REPORT_TEMPLATES.find((item) => item.id === id) ?? REPORT_TEMPLATES[0];
  return { title: meta.title, pdfTitle: meta.pdfTitle };
}

export function buildClinicalReportDocument({
  printConfig,
  data,
  logoSrc,
  pageSize,
}: ClinicalReportDocumentProps) {
  const { title, pdfTitle } = resolvePdfHeaderTitle(printConfig);

  return (
    <Document
      author={data.header.medicoRealiza || "Dra. María Isabela Pavón"}
      creator="Software Ginecología — Dra. María Isabela Pavón"
      subject={pdfTitle}
      title={`${title} - ${data.header.pacienteNombre || "Plantilla"}`}
    >
      <ClinicalPdfPage
        header={data.header}
        logoSrc={logoSrc}
        pageSize={pageSize}
        title={pdfTitle}
      >
        {printConfig.mode === "colposcopia" ? (
          <ColposcopiaPdfContent data={data.colposcopia} />
        ) : (
          renderUltrasoundByType(printConfig.ultrasoundType, data)
        )}
      </ClinicalPdfPage>
    </Document>
  );
}

export function ClinicalReportDocument(props: ClinicalReportDocumentProps) {
  return buildClinicalReportDocument(props);
}
