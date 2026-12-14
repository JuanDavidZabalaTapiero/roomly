import { AlertMessage } from "../ui/AlertMessage";
import { FormField } from "../ui/FormField";
import { formControlClassName } from "../ui/formControlClassName";
import { useCreateUserForm } from "../../hooks/users/useCreateUserForm";

export function CreateUserForm() {
  const {
    formData,
    loading,
    error,
    success,
    validationErrors,
    handleChange,
    handleSubmit,
  } = useCreateUserForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Registro de usuario
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Completa tus datos para crear una cuenta.
        </p>
      </div>

      {success && (
        <AlertMessage variant="success">
          ¡Usuario creado exitosamente!
        </AlertMessage>
      )}

      {error && <AlertMessage variant="error">{error}</AlertMessage>}

      <FormField id="name" label="Nombre" error={validationErrors.name}>
        <input
          id="name"
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(validationErrors.name)}
          aria-describedby={validationErrors.name ? "name-error" : undefined}
          className={formControlClassName(Boolean(validationErrors.name))}
        />
      </FormField>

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
          autoComplete="new-password"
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
        {loading ? "Guardando..." : "Registrarse"}
      </button>
    </form>
  );
}
