"use client";

import { Input, Select } from "@/components/ui";
import type {
  ColposcopiaData,
  UsgObstetricoData,
  UsgObstetricoTempranoData,
  UsgPelvicoData,
} from "../../types";
import { FormSection, TextareaField } from "../form-controls";

export function UsgPelvicoForm({
  data,
  onChange,
}: {
  data: UsgPelvicoData;
  onChange: (next: UsgPelvicoData) => void;
}) {
  return (
    <div className="space-y-4">
      <FormSection title="Técnica">
        <div className="grid gap-3 sm:grid-cols-3">
          <Select
            label="Vía"
            onChange={(e) =>
              onChange({
                ...data,
                via: e.target.value as "transvaginal" | "transabdominal",
              })
            }
            options={[
              { label: "Transvaginal", value: "transvaginal" },
              { label: "Transabdominal", value: "transabdominal" },
            ]}
            value={data.via}
          />
          <div className="sm:col-span-2">
            <Input
              label="Descripción de técnica"
              onChange={(e) =>
                onChange({ ...data, tecnicaIntro: e.target.value })
              }
              value={data.tecnicaIntro}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Útero y endometrio">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Posición uterina"
            onChange={(e) =>
              onChange({ ...data, uteroPosicion: e.target.value })
            }
            value={data.uteroPosicion}
          />
          <Input
            label="Descripción miometrial / morfología"
            onChange={(e) =>
              onChange({ ...data, uteroDescripcion: e.target.value })
            }
            value={data.uteroDescripcion}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Eje longitudinal (mm)"
            onChange={(e) =>
              onChange({ ...data, uteroLongitudinalMm: e.target.value })
            }
            value={data.uteroLongitudinalMm}
          />
          <Input
            label="Eje anteroposterior (mm)"
            onChange={(e) =>
              onChange({ ...data, uteroAnteroposteriorMm: e.target.value })
            }
            value={data.uteroAnteroposteriorMm}
          />
          <Input
            label="Eje transverso (mm)"
            onChange={(e) =>
              onChange({ ...data, uteroTransversoMm: e.target.value })
            }
            value={data.uteroTransversoMm}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Características del endometrio"
            onChange={(e) =>
              onChange({ ...data, endometrioCaracteristicas: e.target.value })
            }
            value={data.endometrioCaracteristicas}
          />
          <Input
            label="Grosor endometrial (mm)"
            onChange={(e) =>
              onChange({ ...data, endometrioMm: e.target.value })
            }
            value={data.endometrioMm}
          />
        </div>
      </FormSection>

      <FormSection title="Ovarios y cavidad pélvica">
        <TextareaField
          label="Nota general de ovarios"
          onChange={(v) => onChange({ ...data, ovariosNotaGeneral: v })}
          rows={2}
          value={data.ovariosNotaGeneral}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Ovario derecho (mm)"
            onChange={(e) =>
              onChange({ ...data, ovarioDerechoMm: e.target.value })
            }
            placeholder="Ej. 28 x 20"
            value={data.ovarioDerechoMm}
          />
          <Input
            label="Volumen ovario derecho (ml)"
            onChange={(e) =>
              onChange({ ...data, ovarioDerechoVolMl: e.target.value })
            }
            value={data.ovarioDerechoVolMl}
          />
          <Input
            label="Ovario izquierdo (mm)"
            onChange={(e) =>
              onChange({ ...data, ovarioIzquierdoMm: e.target.value })
            }
            placeholder="Ej. 27 x 19"
            value={data.ovarioIzquierdoMm}
          />
          <Input
            label="Volumen ovario izquierdo (ml)"
            onChange={(e) =>
              onChange({ ...data, ovarioIzquierdoVolMl: e.target.value })
            }
            value={data.ovarioIzquierdoVolMl}
          />
        </div>
        <Input
          label="Líquido libre en cavidad pélvica"
          onChange={(e) => onChange({ ...data, liquidoLibre: e.target.value })}
          value={data.liquidoLibre}
        />
        <TextareaField
          label="Conclusión / Impresión diagnóstica (opcional)"
          onChange={(v) => onChange({ ...data, conclusion: v })}
          rows={2}
          value={data.conclusion}
        />
      </FormSection>
    </div>
  );
}

