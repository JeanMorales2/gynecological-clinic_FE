import { Text } from "@react-pdf/renderer";
import type { UsgObstetricoTempranoData } from "../../types";
import { pdfStyles, Section, val } from "../primitives";

export function UsgObstetricoTempranoPdfContent({
  data,
}: {
  data: UsgObstetricoTempranoData;
}) {
  return (
    <>
      <Section title="Técnica" wrap={false}>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          {val(data.tecnica)}
        </Text>
      </Section>

      <Section title="Hallazgos">
        <Text style={pdfStyles.paragraph}>
          Útero en {val(data.uteroPosicion, "anteversión")},{" "}
          {val(data.uteroDescripcion)} y cuyo diámetro medio es de{" "}
          {val(data.diametroMedioSacoMm, "____")} mm. En su interior se observa
          embrión con actividad cardíaca visible (
          {val(data.actividadCardiacaLpm, "____")} LPM). La longitud cráneo cola
          es de {val(data.longitudCraneoColaMm, "____")} mm, que corresponde a
          una edad gestacional de {val(data.edadGestacionalSemanas, "__")}{" "}
          semanas y {val(data.edadGestacionalDias, "__")} días, con FPP{" "}
          {val(data.fpp, "__/__/____")}. Saco vitelino es{" "}
          {val(data.sacoVitelinoAspecto, "normal")}, mide{" "}
          {val(data.sacoVitelinoMm, "____")} mm.
        </Text>

        <Text style={pdfStyles.paragraph}>
          {val(data.liquidoAmnioticoYCervix)}
        </Text>

        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          {val(data.masasAnexiales)}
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
