"use client";

import { useState, type FormEvent } from "react";
import { Button, Icon, Input } from "@/components/ui";
import { RecoveryAnswersFields } from "./recovery-answers-fields";

type UsuarioCredencialesFormProps = {
  kind: "password" | "recuperacion";
  userName: string;
  isSubmitting: boolean;
  submitError: string;
  onCancel: () => void;
  onSubmitPassword: (newPassword: string) => Promise<void>;
  onSubmitAnswers: (answers: string[]) => Promise<void>;
};

/** Formulario del administrador para fijar una contraseña nueva o actualizar las respuestas de recuperación de un usuario. */
export function UsuarioCredencialesForm({ isSubmitting, kind, onCancel, onSubmitAnswers, onSubmitPassword, submitError, userName }: UsuarioCredencialesFormProps) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError("");
    if (kind === "password") {
      if (newPassword.length < 8) { setValidationError("La contraseña debe tener al menos 8 caracteres."); return; }
      if (newPassword !== confirmPassword) { setValidationError("Las contraseñas no coinciden."); return; }
      await onSubmitPassword(newPassword);
      return;
    }
    if (answers.some((answer) => answer.trim().length < 2)) { setValidationError("Respondé las tres preguntas (mínimo 2 caracteres cada una)."); return; }
    await onSubmitAnswers(answers.map((answer) => answer.trim()));
  }

  const error = validationError || submitError;
  return <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
    {error ? <div className="flex items-start gap-2 rounded-lg bg-danger-bg p-3 text-sm text-danger" role="alert"><Icon name="alert" size={18} /><span>{error}</span></div> : null}
    {kind === "password"
      ? <>
        <p className="text-sm text-text-secondary">Vas a fijar una contraseña nueva para <strong className="text-text">{userName}</strong>. Pasale la contraseña por un medio seguro; la persona podrá cambiarla después desde su cuenta.</p>
        <Input autoComplete="new-password" label="Contraseña nueva" minLength={8} onChange={(event) => setNewPassword(event.target.value)} required type="password" value={newPassword} />
        <Input autoComplete="new-password" label="Confirmar contraseña nueva" minLength={8} onChange={(event) => setConfirmPassword(event.target.value)} required type="password" value={confirmPassword} />
      </>
      : <>
        <p className="text-sm text-text-secondary">Las respuestas que cargues reemplazan a las anteriores de <strong className="text-text">{userName}</strong>. No se pueden consultar después: solo se guarda una versión cifrada.</p>
        <RecoveryAnswersFields answers={answers} onChange={setAnswers} onLoadError={setValidationError} />
      </>}
    <div className="flex flex-wrap justify-end gap-3 pt-2">
      <Button disabled={isSubmitting} onClick={onCancel} variant="outline">Cancelar</Button>
      <Button disabled={isSubmitting} type="submit">{isSubmitting ? "Guardando..." : kind === "password" ? "Guardar contraseña" : "Guardar respuestas"}</Button>
    </div>
  </form>;
}
