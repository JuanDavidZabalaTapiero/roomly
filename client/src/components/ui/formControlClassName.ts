export function formControlClassName(hasError = false) {
  const baseClasses =
    "mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:ring-4";

  const stateClasses = hasError
    ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
    : "border-slate-300 focus:border-slate-500 focus:ring-slate-100";

  return `${baseClasses} ${stateClasses}`;
}
