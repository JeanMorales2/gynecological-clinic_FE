import { Text, View } from "@react-pdf/renderer";
import type { UsgObstetricoData } from "../../types";
import { KeyVal, pdfStyles, PdfTable, Section, val } from "../primitives";

export function UsgObstetricoPdfContent({ data }: { data: UsgObstetricoData }) {
  const sexDisplay =
    data.sexo === "Varón"
      ? "Varón: [X]   Mujer: [ ]"
      : data.sexo === "Mujer"
        ? "Varón: [ ]   Mujer: [X]"
        : "Varón: [ ]   Mujer: [ ]";

  return (
    <>
      <Section title="Parámetros biométricos" wrap={false}>
        <PdfTable
          columns={[
            { header: "Parámetro", flex: 1.3 },
            { header: "Medida (mm)", flex: 1, align: "center" },
            { header: "Edad Gestacional (SG)", flex: 1, align: "center" },
          ]}
          rows={[
            ["DBP", val(data.dbpMm, "____"), val(data.dbpSg, "____")],
            ["CC", val(data.ccMm, "____"), val(data.ccSg, "____")],
            ["CA", val(data.caMm, "____"), val(data.caSg, "____")],
            ["LF", val(data.lfMm, "____"), val(data.lfSg, "____")],
          ]}
        />

        <View style={[pdfStyles.kvRow, { marginTop: 4 }]}>
          <KeyVal
            label="Peso fetal estimado"
            value={`+/- ${val(data.pesoFetalEstimadoGr, "____")} gr.`}
          />
          <KeyVal
            label="Fetometría promedio"
            value={val(data.fetometriaPromedio)}
          />
        </View>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="Percentil" value={val(data.percentil)} />
          <KeyVal label="Sexo fetal" value={sexDisplay} />
        </View>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="Presentación" third value={val(data.presentacion)} />
          <KeyVal label="Situación" third value={val(data.situacion)} />
          <KeyVal label="Posición" third value={val(data.posicion)} />
        </View>
        <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
          <KeyVal
            label="Mov. corporales y respiratorios"
            value={val(data.movCorporalesRespiratorios, "adecuado")}
          />
        </View>
      </Section>

      <Section title="Evaluación anatómica, placenta y cérvix" wrap={false}>
        <View style={pdfStyles.kvRow}>
          <KeyVal
            label="Corazón · Lateralidad"
            value={val(data.lateralidad, "levocardia")}
          />
          <KeyVal label="FCF" value={`${val(data.fcfLpm, "____")} lpm`} />
        </View>
        <View style={pdfStyles.kvRow}>
          <KeyVal
            label="Cámara gástrica y Vejiga"
            value={val(data.camaraGastricaYVejiga, "presente insitu")}
          />
          <KeyVal
            label="Riñones"
            value={val(data.rinones, "de aspecto normal")}
          />
        </View>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="Placenta" value={val(data.placenta)} />
          <KeyVal
            label="Líquido amniótico cualitativamente"
            value={val(data.liquidoAmnioticoCualitativo)}
          />
        </View>
        <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
          <KeyVal label="Bolsillo único" third value={val(data.bolsilloUnico)} />
          <KeyVal label="ILA" third value={val(data.ila)} />
          <KeyVal
            label="Longitud cervical"
            third
            value={val(data.longitudCervical)}
          />
        </View>
      </Section>

      <Section title="Flujometría Doppler" wrap={false}>
        <PdfTable
          columns={[
            { header: "Estructura", flex: 1.6 },
            { header: "Valor IP", flex: 1, align: "center" },
            { header: "Resultado / Percentil", flex: 1.4, align: "center" },
          ]}
          rows={data.doppler.map((row) => [
            row.estructura,
            val(row.valorIp, "____"),
            val(row.resultado, "____"),
          ])}
        />
      </Section>

      {data.conclusion.trim() ? (
        <Section title="Conclusión / Observaciones" wrap={false}>
          <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
            {data.conclusion}
          </Text>
        </Section>
      ) : null}
    </>
  );
}
