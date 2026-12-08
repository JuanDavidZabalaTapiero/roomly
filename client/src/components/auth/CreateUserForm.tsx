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

  const inputClassName =
    "mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100";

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
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          ¡Usuario creado exitosamente!
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700"
        >
          Nombre
        </label>
        <input
          id="name"
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(validationErrors.name)}
          aria-describedby={validationErrors.name ? "name-error" : undefined}
          className={inputClassName}
        />
        {validationErrors.name && (
          <p id="name-error" className="mt-1.5 text-sm text-rose-600">
            {validationErrors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(validationErrors.email)}
          aria-describedby={validationErrors.email ? "email-error" : undefined}
          className={inputClassName}
        />
        {validationErrors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-rose-600">
            {validationErrors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-slate-700"
        >
          Contraseña
        </label>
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
          className={inputClassName}
        />
        {validationErrors.password && (
          <p id="password-error" className="mt-1.5 text-sm text-rose-600">
            {validationErrors.password}
          </p>
        )}
      </div>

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
