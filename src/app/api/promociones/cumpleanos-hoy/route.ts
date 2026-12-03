import { forwardPromotionRequest } from "../proxy"; export async function GET() { return forwardPromotionRequest("/api/promociones/cumpleanos-hoy", { method: "GET" }); }
