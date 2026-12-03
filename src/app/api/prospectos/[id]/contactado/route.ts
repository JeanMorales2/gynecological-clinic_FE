import { forwardProspectosRequest } from "../../proxy";

type RouteContext = { params: Promise<{ id: string }> };

// Registra que ya se contactó al prospecto (el mensaje se envía a mano por WhatsApp desde el navegador).
export async function POST(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  return forwardProspectosRequest(`/api/prospectos/${encodeURIComponent(id)}/contactado`, { method: "POST" });
}
