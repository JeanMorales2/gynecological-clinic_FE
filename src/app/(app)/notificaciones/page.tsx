"use client";

import { Card, Icon } from "@/components/ui";
import { BirthdayNotifications } from "@/features/notificaciones";
import { hasPermission, useSession } from "@/stores/session";

export default function Page() {
  const { isLoading: isSessionLoading, user } = useSession();
  if (isSessionLoading) return <p className="text-sm text-text-secondary" role="status">Cargando sesión...</p>;
  if (!hasPermission(user, "notificaciones.gestionar")) return <Card><p className="flex items-center gap-2 text-sm text-text-secondary"><Icon name="info" size={16} />No tenés permiso para ver las notificaciones.</p></Card>;
  return <div className="space-y-6">
    <div><h1 className="text-2xl font-semibold tracking-tight text-text">Notificaciones</h1><p className="mt-1 text-sm text-text-secondary">Pacientes que cumplen años hoy. El botón abre WhatsApp con la promoción lista para enviar.</p></div>
    <BirthdayNotifications />
  </div>;
}
