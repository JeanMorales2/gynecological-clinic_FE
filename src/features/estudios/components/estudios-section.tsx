"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Card, PageMessage, Select, useConfirmDialog } from "@/components/ui";
import type { Consulta } from "@/features/consulta-medica";
import type { Patient } from "@/features/pacientes";
import { REPORT_TEMPLATES } from "@/features/reportes-pdf/defaults";
import type { ReportType, UltrasoundReportType } from "@/features/reportes-pdf/types";
import { downloadClinicalReportPdf, printClinicalReportPdf } from "@/features/reportes-pdf/utils/pdf-actions";
import { printConfigForTipo } from "@/features/reportes-pdf/utils/print-config";
import { deleteEstudio, EstudiosApiError, listEstudiosByConsulta, type Estudio } from "../api";
import { bundleFromEstudio, templateMeta } from "../utils/estudio-bundle";
import { EstudioEditor } from "./estudio-editor";

type Props = {
  consulta: Consulta;
  patient: Patient;
};

type Editing = { tipo: ReportType; estudio: Estudio | null; readOnly: boolean };

const ULTRASOUND_OPTIONS = REPORT_TEMPLATES.filter((item) => item.category === "Ultrasonido").map((item) => ({ label: item.title, value: item.id }));

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

export function EstudiosSection({ consulta, patient }: Props) {
  const { confirm } = useConfirmDialog();
  const finalizada = consulta.estado === "Finalizada";
  const [estudios, setEstudios] = useState<Estudio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState<Editing | null>(null);
  const [ultrasoundType, setUltrasoundType] = useState<UltrasoundReportType>("usg-pelvico");
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadEstudios() {
      try {
        const items = await listEstudiosByConsulta(consulta.id);
        if (active) setEstudios(items);
      } catch (reason) {
        if (active) setError(reason instanceof EstudiosApiError ? reason.message : "No se pudieron cargar los estudios.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadEstudios();
    return () => {
      active = false;
    };
  }, [consulta.id]);

  function handleSaved(saved: Estudio) {
    setEstudios((current) => {
      const exists = current.some((item) => item.id === saved.id);
      return exists ? current.map((item) => (item.id === saved.id ? saved : item)) : [...current, saved];
    });
    setSuccess("El estudio se guardó correctamente.");
    setEditing(null);
  }

  async function handleDelete(estudio: Estudio) {
    if (!(await confirm(`¿Eliminar el estudio "${templateMeta(estudio.tipo).title}" del ${formatDate(estudio.fechaEstudio)}? Esta acción no se puede deshacer.`, { danger: true, confirmLabel: "Eliminar" }))) return;
    setBusyId(estudio.id);
    setError("");
    setSuccess("");
    try {
      await deleteEstudio(estudio.id);
      setEstudios((current) => current.filter((item) => item.id !== estudio.id));
      setSuccess("El estudio se eliminó.");
    } catch (reason) {
      setError(reason instanceof EstudiosApiError ? reason.message : "No se pudo eliminar el estudio.");
    } finally {
      setBusyId(null);
    }
  }

  async function handlePdf(estudio: Estudio, action: "print" | "download") {
    setBusyId(estudio.id);
    setError("");
    try {
      const params = { printConfig: printConfigForTipo(estudio.tipo), data: bundleFromEstudio(estudio), pageSize: "LETTER" as const };
      if (action === "print") await printClinicalReportPdf(params);
      else await downloadClinicalReportPdf(params);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo generar el PDF.");
    } finally {
      setBusyId(null);
    }
  }

  if (editing) {
    return (
      <EstudioEditor
        consulta={consulta}
        estudio={editing.estudio}
        onClose={() => setEditing(null)}
        onSaved={handleSaved}
        patient={patient}
        readOnly={editing.readOnly}
        tipo={editing.tipo}
      />
    );
  }

  return (
    <div className="space-y-5">
      <PageMessage message={error} />
      <PageMessage message={success} variant="success" />

      {finalizada ? (
        <p className="text-sm text-text-secondary">La consulta está finalizada: los estudios se pueden ver e imprimir, pero ya no se pueden agregar, editar ni eliminar.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-border p-4">
            <h3 className="font-semibold text-text">Agregar ultrasonido</h3>
            <Select label="Tipo de ultrasonido" onChange={(event) => setUltrasoundType(event.target.value as UltrasoundReportType)} options={ULTRASOUND_OPTIONS} value={ultrasoundType} />
            <Button onClick={() => setEditing({ tipo: ultrasoundType, estudio: null, readOnly: false })} size="sm">+ Agregar ultrasonido</Button>
          </div>
          <div className="space-y-3 rounded-xl border border-border p-4">
            <h3 className="font-semibold text-text">Agregar colposcopia</h3>
            <p className="text-sm text-text-secondary">{templateMeta("colposcopia").description}</p>
            <Button onClick={() => setEditing({ tipo: "colposcopia", estudio: null, readOnly: false })} size="sm">+ Agregar colposcopia</Button>
          </div>
        </div>
      )}

      <Card title="Estudios de esta consulta">
        {loading ? (
          <p className="text-sm text-text-secondary">Cargando estudios...</p>
        ) : estudios.length === 0 ? (
          <p className="text-sm text-text-secondary">Todavía no hay estudios registrados en esta consulta.</p>
        ) : (
          <ul className="divide-y divide-border">
            {estudios.map((estudio) => {
              const meta = templateMeta(estudio.tipo);
              const busy = busyId === estudio.id;
              return (
                <li className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between" key={estudio.id}>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-text">{meta.title}</span>
                      <Badge tone={estudio.categoria === "Ultrasonido" ? "info" : "warning"}>{estudio.categoria}</Badge>
                    </div>
                    <p className="text-sm text-text-secondary">Fecha del estudio: {formatDate(estudio.fechaEstudio)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => setEditing({ tipo: estudio.tipo, estudio, readOnly: finalizada })} size="sm" variant="outline">{finalizada ? "Ver" : "Editar"}</Button>
                    <Button disabled={busy} onClick={() => void handlePdf(estudio, "print")} size="sm" variant="outline">Imprimir</Button>
                    <Button disabled={busy} onClick={() => void handlePdf(estudio, "download")} size="sm" variant="outline">Descargar PDF</Button>
                    {finalizada ? null : <Button disabled={busy} onClick={() => void handleDelete(estudio)} size="sm" variant="ghost">Eliminar</Button>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
