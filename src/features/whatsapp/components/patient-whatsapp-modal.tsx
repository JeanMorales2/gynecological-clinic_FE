"use client";

import { useEffect, useMemo, useState } from "react";
import { createPromotion, listPromotions, markPromotionSent, promotionTypeLabels, type Promotion } from "@/features/promociones";
import { todayInClinicTimezone } from "@/lib/dates";
import { firstName, promotionTemplateMessage, promotionTemplateTitle, promotionTemplateTypes } from "../templates";
import { WhatsappMessageModal, type WhatsappTemplate } from "./whatsapp-message-modal";

type PatientTarget = { id: string; nombreCompleto: string; telefono: string };

type PatientWhatsappModalProps = {
  patient: PatientTarget | null;
  onClose: () => void;
  /** Si se indica, esa promoción queda elegida de entrada (p. ej. desde una notificación de cumpleaños). */
  initialPromotion?: Promotion;
  /** Se llama cuando el envío quedó registrado en Promociones (para refrescar listas). */
  onRecorded?: () => void;
};

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

/** "Enviar mensaje" a una paciente: mensaje libre, promociones pendientes suyas o una plantilla de promoción. */
export function PatientWhatsappModal({ initialPromotion, onClose, onRecorded, patient }: PatientWhatsappModalProps) {
  const [loaded, setLoaded] = useState<{ patientId: string; items: Promotion[] } | null>(null);
  const patientId = patient?.id;
  const isLoading = patientId !== undefined && loaded?.patientId !== patientId;
  const pending = useMemo(() => (loaded && loaded.patientId === patientId ? loaded.items : []), [loaded, patientId]);

  useEffect(() => {
    if (!patientId) return;
    let isCurrent = true;
    listPromotions(patientId, "Generada")
      .then((result) => result.items)
      .catch(() => [] as Promotion[]) // sin promociones pendientes: igual se puede enviar un mensaje libre o una plantilla
      .then((items) => { if (isCurrent) setLoaded({ patientId, items }); });
    return () => { isCurrent = false; };
  }, [patientId]);

  const templates = useMemo<WhatsappTemplate[]>(() => {
    if (!patient) return [];
    const name = patient.nombreCompleto;
    const promotions = initialPromotion && !pending.some((promotion) => promotion.id === initialPromotion.id) ? [initialPromotion, ...pending] : pending;
    const pendingTemplates = promotions.map<WhatsappTemplate>((promotion) => ({
      id: `promo:${promotion.id}`,
      label: `${promotion.estado === "Generada" ? "Pendiente" : "Enviada"}: ${promotionTypeLabels[promotion.tipo]} (${formatDate(promotion.fechaGenerada)})`,
      message: `${promotion.titulo} ${promotion.mensaje}`,
      onSent: async () => { await markPromotionSent(promotion.id); onRecorded?.(); },
    }));
    const typeTemplates = promotionTemplateTypes.map<WhatsappTemplate>((tipo) => ({
      id: `tpl:${tipo}`,
      label: `Promoción: ${promotionTypeLabels[tipo]}`,
      message: promotionTemplateMessage(tipo, name),
      onSent: async (message) => {
        const created = await createPromotion({ patientId: patient.id, tipo, titulo: promotionTemplateTitle(tipo, name), mensaje: message.trim(), fechaGenerada: todayInClinicTimezone() });
        await markPromotionSent(created.id);
        onRecorded?.();
      },
    }));
    return [
      { id: "free", label: "Mensaje libre", message: `Hola ${firstName(name)}, ` },
      ...pendingTemplates,
      ...typeTemplates,
    ];
  }, [initialPromotion, onRecorded, patient, pending]);

  return <WhatsappMessageModal
    initialTemplateId={initialPromotion ? `promo:${initialPromotion.id}` : undefined}
    isLoadingTemplates={isLoading}
    isOpen={patient !== null}
    onClose={onClose}
    phones={patient ? [{ label: "Teléfono", value: patient.telefono }] : []}
    recipientName={patient?.nombreCompleto ?? ""}
    templates={templates}
    title="Enviar mensaje por WhatsApp"
  />;
}
