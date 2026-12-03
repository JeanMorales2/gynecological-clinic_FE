import type { ReportType, StudyHeaderData } from "@/features/reportes-pdf/types";

/** Contenido guardado en `datos`: el encabezado del informe y el bloque propio de la plantilla. */
export type EstudioDatos<TBlock = unknown> = {
  header: StudyHeaderData;
  data: TBlock;
};

export type EstudioCategoria = "Ultrasonido" | "Colposcopia";

export type Estudio = {
  id: string;
  consultaId: string;
  patientId: string;
  tipo: ReportType;
  categoria: EstudioCategoria;
  fechaEstudio: string;
  datos: EstudioDatos;
  realizadoPorId: string;
  consultaEstado: "Borrador" | "Finalizada";
  createdAtUtc: string;
  updatedAtUtc: string;
};

export type EstudioResumen = {
  id: string;
  consultaId: string;
  tipo: ReportType;
  categoria: EstudioCategoria;
  fechaEstudio: string;
  consultaEstado: "Borrador" | "Finalizada";
  createdAtUtc: string;
};

export type PagedEstudios = { items: EstudioResumen[]; totalCount: number; page: number; pageSize: number };

export type EstudioInput = { fechaEstudio: string; datos: EstudioDatos };

export class EstudiosApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, cache: "no-store" });
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string"
        ? payload.message
        : response.status === 403
          ? "No tenés permiso para ver los estudios."
          : "No se pudo completar la operación.";
    throw new EstudiosApiError(message, response.status);
  }
  return payload as T;
}

const json = { "Content-Type": "application/json" };

export function listEstudiosByConsulta(consultaId: string) {
  return request<Estudio[]>(`/api/consultas/${encodeURIComponent(consultaId)}/estudios`);
}

export function createEstudio(consultaId: string, tipo: ReportType, input: EstudioInput) {
  return request<Estudio>(`/api/consultas/${encodeURIComponent(consultaId)}/estudios`, {
    method: "POST",
    headers: json,
    body: JSON.stringify({ tipo, ...input }),
  });
}

export function getEstudio(id: string) {
  return request<Estudio>(`/api/estudios/${encodeURIComponent(id)}`);
}

export function updateEstudio(id: string, input: EstudioInput) {
  return request<Estudio>(`/api/estudios/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: json,
    body: JSON.stringify(input),
  });
}

export function deleteEstudio(id: string) {
  return request<void>(`/api/estudios/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function listEstudiosByPatient(
  patientId: string,
  options: { page?: number; pageSize?: number; categoria?: EstudioCategoria } = {},
) {
  const params = new URLSearchParams({ patientId, page: String(options.page ?? 1), pageSize: String(options.pageSize ?? 10) });
  if (options.categoria) params.set("categoria", options.categoria);
  return request<PagedEstudios>(`/api/estudios?${params}`);
}
