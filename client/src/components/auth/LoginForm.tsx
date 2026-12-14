import { AlertMessage } from "../ui/AlertMessage";
import { FormField } from "../ui/FormField";
import { formControlClassName } from "../ui/formControlClassName";
import { useLoginForm } from "../../hooks/auth/useLoginForm";

export function LoginForm() {
  const {
    formData,
    loading,
    error,
    validationErrors,
    handleChange,
    handleSubmit,
  } = useLoginForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Iniciar sesión
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Ingresa tus datos para continuar.
        </p>
      </div>

      {error && <AlertMessage variant="error">{error}</AlertMessage>}

      <FormField id="email" label="Email" error={validationErrors.email}>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(validationErrors.email)}
          aria-describedby={validationErrors.email ? "email-error" : undefined}
          className={formControlClassName(Boolean(validationErrors.email))}
        />
      </FormField>

      <FormField
        id="password"
        label="Contraseña"
        error={validationErrors.password}
      >
        <input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          aria-invalid={Boolean(validationErrors.password)}
          aria-describedby={
            validationErrors.password ? "password-error" : undefined
          }
          className={formControlClassName(Boolean(validationErrors.password))}
        />
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Iniciando sesión..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
