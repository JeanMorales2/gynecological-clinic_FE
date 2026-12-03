"use client";

import { Input } from "@/components/ui";
import type { TwinFetusData, UsgGemelarData } from "../../types";
import { FormSection, TextareaField } from "../form-controls";

function TwinFetusFields({
  title,
  fetus,
  onChange,
}: {
  title: string;
  fetus: TwinFetusData;
  onChange: (next: TwinFetusData) => void;
}) {
  return (
    <FormSection title={title}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          label="DBP (mm)"
          onChange={(e) => onChange({ ...fetus, dbpMm: e.target.value })}
          value={fetus.dbpMm}
        />
        <Input
          label="DBP (SG)"
          onChange={(e) => onChange({ ...fetus, dbpSg: e.target.value })}
          value={fetus.dbpSg}
        />
        <Input
          label="CC (mm)"
          onChange={(e) => onChange({ ...fetus, ccMm: e.target.value })}
          value={fetus.ccMm}
        />
        <Input
          label="CC (SG)"
          onChange={(e) => onChange({ ...fetus, ccSg: e.target.value })}
          value={fetus.ccSg}
        />
        <Input
          label="CA (mm)"
          onChange={(e) => onChange({ ...fetus, caMm: e.target.value })}
          value={fetus.caMm}
        />
        <Input
          label="CA (SG)"
          onChange={(e) => onChange({ ...fetus, caSg: e.target.value })}
          value={fetus.caSg}
        />
        <Input
          label="LF (mm)"
          onChange={(e) => onChange({ ...fetus, lfMm: e.target.value })}
          value={fetus.lfMm}
        />
        <Input
          label="LF (SG)"
          onChange={(e) => onChange({ ...fetus, lfSg: e.target.value })}
          value={fetus.lfSg}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Input
          label="Peso fetal estimado (gr)"
          onChange={(e) =>
            onChange({ ...fetus, pesoFetalEstimadoGr: e.target.value })
          }
          value={fetus.pesoFetalEstimadoGr}
        />
        <Input
          label="Fetometría promedio"
          onChange={(e) =>
            onChange({ ...fetus, fetometriaPromedio: e.target.value })
          }
          value={fetus.fetometriaPromedio}
        />
        <Input
          label="Percentil"
          onChange={(e) => onChange({ ...fetus, percentil: e.target.value })}
          value={fetus.percentil}
        />
        <Input
          label="Mov. corp. y respiratorios"
          onChange={(e) =>
            onChange({ ...fetus, movCorporalesRespiratorios: e.target.value })
          }
          value={fetus.movCorporalesRespiratorios}
        />
        <Input
          label="FCF"
          onChange={(e) => onChange({ ...fetus, fcf: e.target.value })}
          value={fetus.fcf}
        />
        <Input
          label="Estómago y vejiga"
          onChange={(e) =>
            onChange({ ...fetus, estomagoYVejiga: e.target.value })
          }
          value={fetus.estomagoYVejiga}
        />
        <Input
          label="IP art. umbilical"
          onChange={(e) =>
            onChange({ ...fetus, ipArtUmbilical: e.target.value })
          }
          value={fetus.ipArtUmbilical}
        />
        <Input
          label="Presentación"
          onChange={(e) => onChange({ ...fetus, presentacion: e.target.value })}
          value={fetus.presentacion}
        />
        <Input
          label="Situación"
          onChange={(e) => onChange({ ...fetus, situacion: e.target.value })}
          value={fetus.situacion}
        />
        <Input
          label="Posición"
          onChange={(e) => onChange({ ...fetus, posicion: e.target.value })}
          value={fetus.posicion}
        />
        <Input
          label="Placenta"
          onChange={(e) => onChange({ ...fetus, placenta: e.target.value })}
          value={fetus.placenta}
        />
        <Input
          label="Líquido amniótico cualitativo"
          onChange={(e) =>
            onChange({ ...fetus, liquidoAmnioticoCualitativo: e.target.value })
          }
          value={fetus.liquidoAmnioticoCualitativo}
        />
        <Input
          label="Bolsillo único"
          onChange={(e) =>
            onChange({ ...fetus, bolsilloUnico: e.target.value })
          }
          value={fetus.bolsilloUnico}
        />
      </div>
    </FormSection>
  );
}

export function UsgGemelarForm({
  data,
  onChange,
}: {
  data: UsgGemelarData;
  onChange: (next: UsgGemelarData) => void;
}) {
  function calculateDiscordance(a: TwinFetusData, b: TwinFetusData): string {
    const wa = Number(a.pesoFetalEstimadoGr);
    const wb = Number(b.pesoFetalEstimadoGr);
    if (!Number.isFinite(wa) || !Number.isFinite(wb) || Math.max(wa, wb) <= 0) {
      return data.diferenciaPesoPorcentaje;
    }
    const diff = (Math.abs(wa - wb) / Math.max(wa, wb)) * 100;
    return `${diff.toFixed(1)}%`;
  }

  return (
    <div className="space-y-4">
      <FormSection title="Datos obstétricos y técnica">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <Input
            label="SG por FUR"
            onChange={(e) => onChange({ ...data, sgPorFur: e.target.value })}
            value={data.sgPorFur}
          />
          <Input
            label="SG por US"
            onChange={(e) =>
              onChange({ ...data, sgPorUltrasonido: e.target.value })
            }
            value={data.sgPorUltrasonido}
          />
          <Input
            label="Gestas"
            onChange={(e) => onChange({ ...data, gestas: e.target.value })}
            value={data.gestas}
          />
          <Input
            label="Partos"
            onChange={(e) => onChange({ ...data, partos: e.target.value })}
            value={data.partos}
          />
          <Input
            label="Cesáreas"
            onChange={(e) => onChange({ ...data, cesareas: e.target.value })}
            value={data.cesareas}
          />
          <Input
            label="Abortos"
            onChange={(e) => onChange({ ...data, abortos: e.target.value })}
            value={data.abortos}
          />
        </div>
        <Input
          label="Técnica"
          onChange={(e) => onChange({ ...data, tecnica: e.target.value })}
          value={data.tecnica}
        />
      </FormSection>

      <TwinFetusFields
        fetus={data.fetoA}
        onChange={(fetoA) =>
          onChange({
            ...data,
            fetoA,
            diferenciaPesoPorcentaje: calculateDiscordance(fetoA, data.fetoB),
          })
        }
        title="Feto A"
      />

      <TwinFetusFields
        fetus={data.fetoB}
        onChange={(fetoB) =>
          onChange({
            ...data,
            fetoB,
            diferenciaPesoPorcentaje: calculateDiscordance(data.fetoA, fetoB),
          })
        }
        title="Feto B"
      />

      <FormSection title="Concordancia ponderal y cérvix">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Diferencia de peso entre ambos (%)"
            onChange={(e) =>
              onChange({ ...data, diferenciaPesoPorcentaje: e.target.value })
            }
            value={data.diferenciaPesoPorcentaje}
          />
          <Input
            label="Longitud cervical"
            onChange={(e) =>
              onChange({ ...data, longitudCervical: e.target.value })
            }
            value={data.longitudCervical}
          />
        </div>
        <TextareaField
          label="Conclusión / Observaciones (opcional)"
          onChange={(v) => onChange({ ...data, conclusion: v })}
          rows={2}
          value={data.conclusion}
        />
      </FormSection>
    </div>
  );
}
