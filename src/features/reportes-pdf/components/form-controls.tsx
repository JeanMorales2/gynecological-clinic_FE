"use client";

import type { ReactNode } from "react";
import { Button, Input } from "@/components/ui";
import type { BiometricMeasure, PriorUltrasoundRow } from "../types";

const textareaBaseClass =
  "min-h-20 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary";

export function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
      <h3 className="border-b border-border pb-2 text-sm font-semibold uppercase tracking-wide text-primary">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function TextareaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block space-y-1.5 text-sm font-medium text-text">
      <span>{label}</span>
      <textarea
        className={textareaBaseClass}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        value={value}
      />
    </label>
  );
}

export function ChoiceChips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/70 bg-bg/50 px-3 py-2">
      <span className="text-sm text-text">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                active
                  ? "bg-primary text-on-primary"
                  : "border border-border bg-surface text-text-secondary hover:bg-primary-soft hover:text-primary"
              }`}
              key={option}
              onClick={() => onChange(active ? ("" as T) : option)}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BiometricRowInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: BiometricMeasure;
  onChange: (next: BiometricMeasure) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2 rounded-lg border border-border/70 bg-bg/40 p-2.5 sm:grid-cols-3 sm:items-end">
      <span className="text-sm font-semibold text-primary sm:pb-2">{label}</span>
      <Input
        label="MED (mm)"
        onChange={(e) => onChange({ ...value, medMm: e.target.value })}
        placeholder="Ej. 24.5"
        value={value.medMm}
      />
      <Input
        label="S.G."
        onChange={(e) => onChange({ ...value, sg: e.target.value })}
        placeholder="Ej. 21.4"
        value={value.sg}
      />
    </div>
  );
}

export function PriorUltrasoundsEditor({
  rows,
  onChange,
}: {
  rows: PriorUltrasoundRow[];
  onChange: (next: PriorUltrasoundRow[]) => void;
}) {
  function addRow() {
    onChange([
      ...rows,
      {
        id: `${Date.now()}-${rows.length}`,
        fecha: "",
        sg: "",
        traspola: "",
        hallazgo: "",
      },
    ]);
  }

  function updateRow(
    id: string,
    field: keyof Omit<PriorUltrasoundRow, "id">,
    value: string,
  ) {
    onChange(
      rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  }

  function removeRow(id: string) {
    onChange(rows.filter((row) => row.id !== id));
  }

  return (
    <FormSection title="Ultrasonidos previos">
      <div className="space-y-3">
        {rows.map((row, index) => (
          <div
            className="grid gap-2 rounded-lg border border-border/70 bg-bg/40 p-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
            key={row.id}
          >
            <Input
              label={`Fecha #${index + 1}`}
              onChange={(e) => updateRow(row.id, "fecha", e.target.value)}
              placeholder="DD/MM/AAAA"
              value={row.fecha}
            />
            <Input
              label="S.G."
              onChange={(e) => updateRow(row.id, "sg", e.target.value)}
              placeholder="Ej. 10.4"
              value={row.sg}
            />
            <Input
              label="Traspola."
              onChange={(e) => updateRow(row.id, "traspola", e.target.value)}
              placeholder="Ej. 11.0"
              value={row.traspola}
            />
            <Input
              label="Hallazgo"
              onChange={(e) => updateRow(row.id, "hallazgo", e.target.value)}
              placeholder="Resumen"
              value={row.hallazgo}
            />
            <Button
              onClick={() => removeRow(row.id)}
              size="sm"
              variant="ghost"
            >
              Quitar
            </Button>
          </div>
        ))}
        <Button onClick={addRow} size="sm" variant="outline">
          + Agregar ultrasonido previo
        </Button>
      </div>
    </FormSection>
  );
}
