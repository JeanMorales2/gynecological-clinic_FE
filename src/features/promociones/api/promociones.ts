export type PromotionType = "Cumpleanos" | "DiaFestivo" | "ClienteFrecuente" | "TerceraEdad"; export type PromotionStatus = "Generada" | "Enviada" | "Descartada";
export const promotionTypeLabels: Record<PromotionType, string> = { Cumpleanos: "Cumpleaños", DiaFestivo: "Día festivo", ClienteFrecuente: "Cliente frecuente", TerceraEdad: "Tercera edad" };
export type Promotion = { id: string; patientId: string; patientNombreCompleto: string | null; patientTelefono: string | null; tipo: PromotionType; titulo: string; mensaje: string; fechaGenerada: string; estado: PromotionStatus };
export type PagedPromotions = { items: Promotion[]; totalCount: number; page: number; pageSize: number };
export class PromocionesApiError extends Error { constructor(message: string, readonly status: number) { super(message); } }
async function request<T>(url: string, init?: RequestInit): Promise<T> { const response = await fetch(url, { ...init, cache: "no-store" }); const payload: unknown = await response.json().catch(() => null); if (!response.ok) { const message = payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string" ? payload.message : "No se pudo completar la operación."; throw new PromocionesApiError(message, response.status); } return payload as T; }
export function listPromotions(patientId?: string, estado?: PromotionStatus) { const query = new URLSearchParams({ page: "1", pageSize: "100" }); if (patientId) query.set("patientId", patientId); if (estado) query.set("estado", estado); return request<PagedPromotions>(`/api/promociones?${query}`); }
export function discardPromotion(id: string) { return request<Promotion>(`/api/promociones/${id}/descartar`, { method: "POST" }); }
export function createPromotion(input: { patientId: string; tipo: PromotionType; titulo: string; mensaje: string; fechaGenerada: string }) { return request<Promotion>("/api/promociones", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) }); }
export function deletePromotion(id: string) { return request<void>(`/api/promociones/${id}`, { method: "DELETE" }); }
export function generatePromotionsNow() { return request<{ generated: number }>("/api/promociones/generar-ahora", { method: "POST" }); }
export function markPromotionSent(id: string) { return request<Promotion>(`/api/promociones/${id}/enviada`, { method: "POST" }); }
export function listTodayBirthdayPromotions() { return request<Promotion[]>("/api/promociones/cumpleanos-hoy"); }
