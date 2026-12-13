import { useCreateRoomForm } from "../../hooks/rooms/useCreateRoomForm";

function CreateRoomForm() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const {
    formData,
    loading,
    error,
    success,
    validationErrors,
    handleChange,
    handleSubmit,
  } = useCreateRoomForm();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function getFieldClassName(hasError: boolean) {
    return `mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:ring-4 ${
      hasError
        ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
        : "border-slate-300 focus:border-slate-500 focus:ring-slate-100"
    }`;
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700"
        >
          Nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          aria-invalid={Boolean(validationErrors.name)}
          aria-describedby={validationErrors.name ? "name-error" : undefined}
          className={getFieldClassName(Boolean(validationErrors.name))}
        />
        {validationErrors.name && (
          <p id="name-error" className="mt-1.5 text-sm text-rose-700">
            {validationErrors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className={getFieldClassName(false)}
        />
      </div>

      <div>
        <label
          htmlFor="capacity"
          className="block text-sm font-medium text-slate-700"
        >
          Capacidad
        </label>
        <input
          id="capacity"
          name="capacity"
          type="number"
          min="1"
          step="1"
          value={formData.capacity}
          onChange={handleChange}
          required
          aria-invalid={Boolean(validationErrors.capacity)}
          aria-describedby={
            validationErrors.capacity ? "capacity-error" : undefined
          }
          className={getFieldClassName(Boolean(validationErrors.capacity))}
        />
        {validationErrors.capacity && (
          <p id="capacity-error" className="mt-1.5 text-sm text-rose-700">
            {validationErrors.capacity}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="location"
          className="block text-sm font-medium text-slate-700"
        >
          Ubicación
        </label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          required
          aria-invalid={Boolean(validationErrors.location)}
          aria-describedby={
            validationErrors.location ? "location-error" : undefined
          }
          className={getFieldClassName(Boolean(validationErrors.location))}
        />
        {validationErrors.location && (
          <p id="location-error" className="mt-1.5 text-sm text-rose-700">
            {validationErrors.location}
          </p>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Habitación registrada correctamente.
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? "Registrando..." : "Registrar habitación"}
      </button>
    </form>
  );
}

export default CreateRoomForm;
