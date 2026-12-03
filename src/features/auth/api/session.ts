import type { AuthUser } from "@/stores/session";

type LoginCredentials = { email: string; password: string };
type LoginResponse = { user: AuthUser };

export class LoginError extends Error { }

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(credentials) });
  if (!response.ok) throw new LoginError("Correo o contraseña incorrectos.");
  return response.json() as Promise<LoginResponse>;
}

export async function logout(): Promise<void> { await fetch("/api/auth/logout", { method: "POST" }); }

/** Las 3 preguntas personales de recuperación (iguales para todos los usuarios). */
export async function getRecoveryQuestions(): Promise<string[]> {
  const response = await fetch("/api/auth/preguntas-recuperacion", { cache: "no-store" });
  if (!response.ok) throw new Error("No se pudieron cargar las preguntas de recuperación.");
  return response.json() as Promise<string[]>;
}

export class RecoverPasswordError extends Error { }

export async function recoverPassword(email: string, respuestas: string[], newPassword: string): Promise<void> {
  const response = await fetch("/api/auth/recuperar-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, respuestas, newPassword }),
  });
  if (!response.ok) {
    const payload: unknown = await response.json().catch(() => null);
    const message = payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string"
      ? payload.message : "No se pudo restablecer la contraseña.";
    throw new RecoverPasswordError(message);
  }
}

export class ChangePasswordError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  const response = await fetch("/api/auth/cambiar-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  if (!response.ok) {
    const payload: unknown = await response.json().catch(() => null);
    const message = payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string"
      ? payload.message : "No se pudo cambiar la contraseña.";
    throw new ChangePasswordError(message, response.status);
  }
}