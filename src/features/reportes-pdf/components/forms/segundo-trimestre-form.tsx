"use client";

import { Input } from "@/components/ui";
import type { EstructuralSegundoTrimestreData } from "../../types";
import {
  BiometricRowInput,
  ChoiceChips,
  FormSection,
  PriorUltrasoundsEditor,
  TextareaField,
} from "../form-controls";

export function EstructuralSegundoTrimestreForm({
  data,
  onChange,
}: {
  data: EstructuralSegundoTrimestreData;
  onChange: (next: EstructuralSegundoTrimestreData) => void;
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
            label="Húmero"
            onChange={(v) => onChange({ ...data, humero: v })}
            value={data.humero}
          />
          <BiometricRowInput
            label="Radio"
            onChange={(v) => onChange({ ...data, radio: v })}
            value={data.radio}
          />
          <BiometricRowInput
            label="Cúbito"
            onChange={(v) => onChange({ ...data, cubito: v })}
            value={data.cubito}
          />
          <BiometricRowInput
            label="Tibia"
            onChange={(v) => onChange({ ...data, tibia: v })}
            value={data.tibia}
          />
          <BiometricRowInput
            label="Peroné"
            onChange={(v) => onChange({ ...data, perone: v })}
            value={data.perone}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-7">
          <Input
            label="Cerebelo (mm)"
            onChange={(e) => onChange({ ...data, cerebeloMm: e.target.value })}
            value={data.cerebeloMm}
          />
          <Input
            label="P. Nucal (mm)"
            onChange={(e) => onChange({ ...data, pNucalMm: e.target.value })}
            value={data.pNucalMm}
          />
          <Input
            label="C. Magna (mm)"
            onChange={(e) => onChange({ ...data, cMagnaMm: e.target.value })}
            value={data.cMagnaMm}
          />
          <Input
            label="Fetometría prom."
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
          <Input
            label="Peso fetal est. (gr)"
            onChange={(e) =>
              onChange({ ...data, pesoFetalEstimadoGr: e.target.value })
            }
            value={data.pesoFetalEstimadoGr}
          />
          <Input
            label="FPP"
            onChange={(e) => onChange({ ...data, fpp: e.target.value })}
            value={data.fpp}
          />
        </div>
      </FormSection>

      <FormSection title="Flujometría Doppler">
        <div className="grid gap-2 sm:grid-cols-2">
          <ChoiceChips
            label="NOTCH A.UT DER"
            onChange={(v) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, notchAUtDer: v },
              })
            }
            options={["Presente", "Ausente"] as const}
            value={data.doppler.notchAUtDer}
          />
          <ChoiceChips
            label="NOTCH A.UT IZQ"
            onChange={(v) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, notchAUtIzq: v },
              })
            }
            options={["Presente", "Ausente"] as const}
            value={data.doppler.notchAUtIzq}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Prom. A. Uterinas (p 95)"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, promAUterinas: e.target.value },
              })
            }
            value={data.doppler.promAUterinas}
          />
          <Input
            label="ACM (p 5)"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, acm: e.target.value },
              })
            }
            value={data.doppler.acm}
          />
          <Input
            label="A. Umb (p 95)"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, aUmb: e.target.value },
              })
            }
            value={data.doppler.aUmb}
          />
          <Input
            label="Flujo diastólico ausente"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: {
                  ...data.doppler,
                  flujoDiastolicoAusente: e.target.value,
                },
              })
            }
            value={data.doppler.flujoDiastolicoAusente}
          />
          <Input
            label="ICP (p 5)"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, icp: e.target.value },
              })
            }
            value={data.doppler.icp}
          />
          <Input
            label="Istmo Aórtico"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, istmoAortico: e.target.value },
              })
            }
            value={data.doppler.istmoAortico}
          />
          <Input
            label="Estadio I/II"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, estadioIII: e.target.value },
              })
            }
            value={data.doppler.estadioIII}
          />
          <Input
            label="Estadio I/V"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, estadioIV: e.target.value },
              })
            }
            value={data.doppler.estadioIV}
          />
          <Input
            label="Ductus venoso (p 95)"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, ductusVenoso: e.target.value },
              })
            }
            value={data.doppler.ductusVenoso}
          />
          <Input
            label="Vena umbilical"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, venaUmbilical: e.target.value },
              })
            }
            value={data.doppler.venaUmbilical}
          />
          <Input
            label="Laminar"
            onChange={(e) =>
              onChange({
                ...data,
                doppler: { ...data.doppler, laminar: e.target.value },
              })
            }
            value={data.doppler.laminar}
          />
        </div>
      </FormSection>

      <FormSection title="Cabeza">
        <div className="grid gap-2 lg:grid-cols-2">
          {(
            [
              ["integridadHuesosCraneo", "Integridad de los huesos del cráneo"],
              ["formaNormal", "Forma normal"],
              ["lineaInterhemisfericaIntegra", "Línea interhemisférica íntegra"],
              ["hemisferiosSimetricos", "Hemisferios cerebrales simétricos"],
              [
                "cavumSeptumPellucidum",
                "Identifica cavum del septum pellucidum",
              ],
              ["comunicacionAstasAnteriores", "Comunicación de astas anteriores"],
              [
                "astasFrontalesSimetricas",
                "Astas frontales ventrículos lat. simétricas",
              ],
              ["plexosCoroideosHomogeneos", "Plexos coroideos homogéneos"],
              [
                "atriosVentricularesSimetricos",
                "Atrios ventriculares simétricos",
              ],
              ["presenciaCristalinos", "Presencia de cristalinos"],
              ["huesoNasalPresente", "Hueso nasal presente"],
              ["retrognatia", "Retrognatia"],
              ["labioSuperior", "Labio superior"],
              ["paladarIntegro", "Paladar íntegro"],
            ] as const
          ).map(([field, label]) => (
            <ChoiceChips
              key={field}
              label={label}
              onChange={(v) =>
                onChange({
                  ...data,
                  cabeza: { ...data.cabeza, [field]: v },
                })
              }
              options={["SI", "NO"] as const}
              value={data.cabeza[field]}
            />
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Atrio ventricular derecho (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, atrioDerechoMm: e.target.value },
              })
            }
            value={data.cabeza.atrioDerechoMm}
          />
          <Input
            label="Atrio ventricular izquierdo (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                cabeza: { ...data.cabeza, atrioIzquierdoMm: e.target.value },
              })
            }
            value={data.cabeza.atrioIzquierdoMm}
          />
          <Input
            label="Hueso nasal mide (mm)"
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

      <FormSection title="Columna vertebral y tórax">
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
        <TextareaField
          label="Describir columna vertebral"
          onChange={(v) =>
            onChange({
              ...data,
              columna: { ...data.columna, describir: v },
            })
          }
          rows={2}
          value={data.columna.describir}
        />
        <div className="grid gap-2 lg:grid-cols-2">
          <ChoiceChips
            label="Tórax: Ambos pulmones de tamaño normal"
            onChange={(v) =>
              onChange({
                ...data,
                torax: { ...data.torax, pulmonesTamanoNormal: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.torax.pulmonesTamanoNormal}
          />
          <ChoiceChips
            label="Tórax: Lesiones ocupantes de espacio"
            onChange={(v) =>
              onChange({
                ...data,
                torax: { ...data.torax, lesionesOcupantesEspacio: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.torax.lesionesOcupantesEspacio}
          />
          <ChoiceChips
            label="Tórax: Presencia de masa quística y/o sólida"
            onChange={(v) =>
              onChange({
                ...data,
                torax: { ...data.torax, masaQuisticaSolida: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.torax.masaQuisticaSolida}
          />
          <Input
            label="LHR/OE (calculadora fetal)"
            onChange={(e) =>
              onChange({
                ...data,
                torax: { ...data.torax, lhrOe: e.target.value },
              })
            }
            value={data.torax.lhrOe}
          />
        </div>
      </FormSection>

      <FormSection title="Evaluación cardíaca">
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Situs"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, situs: e.target.value },
              })
            }
            value={data.corazon.situs}
          />
          <Input
            label="Apex"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, apex: e.target.value },
              })
            }
            value={data.corazon.apex}
          />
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
            label="Tracto de salida VI"
            onChange={(v) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, tractoSalidaVI: v },
              })
            }
            options={["Normal", "Anormal", "No valorable"] as const}
            value={data.corazon.tractoSalidaVI}
          />
          <ChoiceChips
            label="Tracto de salida VD"
            onChange={(v) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, tractoSalidaVD: v },
              })
            }
            options={["Normal", "Anormal", "No valorable"] as const}
            value={data.corazon.tractoSalidaVD}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Contractibilidad cardíaca"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: {
                  ...data.corazon,
                  contractibilidadCardiaca: e.target.value,
                },
              })
            }
            value={data.corazon.contractibilidadCardiaca}
          />
          <Input
            label="Corte 3 vasos"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, corte3Vasos: e.target.value },
              })
            }
            value={data.corazon.corte3Vasos}
          />
          <Input
            label="Corte 3 vasos tráquea"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: {
                  ...data.corazon,
                  corte3VasosTraquea: e.target.value,
                },
              })
            }
            value={data.corazon.corte3VasosTraquea}
          />
          <Input
            label="Doppler cardíaco"
            onChange={(e) =>
              onChange({
                ...data,
                corazon: { ...data.corazon, doppler: e.target.value },
              })
            }
            value={data.corazon.doppler}
          />
        </div>
      </FormSection>

      <FormSection title="Abdomen y miembros">
        <div className="grid gap-2 lg:grid-cols-2">
          {(
            [
              ["paredAbdominalIntegra", "Pared abdominal íntegra"],
              ["insercionCordonNormal", "Inserción del cordón umbilical normal"],
              ["presencia3Vasos", "Presencia de 3 vasos"],
              ["arteriaUmbilicalUnica", "Presencia de arteria umbilical única"],
              ["camaraGastricaVisible", "Cámara gástrica visible"],
              ["vejigaUrinariaVisible", "Vejiga urinaria visible"],
              ["rinonesTamanoNormal", "Riñones de tamaño normal"],
              ["presenciaHidronefrosis", "Presencia de hidronefrosis"],
            ] as const
          ).map(([field, label]) => (
            <ChoiceChips
              key={field}
              label={label}
              onChange={(v) =>
                onChange({
                  ...data,
                  abdomen: { ...data.abdomen, [field]: v },
                })
              }
              options={["SI", "NO"] as const}
              value={data.abdomen[field]}
            />
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Pelvis renal derecha mide (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                abdomen: {
                  ...data.abdomen,
                  pelvisRenalDerechaMm: e.target.value,
                },
              })
            }
            value={data.abdomen.pelvisRenalDerechaMm}
          />
          <Input
            label="Pelvis renal izquierda mide (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                abdomen: {
                  ...data.abdomen,
                  pelvisRenalIzquierdaMm: e.target.value,
                },
              })
            }
            value={data.abdomen.pelvisRenalIzquierdaMm}
          />
        </div>
        <TextareaField
          label="Hallazgos relevantes en miembros superiores e inferiores"
          onChange={(v) => onChange({ ...data, hallazgosMiembros: v })}
          rows={2}
          value={data.hallazgosMiembros}
        />
      </FormSection>

      <FormSection title="Placenta, líquido amniótico, cérvix y riesgo de parto">
        <div className="flex flex-wrap gap-4 rounded-lg border border-border/70 bg-bg/40 px-3 py-2">
          <span className="text-sm font-medium text-text">
            Ubicación placentaria:
          </span>
          {(
            [
              ["anterior", "Anterior"],
              ["posterior", "Posterior"],
              ["alta", "Alta"],
              ["baja", "Baja"],
            ] as const
          ).map(([field, label]) => (
            <label
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-text"
              key={field}
            >
              <input
                checked={data.placenta[field]}
                className="h-4 w-4 accent-primary"
                onChange={(e) =>
                  onChange({
                    ...data,
                    placenta: { ...data.placenta, [field]: e.target.checked },
                  })
                }
                type="checkbox"
              />
              {label}
            </label>
          ))}
        </div>

        <div className="grid gap-2 lg:grid-cols-2">
          <Input
            label="Grado de Grannum"
            onChange={(e) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, gradoGrannum: e.target.value },
              })
            }
            value={data.placenta.gradoGrannum}
          />
          <ChoiceChips
            label="Calcificaciones patológicas"
            onChange={(v) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, calcificacionesPatologicas: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.placenta.calcificacionesPatologicas}
          />
          <ChoiceChips
            label="Áreas de infartos"
            onChange={(v) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, areasInfartos: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.placenta.areasInfartos}
          />
          <ChoiceChips
            label="Hematomas"
            onChange={(v) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, hematomas: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.placenta.hematomas}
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
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="ILA (cms)"
            onChange={(e) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, ilaCms: e.target.value },
              })
            }
            value={data.placenta.ilaCms}
          />
          <Input
            label="Bolsón único (cms)"
            onChange={(e) =>
              onChange({
                ...data,
                placenta: { ...data.placenta, bolsonUnicoCms: e.target.value },
              })
            }
            value={data.placenta.bolsonUnicoCms}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Longitud cervical (mm)"
            onChange={(e) =>
              onChange({
                ...data,
                medicionCervical: {
                  ...data.medicionCervical,
                  longitudCervicalMm: e.target.value,
                },
              })
            }
            value={data.medicionCervical.longitudCervicalMm}
          />
          <Input
            label="Forma cervical"
            onChange={(e) =>
              onChange({
                ...data,
                medicionCervical: {
                  ...data.medicionCervical,
                  forma: e.target.value,
                },
              })
            }
            value={data.medicionCervical.forma}
          />
        </div>

        <div className="grid gap-2 lg:grid-cols-2">
          <ChoiceChips
            label="Funneling"
            onChange={(v) =>
              onChange({
                ...data,
                medicionCervical: { ...data.medicionCervical, funneling: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.medicionCervical.funneling}
          />
          <ChoiceChips
            label="Porcentaje funneling"
            onChange={(v) =>
              onChange({
                ...data,
                medicionCervical: {
                  ...data.medicionCervical,
                  funnelingPorcentaje: v,
                },
              })
            }
            options={["<25%", "25-50%", ">50%"] as const}
            value={data.medicionCervical.funnelingPorcentaje}
          />
          <ChoiceChips
            label="Sludge"
            onChange={(v) =>
              onChange({
                ...data,
                medicionCervical: { ...data.medicionCervical, sludge: v },
              })
            }
            options={["SI", "NO"] as const}
            value={data.medicionCervical.sludge}
          />
        </div>

        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          <Input
            label="a) Parto espontáneo (7-10 días)"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoParto: {
                  ...data.riesgoParto,
                  probPartoEspontaneo7a10Dias: e.target.value,
                },
              })
            }
            value={data.riesgoParto.probPartoEspontaneo7a10Dias}
          />
          <Input
            label="b) Cesárea tras labor espontánea"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoParto: {
                  ...data.riesgoParto,
                  probCesareaPostLaborEspontanea: e.target.value,
                },
              })
            }
            value={data.riesgoParto.probCesareaPostLaborEspontanea}
          />
          <Input
            label="c) Cesárea luego de inducción"
            onChange={(e) =>
              onChange({
                ...data,
                riesgoParto: {
                  ...data.riesgoParto,
                  probCesareaPostInduccion: e.target.value,
                },
              })
            }
            value={data.riesgoParto.probCesareaPostInduccion}
          />
        </div>
      </FormSection>
    </div>
  );
}
