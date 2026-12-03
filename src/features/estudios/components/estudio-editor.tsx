"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge, Button, Card, Input, PageMessage, useConfirmDialog } from "@/components/ui";
import type { Consulta } from "@/features/consulta-medica";
import type { Patient } from "@/features/pacientes";
import { createDefaultReportBundle } from "@/features/reportes-pdf/defaults";
import { FormSection, TextareaField } from "@/features/reportes-pdf/components/form-controls";
import { UsgGemelarForm } from "@/features/reportes-pdf/components/forms/gemelar-form";
import { UsPrimerTrimestreForm } from "@/features/reportes-pdf/components/forms/primer-trimestre-form";
import { EstructuralSegundoTrimestreForm } from "@/features/reportes-pdf/components/forms/segundo-trimestre-form";
import {
  ColposcopiaForm,
  UsgObstetricoForm,
  UsgObstetricoTempranoForm,
  UsgPelvicoForm,
} from "@/features/reportes-pdf/components/forms/simple-forms";
import type { ReportBundleState, ReportType } from "@/features/reportes-pdf/types";
import { generateClinicalReportBlob } from "@/features/reportes-pdf/utils/pdf-actions";
import { printConfigForTipo } from "@/features/reportes-pdf/utils/print-config";
import { createEstudio, EstudiosApiError, updateEstudio, type Estudio } from "../api";
import {
  buildNewStudyBlock,
  buildNewStudyHeader,
  bundleFromEstudio,
  datosFromBundle,
  templateMeta,
} from "../utils/estudio-bundle";

type Props = {
  consulta: Consulta;
  patient: Patient;
  tipo: ReportType;
  /** Si viene, se edita ese estudio; si no, se crea uno nuevo del `tipo` indicado. */
  estudio?: Estudio | null;
  /** Solo vista previa del PDF (consulta finalizada). */
  readOnly?: boolean;
  onSaved: (estudio: Estudio) => void;
  onClose: () => void;
};

function initialBundle(props: Pick<Props, "consulta" | "patient" | "tipo" | "estudio">): ReportBundleState {
  if (props.estudio) return bundleFromEstudio(props.estudio);
  const bundle = createDefaultReportBundle();
  return {
    ...bundle,
    header: buildNewStudyHeader(props.patient, props.consulta),
    [props.tipo]: buildNewStudyBlock(props.tipo, props.patient),
  };
}

