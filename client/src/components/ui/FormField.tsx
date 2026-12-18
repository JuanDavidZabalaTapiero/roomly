import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  errors: string[];
  children: ReactNode;
};

export function FormField({ id, label, errors, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      {children}

      {errors.length > 0 && (
        <ul className="mt-1.5 space-y-1 text-sm text-rose-600">
          {errors.map((message, index) => (
            <li key={`${index}-${message}`}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
