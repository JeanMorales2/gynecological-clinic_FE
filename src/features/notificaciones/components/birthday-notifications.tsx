"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Card, Icon, PageMessage } from "@/components/ui";
import { listTodayBirthdayPromotions, PromocionesApiError, type Promotion } from "@/features/promociones";
import { PatientWhatsappModal } from "@/features/whatsapp";

/** Pacientes que cumplen años hoy, con el botón para enviarles la promoción por WhatsApp (no se envía solo). */
export function BirthdayNotifications() {
  const [items, setItems] = useState<Promotion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Promotion | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);
  const reload = () => { setIsLoading(true); setRefreshKey((key) => key + 1); };

  useEffect(() => {
    let isCurrent = true;
    listTodayBirthdayPromotions()
      .then((result) => { if (isCurrent) { setItems(result); setError(""); } })
      .catch((reason) => { if (isCurrent) setError(reason instanceof PromocionesApiError ? reason.message : "No se pudieron cargar los cumpleaños de hoy."); })
      .finally(() => { if (isCurrent) setIsLoading(false); });
    return () => { isCurrent = false; };
  }, [refreshKey]);

  if (isLoading) return <p className="text-sm text-text-secondary" role="status">Cargando notificaciones...</p>;
  if (error) return <><PageMessage message={error} /><Button onClick={reload} variant="outline">Reintentar</Button></>;
  if (items.length === 0) return <Card><p className="flex items-center gap-2 text-sm text-text-secondary"><Icon name="info" size={16} />Hoy no hay pacientes de cumpleaños.</p></Card>;

  return <>
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <Card>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 text-primary" name="gift" size={22} />
                <div>
                  <p className="font-medium text-text">{item.patientNombreCompleto ?? "Paciente"} está de cumpleaños hoy</p>
                  <p className="text-sm text-text-secondary">{item.patientTelefono ?? "Sin teléfono registrado"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={item.estado === "Enviada" ? "success" : "info"}>{item.estado === "Enviada" ? "Promoción enviada" : "Pendiente de enviar"}</Badge>
                <Button
                  aria-label={`Enviar promoción de cumpleaños a ${item.patientNombreCompleto ?? "la paciente"}`}
                  disabled={!item.patientTelefono}
                  onClick={() => setSelected(item)}
                  size="sm"
                >
                  {item.estado === "Enviada" ? "Reenviar promoción" : "Enviar promoción"}
                </Button>
              </div>
            </div>
          </Card>
        </li>
      ))}
    </ul>
    <PatientWhatsappModal
      initialPromotion={selected ?? undefined}
      onClose={() => setSelected(null)}
      onRecorded={reload}
      patient={selected ? { id: selected.patientId, nombreCompleto: selected.patientNombreCompleto ?? "Paciente", telefono: selected.patientTelefono ?? "" } : null}
    />
  </>;
}
