import { todayInClinicTimezone } from "@/lib/dates";

/** Edad en años cumplidos ("29 años") a la fecha indicada (por defecto hoy, en la zona de la clínica). */
export function calculateYears(fechaNacimiento: string, onDate: string = todayInClinicTimezone()): string {
  if (!fechaNacimiento) return "";
  const birth = new Date(`${fechaNacimiento}T12:00:00`);
  const reference = new Date(`${onDate}T12:00:00`);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(reference.getTime())) return "";
  let years = reference.getFullYear() - birth.getFullYear();
  if (
    reference.getMonth() < birth.getMonth() ||
    (reference.getMonth() === birth.getMonth() && reference.getDate() < birth.getDate())
  ) {
    years--;
  }
  return `${years} años`;
}
