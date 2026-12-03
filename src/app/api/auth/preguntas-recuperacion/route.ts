import { NextResponse } from "next/server";

const backendUrl = process.env.BACKEND_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL;

// Las tres preguntas de recuperación son fijas y públicas (se necesitan antes de iniciar sesión).
export async function GET() {
  if (!backendUrl) return NextResponse.json({ message: "La API no está configurada." }, { status: 500 });
  try {
    const response = await fetch(`${backendUrl}/api/auth/preguntas-recuperacion`, { cache: "no-store" });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch { return NextResponse.json({ message: "No se pudo comunicar con la API." }, { status: 502 }); }
}
