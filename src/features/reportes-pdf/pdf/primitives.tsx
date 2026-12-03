import { Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import type { PageSizeOption, StudyHeaderData } from "../types";

export const PDF_COLORS = {
  primary: "#4B1F20",
  secondary: "#B4475A",
  accent: "#FFB0B8",
  border: "#F1CFD3",
  borderStrong: "#D9B3B8",
  boxBg: "#FDF6F7",
  softBg: "#F9E1E1",
  altRowBg: "#FCF8F8",
  text: "#2B1819",
  textMuted: "#6E5255",
  white: "#FFFFFF",
};

export const pdfStyles = StyleSheet.create({
  page: {
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 28,
    fontFamily: "Helvetica",
    fontSize: 8.8,
    color: PDF_COLORS.text,
    lineHeight: 1.35,
    backgroundColor: PDF_COLORS.white,
  },
  headerContainer: {
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexGrow: 1,
  },
  logo: {
    width: 68,
    height: 82,
    objectFit: "contain",
  },
  clinicBlock: {
    flexDirection: "column",
    gap: 2,
    flexShrink: 1,
  },
  doctorName: {
    fontSize: 12.5,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
  },
  specialty: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.secondary,
    letterSpacing: 0.9,
  },
  reportTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
    marginTop: 4,
  },
  headerMetaBox: {
    alignItems: "flex-end",
    gap: 2,
  },
  metaLabel: {
    fontSize: 7.5,
    color: PDF_COLORS.textMuted,
  },
  metaValue: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
  },
  headerRule: {
    marginTop: 6,
    height: 1.5,
    backgroundColor: PDF_COLORS.primary,
  },
  headerSubRule: {
    marginTop: 2,
    height: 0.6,
    backgroundColor: PDF_COLORS.accent,
  },
  sectionWrap: {
    marginBottom: 5,
  },
  sectionBanner: {
    backgroundColor: PDF_COLORS.primary,
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  sectionBannerText: {
    fontSize: 8.2,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.white,
    letterSpacing: 0.5,
  },
  box: {
    borderWidth: 0.8,
    borderColor: PDF_COLORS.borderStrong,
    backgroundColor: PDF_COLORS.white,
    padding: 6,
    borderRadius: 3,
  },
  boxAttached: {
    borderWidth: 0.8,
    borderTopWidth: 0,
    borderColor: PDF_COLORS.borderStrong,
    backgroundColor: PDF_COLORS.white,
    padding: 6,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  tintedBox: {
    borderWidth: 0.8,
    borderColor: PDF_COLORS.borderStrong,
    backgroundColor: PDF_COLORS.boxBg,
    padding: 6,
    borderRadius: 3,
  },
  paragraph: {
    fontSize: 9,
    color: PDF_COLORS.text,
    marginBottom: 4,
    textAlign: "justify",
  },
  subTitle: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
    marginTop: 4,
    marginBottom: 3,
  },
  kvRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 3,
  },
  kvCell: {
    flexDirection: "row",
    flexBasis: "48%",
    flexGrow: 1,
    gap: 4,
  },
  kvCellThird: {
    flexDirection: "row",
    flexBasis: "30%",
    flexGrow: 1,
    gap: 4,
  },
  kvLabel: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
  },
  kvValue: {
    fontSize: 8.5,
    color: PDF_COLORS.text,
    flexShrink: 1,
  },
  twoColRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "flex-start",
  },
  colHalf: {
    flex: 1,
  },
  table: {
    borderWidth: 0.8,
    borderColor: PDF_COLORS.borderStrong,
    borderRadius: 2,
    overflow: "hidden",
    marginTop: 2,
    marginBottom: 4,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: PDF_COLORS.softBg,
    borderBottomWidth: 0.8,
    borderBottomColor: PDF_COLORS.borderStrong,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: PDF_COLORS.border,
  },
  tableRowAlt: {
    flexDirection: "row",
    backgroundColor: PDF_COLORS.altRowBg,
    borderBottomWidth: 0.5,
    borderBottomColor: PDF_COLORS.border,
  },
  tableRowLast: {
    flexDirection: "row",
  },
  tableHeaderCell: {
    paddingVertical: 3,
    paddingHorizontal: 5,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
  },
  tableCell: {
    paddingVertical: 2.3,
    paddingHorizontal: 5,
    fontSize: 8.1,
    color: PDF_COLORS.text,
  },
  checkRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
    borderBottomWidth: 0.4,
    borderBottomColor: PDF_COLORS.border,
    gap: 6,
  },
  checkLabel: {
    fontSize: 8.2,
    color: PDF_COLORS.text,
    flex: 1,
  },
  checkValue: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
    textAlign: "right",
  },
  signatureBlock: {
    marginTop: 4,
    alignItems: "center",
  },
  signatureLine: {
    width: 210,
    height: 0.8,
    backgroundColor: PDF_COLORS.primary,
    marginBottom: 4,
  },
  signatureTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: PDF_COLORS.primary,
  },
  signatureSub: {
    fontSize: 7.8,
    color: PDF_COLORS.textMuted,
  },
  footer: {
    position: "absolute",
    bottom: 14,
    left: 28,
    right: 28,
    height: 18,
    borderTopWidth: 0.6,
    borderTopColor: PDF_COLORS.borderStrong,
    paddingTop: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 7.5,
    color: PDF_COLORS.textMuted,
  },
});