export function UsgObstetricoTempranoForm({
  data,
  onChange,
}: {
  data: UsgObstetricoTempranoData;
  onChange: (next: UsgObstetricoTempranoData) => void;
}) {
  return (
    <div className="space-y-4">
      <FormSection title="Técnica y útero">
        <Input
          label="Técnica"
          onChange={(e) => onChange({ ...data, tecnica: e.target.value })}
          value={data.tecnica}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Posición del útero"
            onChange={(e) =>
              onChange({ ...data, uteroPosicion: e.target.value })
            }
            value={data.uteroPosicion}
          />
          <Input
            label="Diámetro medio del saco gestacional (mm)"
            onChange={(e) =>
              onChange({ ...data, diametroMedioSacoMm: e.target.value })
            }
            value={data.diametroMedioSacoMm}
          />
        </div>
        <TextareaField
          label="Descripción del útero y saco gestacional"
          onChange={(v) => onChange({ ...data, uteroDescripcion: v })}
          rows={2}
          value={data.uteroDescripcion}
        />
      </FormSection>

      <FormSection title="Embrión, saco vitelino y anexos">
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Actividad cardíaca (LPM)"
            onChange={(e) =>
              onChange({ ...data, actividadCardiacaLpm: e.target.value })
            }
            value={data.actividadCardiacaLpm}
          />
          <Input
            label="Longitud cráneo-cola (mm)"
            onChange={(e) =>
              onChange({ ...data, longitudCraneoColaMm: e.target.value })
            }
            value={data.longitudCraneoColaMm}
          />
          <Input
            label="FPP (DD/MM/AAAA)"
            onChange={(e) => onChange({ ...data, fpp: e.target.value })}
            placeholder="DD/MM/AAAA"
            value={data.fpp}
          />
          <Input
            label="Edad gestacional (semanas)"
            onChange={(e) =>
              onChange({ ...data, edadGestacionalSemanas: e.target.value })
            }
            value={data.edadGestacionalSemanas}
          />
          <Input
            label="Edad gestacional (días)"
            onChange={(e) =>
              onChange({ ...data, edadGestacionalDias: e.target.value })
            }
            value={data.edadGestacionalDias}
          />
          <Input
            label="Saco vitelino (mm)"
            onChange={(e) =>
              onChange({ ...data, sacoVitelinoMm: e.target.value })
            }
            value={data.sacoVitelinoMm}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Aspecto del saco vitelino"
            onChange={(e) =>
              onChange({ ...data, sacoVitelinoAspecto: e.target.value })
            }
            value={data.sacoVitelinoAspecto}
          />
          <Input
            label="Masas anexiales"
            onChange={(e) =>
              onChange({ ...data, masasAnexiales: e.target.value })
            }
            value={data.masasAnexiales}
          />
        </div>
        <Input
          label="Líquido amniótico y cérvix"
          onChange={(e) =>
            onChange({ ...data, liquidoAmnioticoYCervix: e.target.value })
          }
          value={data.liquidoAmnioticoYCervix}
        />
        <TextareaField
          label="Conclusión / Impresión diagnóstica (opcional)"
          onChange={(v) => onChange({ ...data, conclusion: v })}
          rows={2}
          value={data.conclusion}
        />
      </FormSection>
    </div>
  );
}

