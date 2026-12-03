import { Text, View } from "@react-pdf/renderer";
import type { ConsultaResumenData } from "../../types";
import { KeyVal, pdfStyles, PdfTable, Section } from "../primitives";

export type EstudioIndexItem = { title: string; fecha: string; isUltrasound: boolean };

const filled = (value: string | null | undefined) => Boolean(value?.trim());
const num = (value: number | null, unit: string) => (value === null ? "—" : `${value} ${unit}`);

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", gap: 4, width: "25%" }}>
      <Text style={pdfStyles.kvLabel}>{label}:</Text>
      <Text style={pdfStyles.kvValue}>{value}</Text>
    </View>
  );
}

function Paragraph({ label, value }: { label: string; value: string | null }) {
  if (!filled(value)) return null;
  return (
    <Text style={pdfStyles.paragraph}>
      <Text style={pdfStyles.kvLabel}>{label}: </Text>
      {value}
    </Text>
  );
}

/** Portada del PDF "General": resumen de la consulta. Solo imprime las secciones que tienen datos. */
export function ConsultaResumenPdfContent({
  consulta,
  estudios,
}: {
  consulta: ConsultaResumenData;
  estudios: EstudioIndexItem[];
}) {
  const hasVitals = [consulta.presionSistolica, consulta.presionDiastolica, consulta.pesoKg, consulta.tallaCm].some((v) => v !== null);
  const pressure =
    consulta.presionSistolica !== null && consulta.presionDiastolica !== null
      ? `${consulta.presionSistolica}/${consulta.presionDiastolica} mmHg`
      : "—";
  const hasExploration = filled(consulta.hallazgosMamas) || filled(consulta.hallazgosCervixGenitales) || filled(consulta.hallazgosTactoBimanual);
  // Si la consulta ya trae un ultrasonido completo como estudio, su resumen sería redundante.
  const hasUltrasoundStudy = estudios.some((e) => e.isUltrasound);
  const hasUltrasound =
    !hasUltrasoundStudy && (
    consulta.ultrasonidoEndometrioMm !== null ||
    filled(consulta.ultrasonidoOvarioDerecho) ||
    filled(consulta.ultrasonidoOvarioIzquierdo) ||
    filled(consulta.ultrasonidoSacoGestacionalEmbrion));
  const hasDiagnosis = filled(consulta.diagnosticoCie) || filled(consulta.diagnosticoDescripcion);

  return (
    <>
      {hasVitals ? (
        <Section title="Signos vitales" wrap={false}>
          <View style={{ flexDirection: "row" }}>
            <Cell label="Presión arterial" value={pressure} />
            <Cell label="Peso" value={num(consulta.pesoKg, "kg")} />
            <Cell label="Talla" value={num(consulta.tallaCm, "cm")} />
            <Cell label="IMC" value={consulta.imc === null ? "—" : String(consulta.imc)} />
          </View>
        </Section>
      ) : null}

      {filled(consulta.motivoConsulta) || filled(consulta.padecimientoActual) ? (
        <Section title="Motivo de consulta y padecimiento actual" wrap={false}>
          <Paragraph label="Motivo de consulta" value={consulta.motivoConsulta} />
          <Paragraph label="Padecimiento actual" value={consulta.padecimientoActual} />
        </Section>
      ) : null}

      {hasExploration ? (
        <Section title="Exploración física" wrap={false}>
          <Paragraph label="Mamas" value={consulta.hallazgosMamas} />
          <Paragraph label="Cérvix / genitales" value={consulta.hallazgosCervixGenitales} />
          <Paragraph label="Tacto bimanual" value={consulta.hallazgosTactoBimanual} />
        </Section>
      ) : null}

      {hasUltrasound ? (
        <Section title="Ultrasonido (resumen de la consulta)" wrap={false}>
          <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
            {consulta.ultrasonidoEndometrioMm !== null ? <KeyVal label="Endometrio" value={`${consulta.ultrasonidoEndometrioMm} mm`} /> : null}
            {filled(consulta.ultrasonidoOvarioDerecho) ? <KeyVal label="Ovario derecho" value={consulta.ultrasonidoOvarioDerecho as string} /> : null}
            {filled(consulta.ultrasonidoOvarioIzquierdo) ? <KeyVal label="Ovario izquierdo" value={consulta.ultrasonidoOvarioIzquierdo as string} /> : null}
            {filled(consulta.ultrasonidoSacoGestacionalEmbrion) ? <KeyVal label="Saco gestacional / embrión" value={consulta.ultrasonidoSacoGestacionalEmbrion as string} /> : null}
          </View>
        </Section>
      ) : null}

      {hasDiagnosis ? (
        <Section title="Diagnóstico" wrap={false}>
          <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
            {filled(consulta.diagnosticoCie) ? <Text style={pdfStyles.kvLabel}>{consulta.diagnosticoCie} — </Text> : null}
            {consulta.diagnosticoDescripcion ?? ""}
          </Text>
        </Section>
      ) : null}

      {consulta.medicamentos.length > 0 ? (
        <Section title="Tratamiento / Receta" wrap={false}>
          <PdfTable
            columns={[
              { header: "Medicamento", flex: 2 },
              { header: "Dosis", flex: 1 },
              { header: "Vía", flex: 0.8 },
              { header: "Frecuencia", flex: 1.2 },
              { header: "Duración", flex: 1 },
            ]}
            rows={consulta.medicamentos.map((m) => [m.medicamento, m.dosis, m.via, m.frecuencia, m.duracionTexto])}
          />
        </Section>
      ) : null}

      {filled(consulta.estudiosSolicitados) || filled(consulta.indicacionesProximaCita) ? (
        <Section title="Estudios solicitados e indicaciones" wrap={false}>
          <Paragraph label="Estudios solicitados" value={consulta.estudiosSolicitados} />
          <Paragraph label="Indicaciones / próxima cita" value={consulta.indicacionesProximaCita} />
        </Section>
      ) : null}

      {estudios.length > 0 ? (
        <Section title="Estudios realizados en esta consulta" wrap={false}>
          {estudios.map((e, index) => (
            <Text key={index} style={[pdfStyles.paragraph, { marginBottom: index === estudios.length - 1 ? 2 : 3 }]}>
              <Text style={pdfStyles.kvLabel}>• {e.title}</Text> — {e.fecha}
            </Text>
          ))}
          <Text style={[pdfStyles.paragraph, { marginBottom: 0, color: "#6E5255", fontSize: 8 }]}>
            Los informes completos se adjuntan a continuación.
          </Text>
        </Section>
      ) : null}
    </>
  );
}
