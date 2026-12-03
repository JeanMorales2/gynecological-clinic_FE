import { redirect } from "next/navigation";

// La pantalla suelta de "Reportes PDF" se retiró: los estudios se llenan y se imprimen desde la consulta.
export default function ReportesPdfPage() {
  redirect("/consultas");
}
