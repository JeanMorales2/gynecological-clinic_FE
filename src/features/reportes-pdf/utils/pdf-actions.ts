"use client";

import { pdf } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import logoDraPavon from "@/assets/logo-dra-pavon.png";
import {
  buildClinicalReportDocument,
  resolvePdfHeaderTitle,
} from "../pdf/clinical-report-document";
import type {
  PageSizeOption,
  ReportBundleState,
  ReportPrintConfig,
} from "../types";

export function resolveClinicLogoUrl(): string {
  if (typeof window === "undefined") return logoDraPavon.src;
  return new URL(logoDraPavon.src, window.location.origin).toString();
}

export function buildReportFilename(
  printConfig: ReportPrintConfig,
  pacienteNombre: string,
  fechaEstudio: string,
): string {
  const { title } = resolvePdfHeaderTitle(printConfig);
  const baseTitle = title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const patientSlug = pacienteNombre
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const datePart = fechaEstudio.trim() || "sin-fecha";
  return [baseTitle, patientSlug || "Plantilla", datePart]
    .filter(Boolean)
    .join("_")
    .concat(".pdf");
}

export async function generateClinicalReportBlob({
  printConfig,
  data,
  pageSize,
  logoSrc = resolveClinicLogoUrl(),
}: {
  printConfig: ReportPrintConfig;
  data: ReportBundleState;
  pageSize: PageSizeOption;
  logoSrc?: string;
}): Promise<Blob> {
  const element = buildClinicalReportDocument({
    data,
    logoSrc,
    pageSize,
    printConfig,
  });
  return pdf(element).toBlob();
}

/** Genera el PDF de un documento react-pdf ya armado (portada + estudios, varios estudios, etc.). */
export async function generateDocumentBlob(element: ReactElement): Promise<Blob> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return pdf(element as any).toBlob();
}

export function downloadPdfBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function printPdfBlob(blob: Blob) {
  const url = URL.createObjectURL(blob);
  const printFrame = document.createElement("iframe");
  printFrame.style.position = "fixed";
  printFrame.style.right = "0";
  printFrame.style.bottom = "0";
  printFrame.style.width = "0";
  printFrame.style.height = "0";
  printFrame.style.border = "0";
  printFrame.src = url;
  printFrame.onload = () => {
    try {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    window.setTimeout(() => {
      printFrame.remove();
      URL.revokeObjectURL(url);
    }, 60_000);
  };
  document.body.appendChild(printFrame);
}

export async function downloadClinicalReportPdf(params: {
  printConfig: ReportPrintConfig;
  data: ReportBundleState;
  pageSize: PageSizeOption;
}) {
  const blob = await generateClinicalReportBlob(params);
  downloadPdfBlob(
    blob,
    buildReportFilename(params.printConfig, params.data.header.pacienteNombre, params.data.header.fechaEstudio),
  );
}

export async function printClinicalReportPdf(params: {
  printConfig: ReportPrintConfig;
  data: ReportBundleState;
  pageSize: PageSizeOption;
}) {
  printPdfBlob(await generateClinicalReportBlob(params));
}
