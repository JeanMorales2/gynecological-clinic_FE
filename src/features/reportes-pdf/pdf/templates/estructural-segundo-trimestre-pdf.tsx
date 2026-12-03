import { Text, View } from "@react-pdf/renderer";
import type { EstructuralSegundoTrimestreData } from "../../types";
import {
  CheckItem,
  KeyVal,
  pdfStyles,
  PdfTable,
  Section,
  val,
} from "../primitives";

export function EstructuralSegundoTrimestrePdfContent({
  data,
}: {
  data: EstructuralSegundoTrimestreData;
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

  const placentaUbicacion = [
    data.placenta.anterior ? "Anterior: [X]" : "Anterior: [ ]",
    data.placenta.posterior ? "Posterior: [X]" : "Posterior: [ ]",
    data.placenta.alta ? "Alta: [X]" : "Alta: [ ]",
    data.placenta.baja ? "Baja: [X]" : "Baja: [ ]",
  ].join("   ");

  const funnelingPct = [
    `<25%: ${data.medicionCervical.funnelingPorcentaje === "<25%" ? "[X]" : "[ ]"}`,
    `25-50%: ${data.medicionCervical.funnelingPorcentaje === "25-50%" ? "[X]" : "[ ]"}`,
    `>50%: ${data.medicionCervical.funnelingPorcentaje === ">50%" ? "[X]" : "[ ]"}`,
  ].join("   ");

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
                { header: "PARAM.", flex: 1.1 },
                { header: "MED (mm)", flex: 1, align: "center" },
                { header: "S.G.", flex: 0.8, align: "center" },
              ]}
              rows={[
                ["D.B.P.", val(data.dbp.medMm, "—"), val(data.dbp.sg, "—")],
                ["C.C.", val(data.cc.medMm, "—"), val(data.cc.sg, "—")],
                ["C.A.", val(data.ca.medMm, "—"), val(data.ca.sg, "—")],
                ["L.F.", val(data.lf.medMm, "—"), val(data.lf.sg, "—")],
                ["Cerebelo", `${val(data.cerebeloMm, "—")} mm`, "—"],
                ["P. Nucal", `${val(data.pNucalMm, "N/A")} mm`, "—"],
                ["C. Magna", `${val(data.cMagnaMm, "—")} mm`, "—"],
                [
                  "Húmero",
                  val(data.humero.medMm, "—"),
                  val(data.humero.sg, "—"),
                ],
                ["Radio", val(data.radio.medMm, "—"), val(data.radio.sg, "—")],
                [
                  "Cúbito",
                  val(data.cubito.medMm, "—"),
                  val(data.cubito.sg, "—"),
                ],
                ["Tibia", val(data.tibia.medMm, "—"), val(data.tibia.sg, "—")],
                [
                  "Peroné",
                  val(data.perone.medMm, "—"),
                  val(data.perone.sg, "—"),
                ],
              ]}
            />
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Fetometría promedio"
                value={val(data.fetometriaPromedio)}
              />
              <KeyVal label="Percentil" value={val(data.percentil)} />
            </View>
            <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
              <KeyVal
                label="Peso fetal estimado"
                value={`+/- ${val(data.pesoFetalEstimadoGr, "____")} gr.`}
              />
              <KeyVal label="FPP" value={val(data.fpp)} />
            </View>
          </Section>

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
            <Text
              style={[pdfStyles.paragraph, { marginTop: 4, marginBottom: 0 }]}
            >
              <Text style={pdfStyles.kvLabel}>Describir: </Text>
              {val(data.columna.describir, "—")}
            </Text>
          </Section>
        </View>

        <View style={pdfStyles.colHalf}>
          <Section title="Flujometría Doppler" wrap={false}>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Prom. A. Uterinas (p 95)"
                value={val(data.doppler.promAUterinas)}
              />
            </View>
            <CheckItem
              label="NOTCH A.UT DER"
              negative="Ausente"
              positive="Presente"
              value={data.doppler.notchAUtDer}
            />
            <CheckItem
              label="NOTCH A.UT IZQ"
              negative="Ausente"
              positive="Presente"
              value={data.doppler.notchAUtIzq}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4 }]}>
              <KeyVal label="ACM (p 5)" value={val(data.doppler.acm)} />
              <KeyVal label="A. Umb (p 95)" value={val(data.doppler.aUmb)} />
            </View>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Flujo diastólico ausente"
                value={val(data.doppler.flujoDiastolicoAusente)}
              />
              <KeyVal label="ICP (p 5)" value={val(data.doppler.icp)} />
            </View>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Istmo Aórtico"
                value={val(data.doppler.istmoAortico)}
              />
              <KeyVal
                label="Ductus venoso (p 95)"
                value={val(data.doppler.ductusVenoso)}
              />
            </View>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Estadio I/II"
                value={val(data.doppler.estadioIII)}
              />
              <KeyVal
                label="Estadio I/V"
                value={val(data.doppler.estadioIV)}
              />
            </View>
            <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
              <KeyVal
                label="Vena umbilical"
                value={val(data.doppler.venaUmbilical)}
              />
              <KeyVal label="Laminar" value={val(data.doppler.laminar)} />
            </View>
          </Section>

          <Section title="Tórax" wrap={false}>
            <CheckItem
              label="Ambos pulmones de tamaño normal"
              value={data.torax.pulmonesTamanoNormal}
            />
            <CheckItem
              label="Lesiones ocupantes de espacio"
              value={data.torax.lesionesOcupantesEspacio}
            />
            <CheckItem
              label="Presencia de masa quística y/o sólida"
              value={data.torax.masaQuisticaSolida}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4, marginBottom: 0 }]}>
              <KeyVal
                label="LHR/OE (calculadora fetal)"
                value={val(data.torax.lhrOe)}
              />
            </View>
          </Section>

          <Section title="Evaluación cardíaca" wrap={false}>
            <View style={pdfStyles.kvRow}>
              <KeyVal label="Situs" third value={val(data.corazon.situs)} />
              <KeyVal label="Apex" third value={val(data.corazon.apex)} />
              <KeyVal label="FCF" third value={val(data.corazon.fcf)} />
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
            <View style={[pdfStyles.kvRow, { marginTop: 3 }]}>
              <KeyVal
                label="Contractibilidad cardíaca"
                value={val(data.corazon.contractibilidadCardiaca)}
              />
            </View>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Tracto de salida VI"
                value={val(data.corazon.tractoSalidaVI)}
              />
              <KeyVal
                label="Tracto de salida VD"
                value={val(data.corazon.tractoSalidaVD)}
              />
            </View>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Corte 3 vasos"
                value={val(data.corazon.corte3Vasos)}
              />
              <KeyVal
                label="Corte 3 vasos tráquea"
                value={val(data.corazon.corte3VasosTraquea)}
              />
            </View>
            <View style={[pdfStyles.kvRow, { marginBottom: 0 }]}>
              <KeyVal label="Doppler" value={val(data.corazon.doppler)} />
            </View>
          </Section>
        </View>
      </View>

      <View break style={pdfStyles.twoColRow} wrap={false}>
        <View style={pdfStyles.colHalf}>
          <Section title="Cabeza">
            <CheckItem
              label="Integridad de los huesos del cráneo"
              value={data.cabeza.integridadHuesosCraneo}
            />
            <CheckItem label="Forma normal" value={data.cabeza.formaNormal} />
            <CheckItem
              label="Línea interhemisférica íntegra"
              value={data.cabeza.lineaInterhemisfericaIntegra}
            />
            <CheckItem
              label="Hemisferios cerebrales simétricos"
              value={data.cabeza.hemisferiosSimetricos}
            />
            <CheckItem
              label="Identifica cavum del septum pellucidum"
              value={data.cabeza.cavumSeptumPellucidum}
            />
            <CheckItem
              label="Comunicación de astas anteriores"
              value={data.cabeza.comunicacionAstasAnteriores}
            />
            <CheckItem
              label="Astas frontales ventrículos lat. simétricas"
              value={data.cabeza.astasFrontalesSimetricas}
            />
            <CheckItem
              label="Plexos coroideos homogéneos"
              value={data.cabeza.plexosCoroideosHomogeneos}
            />
            <CheckItem
              extra={`Der: ${val(data.cabeza.atrioDerechoMm, "__")} mm · Izq: ${val(data.cabeza.atrioIzquierdoMm, "__")} mm`}
              label="Atrios ventriculares simétricos"
              value={data.cabeza.atriosVentricularesSimetricos}
            />
            <CheckItem
              label="Presencia de cristalinos"
              value={data.cabeza.presenciaCristalinos}
            />
            <CheckItem
              extra={`Mide ${val(data.cabeza.huesoNasalMm, "__")} mm`}
              label="Hueso nasal presente"
              value={data.cabeza.huesoNasalPresente}
            />
            <CheckItem label="Retrognatia" value={data.cabeza.retrognatia} />
            <CheckItem
              label="Labio superior"
              value={data.cabeza.labioSuperior}
            />
            <CheckItem
              label="Paladar íntegro"
              value={data.cabeza.paladarIntegro}
            />
          </Section>

          <Section title="Medición cervical" wrap={false}>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Longitud cervical"
                value={`${val(data.medicionCervical.longitudCervicalMm, "____")} mm`}
              />
              <KeyVal
                label="Forma"
                value={val(data.medicionCervical.forma)}
              />
            </View>
            <CheckItem
              label="Funneling"
              value={data.medicionCervical.funneling}
            />
            <Text style={[pdfStyles.paragraph, { marginTop: 3, marginBottom: 3 }]}>
              {funnelingPct}
            </Text>
            <CheckItem label="Sludge" value={data.medicionCervical.sludge} />
          </Section>
        </View>

        <View style={pdfStyles.colHalf}>
          <Section title="Abdomen">
            <CheckItem
              label="Pared abdominal íntegra"
              value={data.abdomen.paredAbdominalIntegra}
            />
            <CheckItem
              label="Inserción del cordón umbilical normal"
              value={data.abdomen.insercionCordonNormal}
            />
            <CheckItem
              label="Presencia de 3 vasos"
              value={data.abdomen.presencia3Vasos}
            />
            <CheckItem
              label="Presencia de arteria umbilical única"
              value={data.abdomen.arteriaUmbilicalUnica}
            />
            <CheckItem
              label="Cámara gástrica visible"
              value={data.abdomen.camaraGastricaVisible}
            />
            <CheckItem
              label="Vejiga urinaria visible"
              value={data.abdomen.vejigaUrinariaVisible}
            />
            <CheckItem
              label="Riñones de tamaño normal"
              value={data.abdomen.rinonesTamanoNormal}
            />
            <CheckItem
              label="Presencia de hidronefrosis"
              value={data.abdomen.presenciaHidronefrosis}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4, marginBottom: 0 }]}>
              <KeyVal
                label="Pelvis renal derecha"
                value={`${val(data.abdomen.pelvisRenalDerechaMm, "____")} mm`}
              />
              <KeyVal
                label="Pelvis renal izquierda"
                value={`${val(data.abdomen.pelvisRenalIzquierdaMm, "____")} mm`}
              />
            </View>
          </Section>

          <Section
            title="Hallazgos en miembros superiores e inferiores"
            wrap={false}
          >
            <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
              {val(data.hallazgosMiembros, "Sin hallazgos patológicos reportados.")}
            </Text>
          </Section>

          <Section title="Placenta y líquido amniótico" wrap={false}>
            <Text style={[pdfStyles.paragraph, { marginBottom: 3 }]}>
              <Text style={pdfStyles.kvLabel}>Inserción: </Text>
              {placentaUbicacion}
            </Text>
            <View style={pdfStyles.kvRow}>
              <KeyVal
                label="Grado de Grannum"
                value={val(data.placenta.gradoGrannum)}
              />
            </View>
            <CheckItem
              label="Calcificaciones patológicas"
              value={data.placenta.calcificacionesPatologicas}
            />
            <CheckItem
              label="Áreas de infartos"
              value={data.placenta.areasInfartos}
            />
            <CheckItem label="Hematomas" value={data.placenta.hematomas} />
            <CheckItem
              label="Líquido amniótico"
              negative="Anormal"
              positive="Normal"
              value={data.placenta.liquidoAmniotico}
            />
            <View style={[pdfStyles.kvRow, { marginTop: 4, marginBottom: 0 }]}>
              <KeyVal
                label="ILA"
                value={`${val(data.placenta.ilaCms, "____")} cms`}
              />
              <KeyVal
                label="Bolsón único"
                value={`${val(data.placenta.bolsonUnicoCms, "____")} cms`}
              />
            </View>
          </Section>
        </View>
      </View>


      <Section
        title="Riesgo para parto espontáneo o nacimiento por cesárea"
        wrap={false}
      >
        <Text style={pdfStyles.paragraph}>
          <Text style={pdfStyles.kvLabel}>
            a) Probabilidad de parto espontáneo en los siguientes 7-10 días:{" "}
          </Text>
          {val(data.riesgoParto.probPartoEspontaneo7a10Dias)}
        </Text>
        <Text style={pdfStyles.paragraph}>
          <Text style={pdfStyles.kvLabel}>
            b) Probabilidad de cesárea después de labor de parto espontánea:{" "}
          </Text>
          {val(data.riesgoParto.probCesareaPostLaborEspontanea)}
        </Text>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          <Text style={pdfStyles.kvLabel}>
            c) Probabilidad de cesárea luego de inducción:{" "}
          </Text>
          {val(data.riesgoParto.probCesareaPostInduccion)}
        </Text>
      </Section>
    </>
  );
}
