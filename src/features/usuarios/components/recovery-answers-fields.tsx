"use client";

import { useEffect, useState } from "react";
import { getRecoveryQuestions } from "@/features/auth";
import { Input } from "@/components/ui";

type RecoveryAnswersFieldsProps = {
  answers: string[];
  onChange: (answers: string[]) => void;
  onLoadError?: (message: string) => void;
};

/** Las 3 preguntas personales de recuperación (fijas, iguales para todos) con su campo de respuesta. */
export function RecoveryAnswersFields({ answers, onChange, onLoadError }: RecoveryAnswersFieldsProps) {
  const [questions, setQuestions] = useState<string[] | null>(null);

  useEffect(() => {
    let isCurrent = true;
    getRecoveryQuestions()
      .then((items) => { if (isCurrent) setQuestions(items); })
      .catch(() => { if (isCurrent) onLoadError?.("No se pudieron cargar las preguntas de recuperación."); });
    return () => { isCurrent = false; };
    // onLoadError solo se usa para informar; no debe volver a disparar la carga.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!questions) return <p className="text-sm text-text-secondary" role="status">Cargando preguntas de recuperación...</p>;
  return <fieldset className="space-y-3 rounded-xl border border-border p-3">
    <legend className="px-1 text-sm font-medium text-text">Preguntas de recuperación de contraseña</legend>
    {questions.map((question, index) => (
      <Input autoComplete="off" key={question} label={question} onChange={(event) => onChange(answers.map((value, position) => position === index ? event.target.value : value))} required value={answers[index] ?? ""} />
    ))}
  </fieldset>;
}
