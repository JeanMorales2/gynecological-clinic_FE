import { Text, View } from "@react-pdf/renderer";
import type { TwinFetusData, UsgGemelarData } from "../../types";
import { KeyVal, pdfStyles, PdfTable, Section, val } from "../primitives";

function FetusColumn({
  title,
  fetus,
}: {
  title: string;
  fetus: TwinFetusData;
}) {
  return (
    <Section title={title} wrap={false}>
      <PdfTable
        columns={[
          { header: "Parámetro", flex: 1 },
          { header: "Medida (mm)", flex: 1, align: "center" },
          { header: "SG", flex: 0.8, align: "center" },
        ]}
        rows={[
          ["DBP", val(fetus.dbpMm, "____"), val(fetus.dbpSg, "____")],
          ["CC", val(fetus.ccMm, "____"), val(fetus.ccSg, "____")],
          ["CA", val(fetus.caMm, "____"), val(fetus.caSg, "____")],
          ["LF", val(fetus.lfMm, "____"), val(fetus.lfSg, "____")],
        ]}
      />

      <View style={[pdfStyles.kvRow, { marginTop: 3 }]}>
        <KeyVal
          label="Peso fetal est."
          value={`+/- ${val(fetus.pesoFetalEstimadoGr, "____")} gr.`}
        />
      </View>
      <View style={pdfStyles.kvRow}>
        <KeyVal
          label="Fetometría prom."
          value={val(fetus.fetometriaPromedio)}
        />
        <KeyVal label="Percentil" value={val(fetus.percentil)} />
      </View>
      <View style={pdfStyles.kvRow}>
        <KeyVal
          label="Mov. corp. y resp."
          value={val(fetus.movCorporalesRespiratorios)}
        />
        <KeyVal label="FCF" value={val(fetus.fcf)} />
      </View>
      <View style={pdfStyles.kvRow}>
        <KeyVal
          label="Estómago y vejiga"
          value={val(fetus.estomagoYVejiga)}
        />
        <KeyVal label="IP art. umbilical" value={val(fetus.ipArtUmbilical)} />
      </View>
      <View style={pdfStyles.kvRow}>
        <KeyVal label="Presentación" value={val(fetus.presentacion)} />
        <KeyVal label="Situación" value={val(fetus.situacion)} />
      </View>
      <View style={pdfStyles.kvRow}>
        <KeyVal label="Posición" value={val(fetus.posicion)} />
        <KeyVal label="Placenta" value={val(fetus.placenta)} />
      </View>
      <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
        <KeyVal
          label="Líquido amniótico"
          value={val(fetus.liquidoAmnioticoCualitativo)}
        />
        <KeyVal label="Bolsillo único" value={val(fetus.bolsilloUnico)} />
      </View>
    </Section>
  );
}

export function UsgGemelarPdfContent({ data }: { data: UsgGemelarData }) {
  return (
    <>
      <Section title="Datos obstétricos y técnica" wrap={false}>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="SG por FUR" value={val(data.sgPorFur)} />
          <KeyVal
            label="SG por Ultrasonido"
            value={val(data.sgPorUltrasonido)}
          />
        </View>
        <View style={pdfStyles.kvRow}>
          <KeyVal
            label="Fórmula obstétrica"
            value={`Gestas: ${val(data.gestas, "__")}   Partos: ${val(data.partos, "__")}   Cesáreas: ${val(data.cesareas, "__")}   Abortos: ${val(data.abortos, "__")}`}
          />
        </View>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          <Text style={pdfStyles.kvLabel}>Técnica: </Text>
          {val(data.tecnica)}
        </Text>
      </Section>

      <View style={pdfStyles.twoColRow}>
        <View style={pdfStyles.colHalf}>
          <FetusColumn fetus={data.fetoA} title="Feto A" />
        </View>
        <View style={pdfStyles.colHalf}>
          <FetusColumn fetus={data.fetoB} title="Feto B" />
        </View>
      </View>

      <Section title="Concordancia ponderal y cérvix" wrap={false}>
        <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
          <KeyVal
            label="Diferencia de peso entre ambos (%)"
            value={val(data.diferenciaPesoPorcentaje)}
          />
          <KeyVal
            label="Longitud cervical"
            value={val(data.longitudCervical)}
          />
        </View>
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
