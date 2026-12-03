"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
import { Button, Card, Input } from "@/components/ui";
import { getRecoveryQuestions, recoverPassword, RecoverPasswordError } from "../api/session";

export function RecoverPasswordForm() {
  const router = useRouter();
  const [questions, setQuestions] = useState<string[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    getRecoveryQuestions()
      .then((items) => { if (isCurrent) setQuestions(items); })
      .catch(() => { if (isCurrent) setLoadError("No se pudieron cargar las preguntas de recuperación. Intentá de nuevo."); });
    return () => { isCurrent = false; };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (newPassword.length < 8) { setError("La nueva contraseña debe tener al menos 8 caracteres."); return; }
    if (newPassword !== confirmPassword) { setError("Las contraseñas no coinciden."); return; }

    setIsSubmitting(true);
    try {
      await recoverPassword(email, answers, newPassword);
      setSuccess(true);
      setTimeout(() => router.replace("/login"), 2500);
    } catch (reason) {
      setError(reason instanceof RecoverPasswordError ? reason.message : "No se pudo restablecer la contraseña.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <div className="w-full max-w-md space-y-6">
    <div className="flex justify-center"><BrandMark priority width={180} /></div>
    <Card className="shadow-sm">
      <div className="mb-6 space-y-2"><h1 className="text-2xl font-semibold tracking-tight text-text">Recuperar contraseña</h1><p className="text-sm text-text-secondary">Ingresá tu correo, respondé tus tres preguntas personales y elegí una contraseña nueva. Si no recordás las respuestas, pedile al administrador que restablezca tu contraseña.</p></div>
      {success
        ? <p className="rounded-lg bg-success-bg p-3 text-sm text-success" role="status">Tu contraseña se actualizó. Ya podés iniciar sesión con la nueva.</p>
        : loadError ? <p className="rounded-lg bg-danger-bg p-3 text-sm text-danger" role="alert">{loadError}</p>
        : !questions ? <p className="text-sm text-text-secondary" role="status">Cargando preguntas...</p>
        : <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
          {error ? <p className="rounded-lg bg-danger-bg p-3 text-sm text-danger" role="alert">{error}</p> : null}
          <Input autoComplete="email" label="Correo electrónico" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
          {questions.map((question, index) => (
            <Input autoComplete="off" key={question} label={question} onChange={(event) => setAnswers((current) => current.map((value, position) => position === index ? event.target.value : value))} required value={answers[index] ?? ""} />
          ))}
          <Input autoComplete="new-password" label="Contraseña nueva" minLength={8} onChange={(event) => setNewPassword(event.target.value)} required type="password" value={newPassword} />
          <Input autoComplete="new-password" label="Confirmar contraseña nueva" minLength={8} onChange={(event) => setConfirmPassword(event.target.value)} required type="password" value={confirmPassword} />
          <Button className="w-full" disabled={isSubmitting} type="submit">{isSubmitting ? "Verificando..." : "Restablecer contraseña"}</Button>
        </form>}
      <p className="mt-4 text-center text-sm text-text-secondary"><Link className="text-primary hover:underline" href="/login">Volver a iniciar sesión</Link></p>
    </Card>
  </div>;
}