export function UsgObstetricoForm({
  data,
  onChange,
}: {
  data: UsgObstetricoData;
  onChange: (next: UsgObstetricoData) => void;
}) {
  function updateDoppler(
    index: number,
    field: "valorIp" | "resultado",
    value: string,
  ) {
    onChange({
      ...data,
      doppler: data.doppler.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      ),
    });
  }

  return (
    <div className="space-y-4">
      <FormSection title="Parámetros biométricos">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="DBP (mm)"
            onChange={(e) => onChange({ ...data, dbpMm: e.target.value })}
            value={data.dbpMm}
          />
          <Input
            label="DBP (SG)"
            onChange={(e) => onChange({ ...data, dbpSg: e.target.value })}
            value={data.dbpSg}
          />
          <Input
            label="CC (mm)"
            onChange={(e) => onChange({ ...data, ccMm: e.target.value })}
            value={data.ccMm}
          />
          <Input
            label="CC (SG)"
            onChange={(e) => onChange({ ...data, ccSg: e.target.value })}
            value={data.ccSg}
          />
          <Input
            label="CA (mm)"
            onChange={(e) => onChange({ ...data, caMm: e.target.value })}
            value={data.caMm}
          />
          <Input
            label="CA (SG)"
            onChange={(e) => onChange({ ...data, caSg: e.target.value })}
            value={data.caSg}
          />
          <Input
            label="LF (mm)"
            onChange={(e) => onChange({ ...data, lfMm: e.target.value })}
            value={data.lfMm}
          />
          <Input
            label="LF (SG)"
            onChange={(e) => onChange({ ...data, lfSg: e.target.value })}
            value={data.lfSg}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Peso fetal estimado (gr)"
            onChange={(e) =>
              onChange({ ...data, pesoFetalEstimadoGr: e.target.value })
            }
            value={data.pesoFetalEstimadoGr}
          />
          <Input
            label="Fetometría promedio"
            onChange={(e) =>
              onChange({ ...data, fetometriaPromedio: e.target.value })
            }
            value={data.fetometriaPromedio}
          />
          <Input
            label="Percentil"
            onChange={(e) => onChange({ ...data, percentil: e.target.value })}
            value={data.percentil}
          />
          <Select
            label="Sexo fetal"
            onChange={(e) =>
              onChange({
                ...data,
                sexo: e.target.value as UsgObstetricoData["sexo"],
              })
            }
            options={[
              { label: "No determinado", value: "No determinado" },
              { label: "Varón", value: "Varón" },
              { label: "Mujer", value: "Mujer" },
            ]}
            value={data.sexo}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Presentación"
            onChange={(e) =>
              onChange({ ...data, presentacion: e.target.value })
            }
            value={data.presentacion}
          />
          <Input
            label="Situación"
            onChange={(e) => onChange({ ...data, situacion: e.target.value })}
            value={data.situacion}
          />
          <Input
            label="Posición"
            onChange={(e) => onChange({ ...data, posicion: e.target.value })}
            value={data.posicion}
          />
          <Input
            label="Mov. corp. y respiratorios"
            onChange={(e) =>
              onChange({ ...data, movCorporalesRespiratorios: e.target.value })
            }
            value={data.movCorporalesRespiratorios}
          />
        </div>
      </FormSection>

      <FormSection title="Corazón, anatomía, placenta y cérvix">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Corazón · Lateralidad"
            onChange={(e) => onChange({ ...data, lateralidad: e.target.value })}
            value={data.lateralidad}
          />
          <Input
            label="FCF (lpm)"
            onChange={(e) => onChange({ ...data, fcfLpm: e.target.value })}
            value={data.fcfLpm}
          />
          <Input
            label="Cámara gástrica y vejiga"
            onChange={(e) =>
              onChange({ ...data, camaraGastricaYVejiga: e.target.value })
            }
            value={data.camaraGastricaYVejiga}
          />
          <Input
            label="Riñones"
            onChange={(e) => onChange({ ...data, rinones: e.target.value })}
            value={data.rinones}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Input
              label="Placenta"
              onChange={(e) => onChange({ ...data, placenta: e.target.value })}
              value={data.placenta}
            />
          </div>
          <Input
            label="LA cualitativo"
            onChange={(e) =>
              onChange({ ...data, liquidoAmnioticoCualitativo: e.target.value })
            }
            value={data.liquidoAmnioticoCualitativo}
          />
          <Input
            label="Bolsillo único"
            onChange={(e) =>
              onChange({ ...data, bolsilloUnico: e.target.value })
            }
            value={data.bolsilloUnico}
          />
          <Input
            label="ILA"
            onChange={(e) => onChange({ ...data, ila: e.target.value })}
            value={data.ila}
          />
        </div>
        <Input
          label="Longitud cervical"
          onChange={(e) =>
            onChange({ ...data, longitudCervical: e.target.value })
          }
          value={data.longitudCervical}
        />
      </FormSection>

      <FormSection title="Flujometría Doppler">
        <div className="space-y-2">
          {data.doppler.map((row, idx) => (
            <div
              className="grid gap-2 rounded-lg border border-border/70 bg-bg/40 p-2.5 sm:grid-cols-3 sm:items-end"
              key={row.estructura}
            >
              <span className="text-sm font-semibold text-primary sm:pb-2">
                {row.estructura}
              </span>
              <Input
                label="Valor IP"
                onChange={(e) => updateDoppler(idx, "valorIp", e.target.value)}
                value={row.valorIp}
              />
              <Input
                label="Resultado"
                onChange={(e) =>
                  updateDoppler(idx, "resultado", e.target.value)
                }
                value={row.resultado}
              />
            </div>
          ))}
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

export function ColposcopiaForm({
  data,
  onChange,
}: {
  data: ColposcopiaData;
  onChange: (next: ColposcopiaData) => void;
}) {
  return (
    <div className="space-y-4">
      <FormSection title="Resumen colposcópico">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Satisfactoria / Zona de Transformación"
            onChange={(e) =>
              onChange({ ...data, satisfactoria: e.target.value })
            }
            placeholder="Ej. ZT1"
            value={data.satisfactoria}
          />
          <Input
            label="IDX COLP"
            onChange={(e) => onChange({ ...data, idxColp: e.target.value })}
            placeholder="Ej. LIE-BG"
            value={data.idxColp}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="SSN 0.9%"
            onChange={(e) => onChange({ ...data, ssnResumen: e.target.value })}
            value={data.ssnResumen}
          />
          <Input
            label="IVAA"
            onChange={(e) =>
              onChange({ ...data, ivaaResultado: e.target.value })
            }
            placeholder="(+) / (-)"
            value={data.ivaaResultado}
          />
          <Input
            label="LUGOL"
            onChange={(e) =>
              onChange({ ...data, lugolResumen: e.target.value })
            }
            value={data.lugolResumen}
          />
        </div>
      </FormSection>

      <FormSection title="Descripción detallada de hallazgos">
        <TextareaField
          label="SSN 0.9%"
          onChange={(v) => onChange({ ...data, hallazgosSsn: v })}
          rows={3}
          value={data.hallazgosSsn}
        />
        <TextareaField
          label="IVAA (Ácido acético al 5%)"
          onChange={(v) => onChange({ ...data, hallazgosIvaa: v })}
          rows={2}
          value={data.hallazgosIvaa}
        />
        <TextareaField
          label="LUGOL"
          onChange={(v) => onChange({ ...data, hallazgosLugol: v })}
          rows={2}
          value={data.hallazgosLugol}
        />
        <TextareaField
          label="Conclusión / Plan (opcional)"
          onChange={(v) => onChange({ ...data, conclusion: v })}
          rows={2}
          value={data.conclusion}
        />
      </FormSection>
    </div>
  );
}
