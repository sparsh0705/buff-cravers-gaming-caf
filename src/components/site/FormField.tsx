import { AlertCircle } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const fieldInputClass =
  "w-full rounded-md border border-input bg-surface px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring/40 aria-[invalid=true]:border-destructive";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function FieldShell({ id, label, required, error, hint, children, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-primary-soft" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="text-muted-foreground"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-medium text-destructive">
          <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
  shellClassName?: string;
};

export function TextField({ id, label, error, hint, required, shellClassName, className, ...rest }: TextFieldProps) {
  const shellProps = { id, label, error, ...(hint ? { hint } : {}), ...(required ? { required } : {}), ...(shellClassName ? { className: shellClassName } : {}) };
  return (
    <FieldShell {...shellProps}>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(fieldInputClass, className)}
        {...rest}
      />
    </FieldShell>
  );
}

type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
};

export function TextAreaField({ id, label, error, hint, required, className, ...rest }: TextAreaFieldProps) {
  const shellProps = { id, label, error, ...(hint ? { hint } : {}), ...(required ? { required } : {}) };
  return (
    <FieldShell {...shellProps}>
      <textarea
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(fieldInputClass, "min-h-32 resize-y", className)}
        {...rest}
      />
    </FieldShell>
  );
}

/** Focuses the first invalid field after a failed submit. */
export function focusFirstError(form: HTMLFormElement | null, errors: Record<string, string>) {
  if (!form) return;
  const first = Object.keys(errors)[0];
  if (!first) return;
  const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
  el?.focus();
}
