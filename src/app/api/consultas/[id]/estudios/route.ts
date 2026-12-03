import { NextResponse } from "next/server";
import { forwardConsultasRequest, readJsonObject } from "../../proxy";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  return forwardConsultasRequest(`/api/consultas/${encodeURIComponent(id)}/estudios`, { method: "GET" });
}

export async function POST(request: Request, context: Context) {
  const { id } = await context.params;
  const payload = await readJsonObject(request);
  if (!payload) return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 });
  return forwardConsultasRequest(`/api/consultas/${encodeURIComponent(id)}/estudios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
