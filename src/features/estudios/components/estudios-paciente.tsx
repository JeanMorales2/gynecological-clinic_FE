"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Button, Card, PageMessage, Select, Table, type TableColumn } from "@/components/ui";
import { printClinicalReportPdf, downloadClinicalReportPdf } from "@/features/reportes-pdf/utils/pdf-actions";
import { printConfigForTipo } from "@/features/reportes-pdf/utils/print-config";
import { EstudiosApiError, getEstudio, listEstudiosByPatient, type EstudioCategoria, type PagedEstudios, type EstudioResumen } from "../api";
import { bundleFromEstudio, templateMeta } from "../utils/estudio-bundle";

const PAGE_SIZE = 10;
type CategoryFilter = "" | EstudioCategoria;

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

/** Historial de ultrasonidos y colposcopias de una paciente (todas sus consultas), con reimpresión. */
export function EstudiosPaciente({ patientId }: { patientId: string }) {
  const [category, setCategory] = useState<CategoryFilter>("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<PagedEstudios | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const result = await listEstudiosByPatient(patientId, { page, pageSize: PAGE_SIZE, categoria: category || undefined });
        if (active) { setData(result); setError(""); }
      } catch (reason) {
        if (active) setError(reason instanceof EstudiosApiError ? reason.message : "No se pudieron cargar los estudios.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [patientId, page, category]);

  async function pdf(item: EstudioResumen, action: "print" | "download") {
    setBusyId(item.id);
    setError("");
    try {
      const estudio = await getEstudio(item.id);
      const params = { printConfig: printConfigForTipo(estudio.tipo), data: bundleFromEstudio(estudio), pageSize: "LETTER" as const };
      if (action === "print") await printClinicalReportPdf(params);
      else await downloadClinicalReportPdf(params);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo generar el PDF.");
    } finally {
      setBusyId(null);
    }
  }

  const columns: TableColumn<EstudioResumen>[] = [
    { key: "fechaEstudio", header: "Fecha", render: (item) => formatDate(item.fechaEstudio) },
    { key: "tipo", header: "Estudio", render: (item) => templateMeta(item.tipo).title },
    { key: "categoria", header: "Categoría", render: (item) => <Badge tone={item.categoria === "Ultrasonido" ? "info" : "warning"}>{item.categoria}</Badge> },
    {
      key: "id",
      header: "Acciones",
      render: (item) => (
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Link href={`/consultas/${item.consultaId}`}><Button size="sm" variant="ghost">Ver consulta</Button></Link>
          <Button disabled={busyId === item.id} onClick={() => void pdf(item, "print")} size="sm" variant="outline">Imprimir</Button>
          <Button disabled={busyId === item.id} onClick={() => void pdf(item, "download")} size="sm" variant="outline">Descargar PDF</Button>
        </div>
      ),
    },
  ];

  const totalCount = data?.totalCount ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const start = totalCount === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, totalCount);

  return (
    <Card
      action={
        <div className="w-48">
          <Select
            label="Categoría"
            onChange={(event) => { setLoading(true); setCategory(event.target.value as CategoryFilter); setPage(1); }}
            options={[{ label: "Todos", value: "" }, { label: "Ultrasonido", value: "Ultrasonido" }, { label: "Colposcopia", value: "Colposcopia" }]}
            value={category}
          />
        </div>
      }
      title="Estudios (ultrasonido y colposcopia)"
    >
      <PageMessage message={error} />
      {loading ? (
        <p className="text-sm text-text-secondary">Cargando estudios...</p>
      ) : (
        <Table
          caption="Estudios de la paciente"
          columns={columns}
          data={data?.items ?? []}
          emptyMessage="Esta paciente todavía no tiene estudios registrados."
          pagination={{
            currentPage: page,
            onNextPage: () => { setLoading(true); setPage((p) => Math.min(totalPages, p + 1)); },
            onPreviousPage: () => { setLoading(true); setPage((p) => Math.max(1, p - 1)); },
            summary: `Mostrando ${start}–${end} de ${totalCount} estudios`,
            totalPages,
          }}
        />
      )}
    </Card>
  );
}
