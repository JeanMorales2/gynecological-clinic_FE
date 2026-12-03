import { promotionTypeLabels, type PromotionType } from "@/features/promociones";

/** Primer nombre para saludar ("Ana María López" → "Ana"). */
export function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

export const promotionTemplateTypes = ["Cumpleanos", "DiaFestivo", "ClienteFrecuente", "TerceraEdad"] as const satisfies readonly PromotionType[];

export function promotionTemplateTitle(tipo: PromotionType, fullName: string) {
  return tipo === "Cumpleanos" ? `¡Feliz cumpleaños, ${fullName}!` : promotionTypeLabels[tipo];
}

export function promotionTemplateMessage(tipo: PromotionType, fullName: string) {
  const name = firstName(fullName);
  switch (tipo) {
    case "Cumpleanos": return `¡Feliz cumpleaños, ${name}! Te deseamos un día lleno de alegría. Tenemos una oferta especial de cumpleaños para vos en tu próxima consulta. ¡Escribinos para agendar!`;
    case "DiaFestivo": return `Hola ${name}, en esta fecha especial tenemos una promoción para vos. Escribinos para conocer los detalles y agendar tu cita.`;
    case "ClienteFrecuente": return `Hola ${name}, gracias por confiar en nosotros. Como paciente frecuente tenés un beneficio especial en tu próxima consulta. Escribinos para agendar.`;
    case "TerceraEdad": return `Hola ${name}, tenemos una promoción especial para pacientes de la tercera edad. Escribinos para conocer los detalles y agendar tu cita.`;
  }
}

export function prospectInvitationMessage(fullName: string) {
  return `Hola ${firstName(fullName)}, te escribimos de la clínica. Te invitamos a agendar tu primera consulta con nosotros. Respondé este mensaje para coordinar el día y la hora que mejor te quede.`;
}
