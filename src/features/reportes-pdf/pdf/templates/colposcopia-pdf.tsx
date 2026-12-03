import { Text, View } from "@react-pdf/renderer";
import type { ColposcopiaData } from "../../types";
import { KeyVal, pdfStyles, Section, val } from "../primitives";

export function ColposcopiaPdfContent({ data }: { data: ColposcopiaData }) {
  return (
    <>
      <Section title="Clasificación colposcópica" wrap={false}>
        <View style={pdfStyles.kvRow}>
          <KeyVal label="COLPOSCOPIA / SATISFACTORIA" value={val(data.satisfactoria)} />
          <KeyVal label="IDX COLP" value={val(data.idxColp)} />
        </View>
        <View style={[pdfStyles.kvRow, { marginBottom: 0, gap: 10 }]}>
          <KeyVal label="SSN 0.9%" third value={val(data.ssnResumen)} />
          <KeyVal label="IVAA" third value={val(data.ivaaResultado)} />
          <KeyVal label="LUGOL" third value={val(data.lugolResumen)} />
        </View>
      </Section>

      <Section title="Descripción de hallazgos">
        <Text style={pdfStyles.paragraph}>
          <Text style={pdfStyles.kvLabel}>• SSN 0.9%: </Text>
          {val(data.hallazgosSsn)}
        </Text>
        <Text style={pdfStyles.paragraph}>
          <Text style={pdfStyles.kvLabel}>• IVAA: </Text>
          {val(data.hallazgosIvaa)}
        </Text>
        <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
          <Text style={pdfStyles.kvLabel}>• LUGOL: </Text>
          {val(data.hallazgosLugol)}
        </Text>
      </Section>

      {data.conclusion.trim() ? (
        <Section title="Conclusión / Plan" wrap={false}>
          <Text style={[pdfStyles.paragraph, { marginBottom: 0 }]}>
            {data.conclusion}
          </Text>
        </Section>
      ) : null}
    </>
  );
}