export function val(value: string | undefined | null, fallback = "________"): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate?.trim()) return "____/____/________";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function formatYesNoChoice(
  value: string,
  positiveLabel = "SI",
  negativeLabel = "NO",
): string {
  if (value === positiveLabel) return `[X] ${positiveLabel}   [ ] ${negativeLabel}`;
  if (value === negativeLabel) return `[ ] ${positiveLabel}   [X] ${negativeLabel}`;
  return `[ ] ${positiveLabel}   [ ] ${negativeLabel}`;
}

export function Section({
  title,
  children,
  wrap = true,
}: {
  title: string;
  children: ReactNode;
  wrap?: boolean;
}) {
  return (
    <View style={pdfStyles.sectionWrap} wrap={wrap}>
      <View style={pdfStyles.sectionBanner}>
        <Text style={pdfStyles.sectionBannerText}>{title.toUpperCase()}</Text>
      </View>
      <View style={pdfStyles.boxAttached}>{children}</View>
    </View>
  );
}

export function KeyVal({
  label,
  value,
  third = false,
}: {
  label: string;
  value: string;
  third?: boolean;
}) {
  return (
    <View style={third ? pdfStyles.kvCellThird : pdfStyles.kvCell}>
      <Text style={pdfStyles.kvLabel}>{label}:</Text>
      <Text style={pdfStyles.kvValue}>{value}</Text>
    </View>
  );
}

export function CheckItem({
  label,
  value,
  positive = "SI",
  negative = "NO",
  extra,
}: {
  label: string;
  value: string;
  positive?: string;
  negative?: string;
  extra?: string;
}) {
  return (
    <View style={pdfStyles.checkRow}>
      <Text style={pdfStyles.checkLabel}>
        {label}
        {extra ? ` (${extra})` : ""}
      </Text>
      <Text style={pdfStyles.checkValue}>
        {formatYesNoChoice(value, positive, negative)}
      </Text>
    </View>
  );
}

export type TableColumnDef = {
  header: string;
  flex?: number;
  width?: number;
  align?: "left" | "center" | "right";
};

export function PdfTable({
  columns,
  rows,
}: {
  columns: TableColumnDef[];
  rows: string[][];
}) {
  return (
    <View style={pdfStyles.table}>
      <View style={pdfStyles.tableHeaderRow}>
        {columns.map((col, idx) => (
          <Text
            key={idx}
            style={[
              pdfStyles.tableHeaderCell,
              col.width ? { width: col.width } : { flex: col.flex ?? 1 },
              col.align ? { textAlign: col.align } : {},
            ]}
          >
            {col.header}
          </Text>
        ))}
      </View>
      {rows.map((row, rIdx) => {
        const isLast = rIdx === rows.length - 1;
        const rowStyle = isLast
          ? [
              pdfStyles.tableRowLast,
              rIdx % 2 === 1 ? { backgroundColor: PDF_COLORS.altRowBg } : {},
            ]
          : rIdx % 2 === 1
            ? pdfStyles.tableRowAlt
            : pdfStyles.tableRow;

        return (
          <View key={rIdx} style={rowStyle} wrap={false}>
            {columns.map((col, cIdx) => (
              <Text
                key={cIdx}
                style={[
                  pdfStyles.tableCell,
                  col.width ? { width: col.width } : { flex: col.flex ?? 1 },
                  col.align ? { textAlign: col.align } : {},
                  cIdx === 0 ? { fontFamily: "Helvetica-Bold" } : {},
                ]}
              >
                {row[cIdx] ?? ""}
              </Text>
            ))}
          </View>
        );
      })}
    </View>
  );
}

