"use client";

import { useState } from "react";
import { Button, Icon, Modal, PageMessage, Select } from "@/components/ui";
import { normalizeWhatsappPhone, openWhatsapp, type WhatsappTarget } from "../utils/whatsapp-url";

export type WhatsappTemplate = {
  id: string;
  label: string;
  message: string;
  /** Se ejecuta después de abrir WhatsApp (p. ej. para registrar el envío). Un error aquí no impide el envío. */
  onSent?: (message: string) => Promise<void> | void;
};

export type WhatsappPhone = { label: string; value: string };

type WhatsappMessageModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  recipientName: string;
  phones: WhatsappPhone[];
  templates: WhatsappTemplate[];
  initialTemplateId?: string;
  isLoadingTemplates?: boolean;
};

/** Elige mensaje y número, y redirige a la conversación por WhatsApp Web o WhatsApp Desktop. No envía nada automáticamente. */
export function WhatsappMessageModal(props: WhatsappMessageModalProps) {
  // Se remonta al abrir/cambiar de destinatario o de lista de plantillas para reiniciar el estado interno.
  return <Modal isOpen={props.isOpen} onClose={props.onClose} size="lg" title={props.title}>
    <WhatsappMessageBody key={`${props.recipientName}-${props.templates.map((template) => template.id).join("|")}`} {...props} />
  </Modal>;
}

function WhatsappMessageBody({ initialTemplateId, isLoadingTemplates = false, onClose, phones, recipientName, templates }: WhatsappMessageModalProps) {
  const usablePhones = phones.filter((phone) => normalizeWhatsappPhone(phone.value));
  const initial = templates.find((template) => template.id === initialTemplateId) ?? templates[0];
  const [templateId, setTemplateId] = useState(initial?.id ?? "");
  const [message, setMessage] = useState(initial?.message ?? "");
  const [phone, setPhone] = useState(usablePhones[0]?.value ?? "");
  const [notice, setNotice] = useState<{ text: string; variant: "success" | "error" } | null>(null);
  const [isSending, setIsSending] = useState(false);

  function chooseTemplate(id: string) {
    setTemplateId(id);
    setMessage(templates.find((template) => template.id === id)?.message ?? "");
    setNotice(null);
  }

  async function send(target: WhatsappTarget) {
    const normalized = normalizeWhatsappPhone(phone);
    if (!normalized) { setNotice({ text: "El teléfono no es válido para WhatsApp.", variant: "error" }); return; }

    // Abrir WhatsApp tiene que pasar dentro del clic (si no, el navegador bloquea la ventana emergente).
    openWhatsapp(normalized, message, target);
    const template = templates.find((item) => item.id === templateId);
    setIsSending(true);
    try {
      await template?.onSent?.(message);
      setNotice({ text: target === "web" ? "Se abrió WhatsApp Web con el mensaje. Revisalo y presioná enviar en WhatsApp." : "Se intentó abrir WhatsApp Desktop con el mensaje. Si no se abrió, probá con WhatsApp Web.", variant: "success" });
    } catch (reason) {
      setNotice({ text: `Se abrió WhatsApp, pero no se pudo registrar el envío: ${reason instanceof Error ? reason.message : "error desconocido"}`, variant: "error" });
    } finally {
      setIsSending(false);
    }
  }

  if (usablePhones.length === 0) {
    return <div className="space-y-4">
      <PageMessage message={`${recipientName} no tiene un teléfono válido para WhatsApp. Editá su ficha y cargá un número.`} />
      <div className="flex justify-end"><Button onClick={onClose} variant="outline">Cerrar</Button></div>
    </div>;
  }

  return <div className="space-y-4">
    {notice ? <PageMessage message={notice.text} variant={notice.variant} /> : null}
    <p className="text-sm text-text-secondary">El mensaje no se envía solo: se abre la conversación con <strong className="text-text">{recipientName}</strong> en WhatsApp con el texto ya escrito y vos lo enviás.</p>
    {usablePhones.length > 1 ? <Select label="Número" onChange={(event) => setPhone(event.target.value)} options={usablePhones.map((item) => ({ label: `${item.label}: ${item.value}`, value: item.value }))} value={phone} /> : <p className="text-sm text-text">Teléfono: <strong>{usablePhones[0].value}</strong></p>}
    {isLoadingTemplates ? <p className="text-sm text-text-secondary" role="status">Cargando promociones...</p> : null}
    <Select label="Tipo de mensaje" onChange={(event) => chooseTemplate(event.target.value)} options={templates.map((template) => ({ label: template.label, value: template.id }))} value={templateId} />
    <label className="block space-y-2 text-sm font-medium text-text">
      <span>Mensaje (podés editarlo antes de enviar)</span>
      <textarea className="min-h-32 w-full rounded-lg border border-border bg-surface px-3 py-2 text-base text-text outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary" maxLength={2000} onChange={(event) => setMessage(event.target.value)} value={message} />
    </label>
    <div className="flex flex-wrap justify-end gap-3 pt-2">
      <Button onClick={onClose} variant="outline">Cerrar</Button>
      <Button disabled={isSending} leadingIcon={<Icon name="monitor" size={18} />} onClick={() => void send("desktop")} variant="outline">WhatsApp Desktop</Button>
      <Button disabled={isSending} leadingIcon={<Icon name="sparkles" size={18} />} onClick={() => void send("web")}>WhatsApp Web</Button>
    </div>
  </div>;
}
