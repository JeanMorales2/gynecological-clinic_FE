"use client";

import { Input } from "@/components/ui";
import type { UsPrimerTrimestreData } from "../../types";
import {
  BiometricRowInput,
  ChoiceChips,
  FormSection,
  PriorUltrasoundsEditor,
  TextareaField,
} from "../form-controls";

export function UsPrimerTrimestreForm({
  data,
  onChange,
}: {
  data: UsPrimerTrimestreData;
  onChange: (next: UsPrimerTrimestreData) => void;
}) {
  return (
    <div className="space-y-4">
      <PriorUltrasoundsEditor
        onChange={(rows) => onChange({ ...data, ultrasonidosPrevios: rows })}
        rows={data.ultrasonidosPrevios}
      />

      <FormSection title="Estática fetal y parámetros biométricos">
        <div className="grid gap-3 sm:grid-cols-3">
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
            label="Dorso"
            onChange={(e) => onChange({ ...data, dorso: e.target.value })}
            value={data.dorso}
          />
        </div>
        <div className="grid gap-2 lg:grid-cols-2">
          <BiometricRowInput
            label="L.C.R."
            onChange={(v) => onChange({ ...data, lcr: v })}
            value={data.lcr}
          />
          <BiometricRowInput
            label="D.B.P."
            onChange={(v) => onChange({ ...data, dbp: v })}
            value={data.dbp}
          />
          <BiometricRowInput
            label="C.C."
            onChange={(v) => onChange({ ...data, cc: v })}
            value={data.cc}
          />
          <BiometricRowInput
            label="C.A."
            onChange={(v) => onChange({ ...data, ca: v })}
            value={data.ca}
          />
          <BiometricRowInput
            label="L.F."
            onChange={(v) => onChange({ ...data, lf: v })}
            value={data.lf}
          />
          <BiometricRowInput
            label="T.N."
            onChange={(v) => onChange({ ...data, tn: v })}
            value={data.tn}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Fetometría promedio / LCR"
            onChange={(e) =>
              onChange({ ...data, fetometriaPromedioLcr: e.target.value })
            }
            value={data.fetometriaPromedioLcr}
          />
          <Input
            label="SG"
            onChange={(e) =>
              onChange({ ...data, fetometriaSg: e.target.value })
            }
            value={data.fetometriaSg}
          />
          <Input
            label="FPP"
            onChange={(e) => onChange({ ...data, fpp: e.target.value })}
            value={data.fpp}
          />
        </div>
      </FormSection>

      <FormSection title="Flujometría Doppler">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Prom. A. Uterinas (p 95)"
            onChange={(e) =>
              onChange({ ...data, promAUterinas: e.target.value })
            }
            value={data.promAUterinas}
          />
          <Input
            label="Ductus venoso (p 95)"
            onChange={(e) =>
              onChange({ ...data, ductusVenoso: e.target.value })
            }
            value={data.ductusVenoso}
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <ChoiceChips
            label="NOTCH A.UT DER"
            onChange={(v) => onChange({ ...data, notchAUtDer: v })}
            options={["Presente", "Ausente"] as const}
            value={data.notchAUtDer}
          />
          <ChoiceChips
            label="NOTCH A.UT IZQ"
            onChange={(v) => onChange({ ...data, notchAUtIzq: v })}
            options={["Presente", "Ausente"] as const}
            value={data.notchAUtIzq}
          />
        </div>
      </FormSection>

      <FormSection title="Cabeza">
        <div className="grid gap-2 lg:grid-cols-2">
          <ChoiceChips
            label="Integridad de los huesos del cráneo"
            onChange={(v) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, integridadHuesosCraneo: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.integridadHuesosCraneo}
          />
          <ChoiceChips
            label="Forma normal"
            onChange={(v) =>
              onChange({ ...data, cabeza: { ...data.cabeza, formaNormal: v } })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.formaNormal}
          />
          <ChoiceChips
            label="Astas frontales ventrículos lat. simétricas"
            onChange={(v) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, astasFrontalesSimetricas: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.astasFrontalesSimetricas}
          />
          <ChoiceChips
            label="Comunicación de astas anteriores"
            onChange={(v) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, comunicacionAstasAnteriores: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.comunicacionAstasAnteriores}
          />
          <ChoiceChips
            label="Plexos coroideos homogéneos"
            onChange={(v) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, plexosCoroideosHomogeneos: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.plexosCoroideosHomogeneos}
          />
          <ChoiceChips
            label="Hueso nasal presente"
            onChange={(v) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, huesoNasalPresente: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.cabeza.huesoNasalPresente}
          />
        </div>
        <div className="max-w-xs">
          <Input
            label="Medida hueso nasal (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, huesoNasalMm: e.target.value },
              })
            }
            value={data.cabeza.huesoNasalMm}
          />
        </div>
      </FormSection>

      <FormSection title="Columna vertebral, corazón, abdomen y placenta">
        <div className="grid gap-2 lg:grid-cols-2">
          <ChoiceChips
            label="Cortes sagitales con piel íntegra"
            onChange={(v) =>
              onChange({
                ...data,
                columna: { ...data.columna, cortesSagitalesPielIntegra: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.columna.cortesSagitalesPielIntegra}
          />
          <ChoiceChips
            label="Se identifica cono medular"
            onChange={(v) =>
              onChange({
                ...data,
                columna: { ...data.columna, identificaConoMedular: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.columna.identificaConoMedular}
          />
          <ChoiceChips
            label="Integridad cuerpos vertebrales y procesos lat."
            onChange={(v) =>
              onChange({
                ...data,
                columna: { ...data.columna, integridadCuerposVertebrales: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.columna.integridadCuerposVertebrales}
          />
          <ChoiceChips
            label="Signos intracraneales defecto cierre tubo neural"
            onChange={(v) =>
              onChange({
                ...data,
                columna: {
                  ...data.columna,
                  signosIntracranealesTuboNeural: v,
                },
              })
            }
            options={["SI", "NO"] as const}
            value={data.columna.signosIntracranealesTuboNeural}
          />
        </div>

        <div className="grid gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="FCF"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, fcf: e.target.value },
              })
            }
            value={data.corazon.fcf}
          />
          <Input
            label="Tamizaje para vasa previa"
            onChange={(e) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, tamizajeVasaPrevia: e.target.value },
              })
            }
            value={data.placenta.tamizajeVasaPrevia}
          />
          <Input
            label="Longitud cervical (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, longitudCervicalMm: e.target.value },
              })
            }
            value={data.placenta.longitudCervicalMm}
          />
        </div>

        <div className="grid gap-2 lg:grid-cols-2">
          <ChoiceChips
            label="Corte de 4 cámaras"
            onChange={(v) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, corte4Camaras: v },
              })
            }
            options={["Normal", "Anormal"] as const}
            value={data.corazon.corte4Camaras}
          />
          <ChoiceChips
            label="Concordancia segmentos cardíacos (AV/VA)"
            onChange={(v) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, concordanciaSegmentos: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.corazon.concordanciaSegmentos}
          />
          <ChoiceChips
            label="Regurgitación tricuspídea"
            onChange={(v) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, regurgitacionTricuspidea: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.corazon.regurgitacionTricuspidea}
          />
          <ChoiceChips
            label="Líquido amniótico"
            onChange={(v) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, liquidoAmniotico: v },
              })
            }
            options={["Normal", "Anormal"] as const}
            value={data.placenta.liquidoAmniotico}
          />
          <ChoiceChips
            label="Pared abdominal íntegra"
            onChange={(v) =>
              onChange({
                ...data,
                abdomen: { ...data.abdomen, paredAbdominalIntegra: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.abdomen.paredAbdominalIntegra}
          />
          <ChoiceChips
            label="Inserción del cordón umbilical normal"
            onChange={(v) =>
              onChange({
                ...data,
                abdomen: { ...data.abdomen, insercionCordonNormal: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.abdomen.insercionCordonNormal}
          />
          <ChoiceChips
            label="Cámara gástrica visible"
            onChange={(v) =>
              onChange({
                ...data,
                abdomen: { ...data.abdomen, camaraGastricaVisible: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.abdomen.camaraGastricaVisible}
          />
          <ChoiceChips
            label="Vejiga urinaria visible"
            onChange={(v) =>
              onChange({
                ...data,
                abdomen: { ...data.abdomen, vejigaUrinariaVisible: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.abdomen.vejigaUrinariaVisible}
          />
        </div>
      </FormSection>

      <FormSection title="Riesgo para cromosomopatías">
        {(
          [
            ["basal", "Basal"],
            ["basalTn", "Basal + TN"],
            ["basalTnEmergentes", "Basal + TN + Emergentes"],
          ] as const
        ).map(([key, label]) => (
          <div
            className="grid gap-2 rounded-lg border border-border/70 bg-bg/40 p-2.5 sm:grid-cols-4 sm:items-end"
            key={key}
          >
            <span className="text-sm font-semibold text-primary sm:pb-2">
              {label}
            </span>
            <Input
              label="Trisomía 21 (1:)"
              onChange={(e) =>
                onChange({
                  ...data,
                  riesgoCromosomopatias: {
                    ...data.riesgoCromosomopatias,
                    [key]: {
                      ...data.riesgoCromosomopatias[key],
                      t21: e.target.value,
                    },
                  },
                })
              }
              value={data.riesgoCromosomopatias[key].t21}
            />
            <Input
              label="Trisomía 18 (1:)"
              onChange={(e) =>
                onChange({
                  ...data,
                  riesgoCromosomopatias: {
                    ...data.riesgoCromosomopatias,
                    [key]: {
                      ...data.riesgoCromosomopatias[key],
                      t18: e.target.value,
                    },
                  },
                })
              }
              value={data.riesgoCromosomopatias[key].t18}
            />
            <Input
              label="Trisomía 13 (1:)"
              onChange={(e) =>
                onChange({
                  ...data,
                  riesgoCromosomopatias: {
                    ...data.riesgoCromosomopatias,
                    [key]: {
                      ...data.riesgoCromosomopatias[key],
                      t13: e.target.value,
                    },
                  },
                })
              }
              value={data.riesgoCromosomopatias[key].t13}
            />
          </div>
        ))}
        <ChoiceChips
          label="Clasificación riesgo cromosomopatías"
          onChange={(v) =>
            onChange({
              ...data,
              riesgoCromosomopatias: {
                ...data.riesgoCromosomopatias,
                nivel: v,
              },
            })
          }
          options={["Alto", "Bajo", "Intermedio"] as const}
          value={data.riesgoCromosomopatias.nivel}
        />
        <TextareaField
          label="Comentario (cromosomopatías)"
          onChange={(v) =>
            onChange({
              ...data,
              riesgoCromosomopatias: {
                ...data.riesgoCromosomopatias,
                comentario: v,
              },
            })
          }
          rows={2}
          value={data.riesgoCromosomopatias.comentario}
        />
      </FormSection>

      <FormSection title="Riesgo para preeclampsia">
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Preeclampsia antes de 34 SG (1:)"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoPreeclampsia: {
                  ...data.riesgoPreeclampsia,
                  preeclampsiaAntes34Sg: e.target.value,
                },
              })
            }
            value={data.riesgoPreeclampsia.preeclampsiaAntes34Sg}
          />
          <Input
            label="Restricción del crecimiento (1:)"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoPreeclampsia: {
                  ...data.riesgoPreeclampsia,
                  restriccionCrecimiento: e.target.value,
                },
              })
            }
            value={data.riesgoPreeclampsia.restriccionCrecimiento}
          />
          <Input
            label="Parto Pretérmino (1:)"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoPreeclampsia: {
                  ...data.riesgoPreeclampsia,
                  partoPretermino: e.target.value,
                },
              })
            }
            value={data.riesgoPreeclampsia.partoPretermino}
          />
        </div>
        <ChoiceChips
          label="Clasificación riesgo preeclampsia"
          onChange={(v) =>
            onChange({
              ...data,
              riesgoPreeclampsia: { ...data.riesgoPreeclampsia, nivel: v },
            })
          }
          options={["Alto", "Bajo", "Intermedio"] as const}
          value={data.riesgoPreeclampsia.nivel}
        />
        <TextareaField
          label="Comentario (preeclampsia)"
          onChange={(v) =>
            onChange({
              ...data,
              riesgoPreeclampsia: {
                ...data.riesgoPreeclampsia,
                comentario: v,
              },
            })
          }
          rows={2}
          value={data.riesgoPreeclampsia.comentario}
        />
      </FormSection>
    </div>
  );
}