export function ClinicalPdfPage({
  title,
  header,
  logoSrc,
  pageSize,
  children,
}: {
  title: string;
  header: StudyHeaderData;
  logoSrc: string;
  pageSize: PageSizeOption;
  children: ReactNode;
}) {
  return (
    <Page size={pageSize} style={pdfStyles.page}>
      <View fixed style={pdfStyles.footer}>
        <Text style={pdfStyles.footerText}>
          Dra. María Isabela Pavón — Ginecóloga y Obstetra
        </Text>
        <Text
          render={({ pageNumber, totalPages }) =>
            `Página ${pageNumber} de ${totalPages}`
          }
          style={[pdfStyles.footerText, { minWidth: 80, textAlign: "right" }]}
        />
      </View>

      <View fixed style={pdfStyles.headerContainer}>
        <View style={pdfStyles.headerRow}>
          <View style={pdfStyles.headerLeft}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            {logoSrc ? <Image src={logoSrc} style={pdfStyles.logo} /> : null}
            <View style={pdfStyles.clinicBlock}>
              <Text style={pdfStyles.doctorName}>Dra. María Isabela Pavón</Text>
              <Text style={pdfStyles.specialty}>GINECÓLOGA Y OBSTETRA</Text>
              <Text style={pdfStyles.reportTitle}>{title}</Text>
            </View>
          </View>
          <View style={pdfStyles.headerMetaBox}>
            <Text style={pdfStyles.metaLabel}>Fecha del estudio</Text>
            <Text style={pdfStyles.metaValue}>
              {formatDisplayDate(header.fechaEstudio)}
            </Text>
            {header.expediente.trim() ? (
              <>
                <Text style={[pdfStyles.metaLabel, { marginTop: 3 }]}>
                  Expediente
                </Text>
                <Text style={pdfStyles.metaValue}>{header.expediente}</Text>
              </>
            ) : null}
          </View>
        </View>
        <View style={pdfStyles.headerRule} />
        <View style={pdfStyles.headerSubRule} />
      </View>

      <View style={[pdfStyles.tintedBox, { marginBottom: 8 }]} wrap={false}>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="Paciente" value={val(header.pacienteNombre, "__________________________")} />
          <KeyVal label="Edad" value={val(header.pacienteEdad, "______")} />
        </View>
        <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
          <KeyVal
            label="Médico que realiza"
            value={val(header.medicoRealiza, "Dra. María Isabela Pavón")}
          />
          <KeyVal
            label="FUM / Referencia"
            value={
              header.fum.trim() || header.medicoRefiere.trim()
                ? [
                    header.fum.trim() ? `FUM: ${formatDisplayDate(header.fum)}` : "",
                    header.medicoRefiere.trim() ? header.medicoRefiere.trim() : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")
                : "—"
            }
          />
        </View>
      </View>

      {children}

      {header.observacionesGenerales.trim() ? (
        <Section title="Observaciones generales" wrap={false}>
          <Text style={pdfStyles.paragraph}>{header.observacionesGenerales}</Text>
        </Section>
      ) : null}

      <View style={pdfStyles.signatureBlock} wrap={false}>
        <View style={pdfStyles.signatureLine} />
        <Text style={pdfStyles.signatureTitle}>
          {val(header.medicoRealiza, "Dra. María Isabela Pavón")}
        </Text>
        <Text style={pdfStyles.signatureSub}>
          Ginecología y Obstetricia · Firma y Sello
        </Text>
      </View>
    </Page>
  );
}
