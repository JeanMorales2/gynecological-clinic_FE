import { NextResponse } from "next/server";
import { forwardConsultasRequest, readJsonObject } from "../../consultas/proxy";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  return forwardConsultasRequest(`/api/estudios/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function PUT(request: Request, context: Context) {
  const { id } = await context.params;
  const payload = await readJsonObject(request);
  if (!payload) return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 });
  return forwardConsultasRequest(`/api/estudios/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params;
  return forwardConsultasRequest(`/api/estudios/${encodeURIComponent(id)}`, { method: "DELETE" });
}
