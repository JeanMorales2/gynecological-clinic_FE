import { NextResponse } from "next/server";
import { forwardUsuariosRequest, readJsonObject } from "../../proxy";

type RouteContext = { params: Promise<{ id: string }> };

// El administrador fija una contraseña nueva para otro usuario.
export async function POST(request: Request, { params }: RouteContext) {
  const payload = await readJsonObject(request);
  if (!payload) return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 });

  const { id } = await params;
  return forwardUsuariosRequest(`/api/usuarios/${encodeURIComponent(id)}/password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
