import { useRoom } from "../../hooks/rooms/useRoom";
import { useUpdateRoomForm } from "../../hooks/rooms/useUpdateRoomForm";

type EditRoomFormProps = {
  roomId: number;
};

function EditRoomForm({ roomId }: EditRoomFormProps) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const { room, loading: loadingRoom, error: loadError } = useRoom(roomId);

  const {
    values,
    loading: saving,
    error: saveError,
    success,
    validationErrors,
    handleChange,
    handleSubmit,
  } = useUpdateRoomForm(room);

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

  if (loadingRoom) {
    return (
      <p
        role="status"
        className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm"
      >
        Cargando habitación...
      </p>
    );
  }

  if (loadError) {
    return (
      <p
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
      >
        {loadError}
      </p>
    );
  }

  if (!room) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        No se encontró la habitación.
      </p>
    );
  }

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
          value={values.name}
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
          value={values.description}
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
          value={values.capacity}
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
          value={values.location}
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

      <div>
        <label
          htmlFor="is_active"
          className="block text-sm font-medium text-slate-700"
        >
          Estado
        </label>
        <select
          id="is_active"
          name="is_active"
          value={values.is_active}
          onChange={handleChange}
          className={getFieldClassName(false)}
        >
          <option value="true">Activa</option>
          <option value="false">Inactiva</option>
        </select>
      </div>

      {saveError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {saveError}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Habitación actualizada correctamente.
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {saving ? "Guardando..." : "Guardar cambios"}
      </button>
    </form>
  );
}

export default EditRoomForm;
