import { Text, View } from "@react-pdf/renderer";
import type { UsPrimerTrimestreData } from "../../types";
import {
  CheckItem,
  KeyVal,
  pdfStyles,
  PdfTable,
  Section,
  val,
} from "../primitives";

export function UsPrimerTrimestrePdfContent({
  data,
}: {
  data: UsPrimerTrimestreData;
}) {
  const priorRows =
    data.ultrasonidosPrevios.length > 0
      ? data.ultrasonidosPrevios.map((r) => [
          val(r.fecha, "—"),
          val(r.sg, "-"),
          val(r.traspola, "-"),
          val(r.hallazgo, "-"),
        ])
      : [["—", "-", "-", "-"]];

  return (
    <>
      <Section title="Ultrasonidos previos y estática fetal" wrap={false}>
        <PdfTable
          columns={[
            { header: "FECHA", flex: 1 },
            { header: "S.G.", flex: 0.7, align: "center" },
            { header: "TRASPOLA.", flex: 0.8, align: "center" },
            { header: "HALLAZGO", flex: 1.8 },
          ]}
          rows={priorRows}
        />
        <View style={[pdfStyles.kvRow, { marginTop: 4, marginBottom: 0 }]}>
          <KeyVal label="PRESENTACIÓN" third value={val(data.presentacion)} />
          <KeyVal label="SITUACIÓN" third value={val(data.situacion)} />
          <KeyVal label="DORSO" third value={val(data.dorso)} />
        </View>
      </Section>

      <View style={pdfStyles.twoColRow} wrap={false}>
        <View style={pdfStyles.colHalf}>
          <Section title="Parámetros biométricos">
            <PdfTable
              columns={[
                { header: "PARAM.", flex: 1 },
                { header: "MED (mm)", flex: 1, align: "center" },
                { header: "S.G.", flex: 0.9, align: "center" },
              ]}
              rows={[
                ["L.C.R.", val(data.lcr.medMm, "—"), val(data.lcr.sg, "—")],
                ["D.B.P.", val(data.dbp.medMm, "—"), val(data.dbp.sg, "—")],
                ["C.C.", val(data.cc.medMm, "—"), val(data.cc.sg, "—")],
                ["C.A.", val(data.ca.medMm, "—"), val(data.ca.sg, "—")],
                ["L.F.", val(data.lf.medMm, "—"), val(data.lf.sg, "—")],
                ["T.N.", val(data.tn.medMm, "—"), val(data.tn.sg, "—")],
              ]}
            />
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Fetometría promedio/LCR"
                value={val(data.fetometriaPromedioLcr)}
              />
            </View>
            <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
              <KeyVal label="SG" value={val(data.fetometriaSg)} />
              <KeyVal label="FPP" value={val(data.fpp)} />
            </View>
          </Section>
        </View>

        <View style={pdfStyles.colHalf}>
          <Section title="Flujometría Doppler" wrap={false}>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Prom. A. Uterinas (p 95)"
                value={val(data.promAUterinas)}
              />
            </View>
            <CheckItem
              label="NOTCH A.UT DER"
              negative="Ausente"
              positive="Presente"
              value={data.notchAUtDer}
            />
            <CheckItem
              label="NOTCH A.UT IZQ"
              negative="Ausente"
              positive="Presente"
              value={data.notchAUtIzq}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4, marginBottom: 0 }]}>
              <KeyVal
                label="Ductus venoso (p 95)"
                value={val(data.ductusVenoso)}
              />
            </View>
          </Section>

          <Section title="Placenta y cérvix" wrap={false}>
            <CheckItem
              label="Líquido amniótico"
              negative="Anormal"
              positive="Normal"
              value={data.placenta.liquidoAmniotico}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4 }]}>
              <KeyVal
                label="Tamizaje para vasa previa"
                value={val(data.placenta.tamizajeVasaPrevia)}
              />
            </View>
            <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
              <KeyVal
                label="Longitud cervical"
                value={`${val(data.placenta.longitudCervicalMm, "____")} mm`}
              />
            </View>
          </Section>
        </View>
      </View>

      <View style={pdfStyles.twoColRow} wrap={false}>
        <View style={pdfStyles.colHalf}>
          <Section title="Cabeza">
            <CheckItem
              label="Integridad de los huesos del cráneo"
              value={data.cabeza.integridadHuesosCraneo}
            />
            <CheckItem label="Forma normal" value={data.cabeza.formaNormal} />
            <CheckItem
              label="Astas frontales ventrículos lat. simétricas"
              value={data.cabeza.astasFrontalesSimetricas}
            />
            <CheckItem
              label="Comunicación de astas anteriores"
              value={data.cabeza.comunicacionAstasAnteriores}
            />
            <CheckItem
              label="Plexos coroideos homogéneos"
              value={data.cabeza.plexosCoroideosHomogeneos}
            />
            <CheckItem
              extra={
                data.cabeza.huesoNasalMm.trim()
                  ? `Mide ${data.cabeza.huesoNasalMm} mm`
                  : "Mide ____ mm"
              }
              label="Hueso nasal presente"
              value={data.cabeza.huesoNasalPresente}
            />
          </Section>

          <Section title="Evaluación cardíaca" wrap={false}>
            <View style={pdfStyles.kvRow}>
              <KeyVal label="FCF" value={val(data.corazon.fcf)} />
            </View>
            <CheckItem
              label="Corte de 4 cámaras"
              negative="Anormal"
              positive="Normal"
              value={data.corazon.corte4Camaras}
            />
            <CheckItem
              label="Concordancia segmentos cardíacos (AV/VA)"
              value={data.corazon.concordanciaSegmentos}
            />
            <CheckItem
              label="Regurgitación tricuspídea"
              value={data.corazon.regurgitacionTricuspidea}
            />
          </Section>
        </View>

        <View style={pdfStyles.colHalf}>
          <Section title="Columna vertebral" wrap={false}>
            <CheckItem
              label="Cortes sagitales con piel íntegra"
              value={data.columna.cortesSagitalesPielIntegra}
            />
            <CheckItem
              label="Se identifica cono medular"
              value={data.columna.identificaConoMedular}
            />
            <CheckItem
              label="Integridad cuerpos vertebrales y procesos lat."
              value={data.columna.integridadCuerposVertebrales}
            />
            <CheckItem
              label="Signos intracraneales defecto cierre tubo neural"
              value={data.columna.signosIntracranealesTuboNeural}
            />
          </Section>

          <Section title="Abdomen" wrap={false}>
            <CheckItem
              label="Pared abdominal íntegra"
              value={data.abdomen.paredAbdominalIntegra}
            />
            <CheckItem
              label="Inserción del cordón umbilical normal"
              value={data.abdomen.insercionCordonNormal}
            />
            <CheckItem
              label="Cámara gástrica visible"
              value={data.abdomen.camaraGastricaVisible}
            />
            <CheckItem
              label="Vejiga urinaria visible"
              value={data.abdomen.vejigaUrinariaVisible}
            />
          </Section>
        </View>
      </View>

      <Section title="Riesgo para cromosomopatías" wrap={false}>
        <PdfTable
          columns={[
            { header: "Criterio", flex: 1.5 },
            { header: "Riesgo Trisomía 21", flex: 1, align: "center" },
            { header: "Riesgo Trisomía 18", flex: 1, align: "center" },
            { header: "Riesgo Trisomía 13", flex: 1, align: "center" },
          ]}
          rows={[
            [
              "Basal",
              `1: ${val(data.riesgoCromosomopatias.basal.t21, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basal.t18, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basal.t13, "____")}`,
            ],
            [
              "Basal + TN",
              `1: ${val(data.riesgoCromosomopatias.basalTn.t21, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basalTn.t18, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basalTn.t13, "____")}`,
            ],
            [
              "Basal + TN + Emergentes",
              `1: ${val(data.riesgoCromosomopatias.basalTnEmergentes.t21, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basalTnEmergentes.t18, "____")}`,
              `1: ${val(data.riesgoCromosomopatias.basalTnEmergentes.t13, "____")}`,
            ],
          ]}
        />
        <View style={pdfStyles.kvRow}>
          <KeyVal
            label="Clasificación de riesgo"
            value={`Alto: ${data.riesgoCromosomopatias.nivel === "Alto" ? "[X]" : "[ ]"}   Bajo: ${data.riesgoCromosomopatias.nivel === "Bajo" ? "[X]" : "[ ]"}   Intermedio: ${data.riesgoCromosomopatias.nivel === "Intermedio" ? "[X]" : "[ ]"}`}
          />
        </View>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          <Text style={pdfStyles.kvLabel}>Comentario: </Text>
          {val(data.riesgoCromosomopatias.comentario, "—")}
        </Text>
      </Section>

      <Section title="Riesgo para preeclampsia" wrap={false}>
        <PdfTable
          columns={[
            { header: "Patología", flex: 2 },
            { header: "Resultado", flex: 1, align: "center" },
          ]}
          rows={[
            [
              "Preeclampsia antes de 34 SG",
              `1: ${val(data.riesgoPreeclampsia.preeclampsiaAntes34Sg, "____")}`,
            ],
            [
              "Restricción del crecimiento",
              `1: ${val(data.riesgoPreeclampsia.restriccionCrecimiento, "____")}`,
            ],
            [
              "Parto Pretérmino",
              `1: ${val(data.riesgoPreeclampsia.partoPretermino, "____")}`,
            ],
          ]}
        />
        <View style={pdfStyles.kvRow}>
          <KeyVal
            label="Clasificación de riesgo"
            value={`Alto: ${data.riesgoPreeclampsia.nivel === "Alto" ? "[X]" : "[ ]"}   Bajo: ${data.riesgoPreeclampsia.nivel === "Bajo" ? "[X]" : "[ ]"}   Intermedio: ${data.riesgoPreeclampsia.nivel === "Intermedio" ? "[X]" : "[ ]"}`}
          />
        </View>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          <Text style={pdfStyles.kvLabel}>Comentario: </Text>
          {val(data.riesgoPreeclampsia.comentario, "—")}
        </Text>
      </Section>
    </>
  );
}
