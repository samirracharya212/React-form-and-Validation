"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import type { FieldError } from "react-hook-form";

type SharedProps = { name: string; label: string; hint?: string; error?: FieldError };

const controlStyle = "min-h-11 w-full min-w-0 flex-1 bg-transparent outline-none";

/** The parts every field has: label, underlined box, then the error or hint. */
function FieldFrame({ name, label, hint, error, children }: SharedProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs tracking-wider text-muted uppercase">
        {label}
      </label>
      <div
        className={`flex border-b focus-within:shadow-[0_1px_0] ${
          error ? "border-error focus-within:shadow-error" : "border-line focus-within:border-ink focus-within:shadow-ink"
        }`}
      >
        {children}
      </div>
      {error ? (
        <p id={`${name}-message`} role="alert" className="mt-1.5 text-sm font-semibold text-error">
          {error.message}
        </p>
      ) : (
        hint && (
          <p id={`${name}-message`} className="mt-1.5 text-sm text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Links the control to its message, so screen readers read them together. */
function describe({ name, hint, error }: SharedProps) {
  return {
    id: name,
    "aria-invalid": Boolean(error),
    "aria-describedby": error || hint ? `${name}-message` : undefined,
  };
}

/** A text input. Password inputs also get a Show/Hide button. */
export function TextField({
  label,
  hint,
  error,
  type = "text",
  ...input
}: SharedProps & ComponentProps<"input">) {
  const [isVisible, setIsVisible] = useState(false);
  const isPassword = type === "password";
  const shared = { name: input.name, label, hint, error };

  return (
    <FieldFrame {...shared}>
      <input
        {...input}
        {...describe(shared)}
        type={isPassword && isVisible ? "text" : type}
        className={controlStyle}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          aria-label={`${isVisible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          className="cursor-pointer pl-4 text-sm font-semibold"
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      )}
    </FieldFrame>
  );
}

/** A dropdown that starts on an empty "Select" choice. */
export function SelectField({
  label,
  hint,
  error,
  options,
  ...select
}: SharedProps & ComponentProps<"select"> & { options: string[] }) {
  const shared = { name: select.name, label, hint, error };

  return (
    <FieldFrame {...shared}>
      <select {...select} {...describe(shared)} className={`${controlStyle} cursor-pointer`}>
        <option value="" className="bg-cream">
          Select
        </option>
        {options.map((option) => (
          <option key={option} className="bg-cream">
            {option}
          </option>
        ))}
      </select>
    </FieldFrame>
  );
}