export function EstudioEditor(props: Props) {
  const { consulta, patient, tipo, estudio, readOnly = false, onSaved, onClose } = props;
  const { confirm } = useConfirmDialog();
  const meta = templateMeta(tipo);
  const [bundle, setBundle] = useState<ReportBundleState>(() => initialBundle(props));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(readOnly);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);

  const change = useCallback((mutator: (current: ReportBundleState) => ReportBundleState) => {
    setBundle(mutator);
    setDirty(true);
  }, []);

  const refreshPreview = useCallback(async () => {
    setPreviewing(true);
    try {
      const blob = await generateClinicalReportBlob({ printConfig: printConfigForTipo(tipo), data: bundle, pageSize: "LETTER" });
      const nextUrl = URL.createObjectURL(blob);
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return nextUrl;
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo generar la vista previa del PDF.");
    } finally {
      setPreviewing(false);
    }
  }, [bundle, tipo]);

  useEffect(() => {
    if (!showPreview) return;
    const timeout = window.setTimeout(() => void refreshPreview(), 350);
    return () => window.clearTimeout(timeout);
  }, [refreshPreview, showPreview]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  async function save() {
    if (!bundle.header.fechaEstudio) {
      setError("La fecha del estudio es obligatoria.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const input = { fechaEstudio: bundle.header.fechaEstudio, datos: datosFromBundle(tipo, bundle) };
      const saved = estudio ? await updateEstudio(estudio.id, input) : await createEstudio(consulta.id, tipo, input);
      setDirty(false);
      onSaved(saved);
    } catch (reason) {
      setError(reason instanceof EstudiosApiError ? reason.message : "No se pudo guardar el estudio.");
    } finally {
      setSaving(false);
    }
  }

  async function close() {
    if (dirty && !(await confirm("Tenés cambios sin guardar en este estudio. Si cerrás, se van a perder. ¿Querés salir igual?", { danger: true, confirmLabel: "Salir sin guardar" }))) return;
    onClose();
  }

  const header = bundle.header;
  const setHeader = (patch: Partial<ReportBundleState["header"]>) => change((c) => ({ ...c, header: { ...c.header, ...patch } }));

  const preview = (
    <Card
      action={<Button disabled={previewing} onClick={() => void refreshPreview()} size="sm" variant="ghost">{previewing ? "Actualizando..." : "Refrescar"}</Button>}
      title="Vista previa de impresión"
    >
      {previewUrl ? (
        <iframe className="h-[78vh] w-full rounded-lg border border-border bg-white" src={previewUrl} title={`Vista previa ${meta.title}`} />
      ) : (
        <div className="flex h-96 items-center justify-center rounded-lg border border-dashed border-border text-sm text-text-secondary">
          {previewing ? "Renderizando PDF..." : "La vista previa aparecerá aquí."}
        </div>
      )}
    </Card>
  );

  const headerBar = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-text">{estudio ? "" : "Nuevo estudio: "}{meta.title}</h3>
        <Badge tone={meta.category === "Ultrasonido" ? "info" : "warning"}>{meta.category}</Badge>
        {dirty ? <span className="text-xs text-text-secondary">Cambios sin guardar</span> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {readOnly ? null : (
          <Button onClick={() => setShowPreview((v) => !v)} size="sm" variant="outline">
            {showPreview ? "Ocultar vista previa" : "Ver vista previa"}
          </Button>
        )}
        <Button onClick={() => void close()} size="sm" variant="outline">{readOnly ? "Cerrar" : "Cancelar"}</Button>
        {readOnly ? null : (
          <Button disabled={saving} onClick={() => void save()} size="sm">{saving ? "Guardando..." : "Guardar estudio"}</Button>
        )}
      </div>
    </div>
  );

  if (readOnly) {
    return <div className="space-y-4">{headerBar}<PageMessage message={error} />{preview}</div>;
  }

  return (
    <div className="space-y-4">
      {headerBar}
      <PageMessage message={error} />
      <div className={`grid gap-6 ${showPreview ? "2xl:grid-cols-12 2xl:items-start" : ""}`}>
        <div className={showPreview ? "space-y-5 2xl:col-span-7" : "space-y-5"}>
          <Card title="Encabezado del estudio">
            <p className="mb-3 text-sm text-text-secondary">
              Paciente: <strong className="text-text">{header.pacienteNombre || patient.nombreCompleto}</strong>
              {header.pacienteEdad ? ` · ${header.pacienteEdad}` : ""}
              {header.expediente ? ` · Expediente ${header.expediente}` : ""}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Input label="Fecha del estudio" onChange={(e) => setHeader({ fechaEstudio: e.target.value })} type="date" value={header.fechaEstudio} />
              <Input label="FUM" onChange={(e) => setHeader({ fum: e.target.value })} type="date" value={header.fum} />
              <Input label="Médico que realiza" onChange={(e) => setHeader({ medicoRealiza: e.target.value })} value={header.medicoRealiza} />
              <Input label="Referencia / Indicación" onChange={(e) => setHeader({ medicoRefiere: e.target.value })} placeholder="Ej. Control prenatal" value={header.medicoRefiere} />
            </div>
          </Card>

          <Card title={`Contenido clínico: ${meta.title}`}>
            <div className="space-y-4">
              {tipo === "usg-pelvico" ? <UsgPelvicoForm data={bundle["usg-pelvico"]} onChange={(next) => change((c) => ({ ...c, "usg-pelvico": next }))} /> : null}
              {tipo === "usg-obstetrico-temprano" ? <UsgObstetricoTempranoForm data={bundle["usg-obstetrico-temprano"]} onChange={(next) => change((c) => ({ ...c, "usg-obstetrico-temprano": next }))} /> : null}
              {tipo === "usg-obstetrico" ? <UsgObstetricoForm data={bundle["usg-obstetrico"]} onChange={(next) => change((c) => ({ ...c, "usg-obstetrico": next }))} /> : null}
              {tipo === "us-primer-trimestre" ? <UsPrimerTrimestreForm data={bundle["us-primer-trimestre"]} onChange={(next) => change((c) => ({ ...c, "us-primer-trimestre": next }))} /> : null}
              {tipo === "estructural-segundo-trimestre" ? <EstructuralSegundoTrimestreForm data={bundle["estructural-segundo-trimestre"]} onChange={(next) => change((c) => ({ ...c, "estructural-segundo-trimestre": next }))} /> : null}
              {tipo === "usg-gemelar" ? <UsgGemelarForm data={bundle["usg-gemelar"]} onChange={(next) => change((c) => ({ ...c, "usg-gemelar": next }))} /> : null}
              {tipo === "colposcopia" ? <ColposcopiaForm data={bundle.colposcopia} onChange={(next) => change((c) => ({ ...c, colposcopia: next }))} /> : null}

              <FormSection title="Observaciones generales adicionales">
                <TextareaField
                  label="Notas adicionales al pie del informe (opcional)"
                  onChange={(value) => setHeader({ observacionesGenerales: value })}
                  placeholder="Recomendaciones adicionales para la paciente..."
                  rows={2}
                  value={header.observacionesGenerales}
                />
              </FormSection>
            </div>
          </Card>

          <div className="flex justify-end gap-2">
            <Button onClick={() => void close()} variant="outline">Cancelar</Button>
            <Button disabled={saving} onClick={() => void save()}>{saving ? "Guardando..." : "Guardar estudio"}</Button>
          </div>
        </div>

        {showPreview ? <div className="2xl:sticky 2xl:top-20 2xl:col-span-5">{preview}</div> : null}
      </div>
    </div>
  );
}
