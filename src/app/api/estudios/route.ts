import { forwardConsultasRequest } from "../consultas/proxy";

export async function GET(request: Request) {
  return forwardConsultasRequest(`/api/estudios${new URL(request.url).search}`, { method: "GET" });
}
