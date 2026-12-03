"use client";

import { useState } from "react";
import { Button, Modal, PageMessage } from "@/components/ui";
import type { Consulta } from "@/features/consulta-medica";
import type { Patient } from "@/features/pacientes";
import { downloadPdfBlob, printPdfBlob } from "@/features/reportes-pdf/utils/pdf-actions";
import { EstudiosApiError, listEstudiosByConsulta, type Estudio } from "../api";
import { templateMeta } from "../utils/estudio-bundle";
import { buildPrintBlob, estudiosForKind, printFilename, PRINT_KIND_LABELS, type PrintKind } from "../utils/print-documents";

const KINDS: PrintKind[] = ["ultrasonido", "colposcopia", "general"];

const DESCRIPTIONS: Record<PrintKind, string> = {
  ultrasonido: "Informe del ultrasonido con el formato del membrete de la doctora.",
  colposcopia: "Informe de colposcopia con el formato del membrete de la doctora.",
  general: "Resumen de la consulta (signos vitales, exploración, diagnóstico, receta) seguido de todos los estudios realizados.",
};

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

type Props = { consulta: Consulta; patient: Patient; hasUnsavedChanges?: boolean };

/** Botón + selector para imprimir o descargar uno de los 3 PDF de la consulta. */
export function ImprimirEstudios({ consulta, patient, hasUnsavedChanges = false }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [estudios, setEstudios] = useState<Estudio[]>([]);
  const [kind, setKind] = useState<PrintKind>("general");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<"print" | "download" | null>(null);
  const [error, setError] = useState("");

  async function openDialog() {
    setOpen(true);
    setLoading(true);
    setError("");
    try {
      const items = await listEstudiosByConsulta(consulta.id);
      setEstudios(items);
      setKind("general");
      setSelected(new Set(items.map((item) => item.id)));
    } catch (reason) {
      setError(reason instanceof EstudiosApiError ? reason.message : "No se pudieron cargar los estudios.");
    } finally {
      setLoading(false);
    }
  }

  const available = estudiosForKind(kind, estudios);
  const countFor = (k: PrintKind) => estudiosForKind(k, estudios).length;
  const chosen = kind === "general" ? available : available.filter((item) => selected.has(item.id));
  const canRun = !loading && (kind === "general" || chosen.length > 0);

  function toggle(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function run(action: "print" | "download") {
    setBusy(action);
    setError("");
    try {
      const blob = await buildPrintBlob({ kind, estudios: chosen, consulta, patient });
      if (action === "print") printPdfBlob(blob);
      else downloadPdfBlob(blob, printFilename(kind, patient.nombreCompleto, consulta.fecha));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo generar el PDF.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      <Button onClick={() => void openDialog()} size="sm" variant="outline">Imprimir informes</Button>
      <Modal
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button onClick={() => setOpen(false)} variant="outline">Cerrar</Button>
            <Button disabled={!canRun || busy !== null} onClick={() => void run("print")} variant="outline">{busy === "print" ? "Preparando..." : "Imprimir"}</Button>
            <Button disabled={!canRun || busy !== null} onClick={() => void run("download")}>{busy === "download" ? "Generando PDF..." : "Descargar PDF"}</Button>
          </div>
        }
        isOpen={open}
        onClose={() => setOpen(false)}
        size="lg"
        title="Imprimir informes"
      >
        <div className="space-y-4">
          <PageMessage message={error} />
          <p className="text-sm text-text-secondary">Elegí qué PDF querés imprimir o descargar para esta consulta.</p>
          {hasUnsavedChanges ? (
            <p className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text-secondary">
              Hay cambios sin guardar en la consulta. El PDF General incluye lo que ves en pantalla; los estudios se imprimen como están guardados.
            </p>
          ) : null}

          <div className="space-y-2" role="radiogroup">
            {KINDS.map((option) => {
              const count = countFor(option);
              const disabled = option !== "general" && count === 0;
              return (
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${kind === option ? "border-primary bg-primary-soft/60 ring-1 ring-primary" : "border-border"} ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
                  key={option}
                >
                  <input checked={kind === option} className="mt-1" disabled={disabled} name="print-kind" onChange={() => setKind(option)} type="radio" />
                  <span className="space-y-0.5">
                    <span className="block font-medium text-text">
                      {PRINT_KIND_LABELS[option]}
                      {option !== "general" ? <span className="ml-2 text-sm font-normal text-text-secondary">({count} {count === 1 ? "estudio" : "estudios"})</span> : null}
                    </span>
                    <span className="block text-sm text-text-secondary">{disabled ? "No hay estudios de este tipo en la consulta." : DESCRIPTIONS[option]}</span>
                  </span>
                </label>
              );
            })}
          </div>

          {kind !== "general" && available.length > 1 ? (
            <fieldset className="space-y-2 rounded-xl border border-border p-3">
              <legend className="px-1 text-sm font-medium text-text">Estudios a incluir (cada uno sale en su propia página)</legend>
              {available.map((item) => (
                <label className="flex items-center gap-2 text-sm text-text" key={item.id}>
                  <input checked={selected.has(item.id)} onChange={() => toggle(item.id)} type="checkbox" />
                  {templateMeta(item.tipo).title} — {formatDate(item.fechaEstudio)}
                </label>
              ))}
            </fieldset>
          ) : null}

          {kind === "general" ? (
            <p className="text-sm text-text-secondary">
              {countFor("general") === 0 ? "Esta consulta no tiene estudios: el PDF General incluirá solo el resumen de la consulta." : `Incluirá el resumen de la consulta y ${countFor("general")} ${countFor("general") === 1 ? "estudio" : "estudios"}.`}
            </p>
          ) : null}
        </div>
      </Modal>
    </>
  );
}
