import type { ReactNode } from "react";

type AlertVariant = "error" | "success" | "info";

type AlertMessageProps = {
  variant: AlertVariant;
  children: ReactNode;
};

const variantClasses: Record<AlertVariant, string> = {
  error: "border-rose-200 bg-rose-50 text-rose-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  info: "border-slate-200 bg-slate-50 text-slate-700",
};

export function AlertMessage({ variant, children }: AlertMessageProps) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <div
      role={role}
      className={`rounded-xl border px-4 py-3 text-sm ${variantClasses[variant]}`}
    >
      {children}
    </div>
  );
}
