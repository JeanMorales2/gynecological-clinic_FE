"use client";

import { Badge, Button, Icon, Table, type TableColumn } from "@/components/ui";
import type { StaffUser } from "../api";

type UsuariosTableProps = {
  users: StaffUser[];
  isUpdatingId: string | null;
  onEdit: (user: StaffUser) => void;
  onDeactivate: (user: StaffUser) => void;
  onReactivate: (user: StaffUser) => void;
  onResetPassword: (user: StaffUser) => void;
  onEditRecovery: (user: StaffUser) => void;
};

const roleLabels: Record<string, string> = {
  Admin: "Administrador",
  Recepcionista: "Recepcionista",
  Ginecologa: "Ginecóloga",
};

export function UsuariosTable({
  isUpdatingId,
  onDeactivate,
  onEdit,
  onReactivate,
  onResetPassword,
  onEditRecovery,
  users,
}: UsuariosTableProps) {
  const columns: TableColumn<StaffUser>[] = [
    { key: "nombreCompleto", header: "Nombre" },
    {
      key: "telefono",
      header: "Teléfono",
      render: (user) => user.telefono || "Sin teléfono",
    },
    { key: "role", header: "Rol", render: (user) => roleLabels[user.role] ?? user.role },
    {
      key: "activo",
      header: "Estado",
      render: (user) => (
        <Badge
          icon={<Icon name={user.activo ? "check" : "circle"} size={16} />}
          tone={user.activo ? "success" : "neutral"}
        >
          {user.activo ? "Activo" : "Inactivo"}
        </Badge>
      ),
    },
    {
      key: "recuperacionConfigurada",
      header: "Recuperación",
      render: (user) => user.recuperacionConfigurada
        ? <Badge icon={<Icon name="check" size={16} />} tone="success">Configurada</Badge>
        : <Badge icon={<Icon name="alert" size={16} />} tone="warning">Sin preguntas</Badge>,
    },
    {
      key: "id",
      header: "Acciones",
      render: (user) => (
        <div className="flex items-center gap-2">
          <Button
            aria-label={`Editar a ${user.nombreCompleto}`}
            disabled={isUpdatingId === user.id}
            onClick={() => onEdit(user)}
            size="sm"
            variant="ghost"
          >
            Editar
          </Button>
          <Button
            aria-label={`Cambiar contraseña de ${user.nombreCompleto}`}
            disabled={isUpdatingId === user.id}
            onClick={() => onResetPassword(user)}
            size="sm"
            variant="ghost"
          >
            Contraseña
          </Button>
          <Button
            aria-label={`Actualizar preguntas de recuperación de ${user.nombreCompleto}`}
            disabled={isUpdatingId === user.id}
            onClick={() => onEditRecovery(user)}
            size="sm"
            variant="ghost"
          >
            Preguntas
          </Button>
          {user.activo ? (
            <Button
              aria-label={`Desactivar a ${user.nombreCompleto}`}
              disabled={isUpdatingId === user.id}
              onClick={() => onDeactivate(user)}
              size="sm"
              variant="ghost"
            >
              Desactivar
            </Button>
          ) : (
            <Button
              aria-label={`Reactivar a ${user.nombreCompleto}`}
              disabled={isUpdatingId === user.id}
              onClick={() => onReactivate(user)}
              size="sm"
              variant="outline"
            >
              Reactivar
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Table
      caption="Usuarios y roles"
      columns={columns}
      data={users}
      emptyMessage="Todavía no hay usuarios registrados."
    />
  );
}
