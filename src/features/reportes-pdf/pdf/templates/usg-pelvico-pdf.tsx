import { Text } from "@react-pdf/renderer";
import type { UsgPelvicoData } from "../../types";
import { pdfStyles, Section, val } from "../primitives";

export function UsgPelvicoPdfContent({ data }: { data: UsgPelvicoData }) {
  return (
    <>
      <Section title="Técnica" wrap={false}>
        <Text style={pdfStyles.paragraph}>
          {data.tecnicaIntro.trim()} {data.via}.
        </Text>
      </Section>

      <Section title="Hallazgos">
        <Text style={pdfStyles.paragraph}>
          Útero en {val(data.uteroPosicion, "anteversión")}{" "}
          {val(data.uteroDescripcion.replace(/\.+$/, ""))}. Mide{" "}
          {val(data.uteroLongitudinalMm, "____")} x{" "}
          {val(data.uteroAnteroposteriorMm, "____")} x{" "}
          {val(data.uteroTransversoMm, "____")} mm en sus ejes longitudinal,
          anteroposterior y transverso, respectivamente.
        </Text>

        <Text style={pdfStyles.paragraph}>
          El endometrio es {val(data.endometrioCaracteristicas)} y mide{" "}
          {val(data.endometrioMm, "____")} mm.
        </Text>

        <Text style={pdfStyles.paragraph}>
          {val(data.ovariosNotaGeneral)}
        </Text>

        <Text style={pdfStyles.paragraph}>
          El ovario derecho mide {val(data.ovarioDerechoMm, "____")} mm, con
          volumen de {val(data.ovarioDerechoVolMl, "____")} ml.
        </Text>

        <Text style={pdfStyles.paragraph}>
          El ovario izquierdo mide {val(data.ovarioIzquierdoMm, "____")} mm con
          volumen de {val(data.ovarioIzquierdoVolMl, "____")} ml.
        </Text>

        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          {val(data.liquidoLibre)}
        </Text>
      </Section>

      {data.conclusion.trim() ? (
        <Section title="Conclusión / Impresión diagnóstica" wrap={false}>
          <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
            {data.conclusion}
          </Text>
        </Section>
      ) : null}
    </>
  );
}
