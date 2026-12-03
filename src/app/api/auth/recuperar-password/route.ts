import { NextResponse } from "next/server";

const backendUrl = process.env.BACKEND_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: Request) {
  if (!backendUrl) return NextResponse.json({ message: "La API no está configurada." }, { status: 500 });

  let payload: { email?: unknown; respuestas?: unknown; newPassword?: unknown };
  try { payload = await request.json() as typeof payload; }
  catch { return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 }); }
  if (typeof payload.email !== "string" || typeof payload.newPassword !== "string" || !Array.isArray(payload.respuestas) || payload.respuestas.some((item) => typeof item !== "string"))
    return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 });

  try {
    const response = await fetch(`${backendUrl}/api/auth/recuperar-password`, {
      method: "POST", cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: payload.email, respuestas: payload.respuestas, newPassword: payload.newPassword }),
    });
    const body = await response.text();
    if (!body) return new NextResponse(null, { status: response.status });
    try { return NextResponse.json(JSON.parse(body), { status: response.status }); }
    catch { return NextResponse.json({ message: "La API devolvió una respuesta inválida." }, { status: 502 }); }
  } catch { return NextResponse.json({ message: "No se pudo comunicar con la API." }, { status: 502 }); }
}
