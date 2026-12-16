import { AlertMessage } from "../../ui/AlertMessage";
import { FormField } from "../../ui/FormField";
import { formControlClassName } from "../../ui/formControlClassName";
import { useRoom } from "../../../hooks/rooms/useRoom";
import { useUpdateRoomForm } from "../../../hooks/rooms/useUpdateRoomForm";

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
    return <AlertMessage variant="error">{loadError}</AlertMessage>;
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
      <FormField id="name" label="Nombre" error={validationErrors.name}>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          required
          aria-invalid={Boolean(validationErrors.name)}
          aria-describedby={validationErrors.name ? "name-error" : undefined}
          className={formControlClassName(Boolean(validationErrors.name))}
        />
      </FormField>

      <FormField id="description" label="Descripción">
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          rows={3}
          className={formControlClassName()}
        />
      </FormField>

      <FormField
        id="capacity"
        label="Capacidad"
        error={validationErrors.capacity}
      >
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
          className={formControlClassName(Boolean(validationErrors.capacity))}
        />
      </FormField>

      <FormField
        id="location"
        label="Ubicación"
        error={validationErrors.location}
      >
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
          className={formControlClassName(Boolean(validationErrors.location))}
        />
      </FormField>

      <FormField id="is_active" label="Estado">
        <select
          id="is_active"
          name="is_active"
          value={values.is_active}
          onChange={handleChange}
          className={formControlClassName()}
        >
          <option value="true">Activa</option>
          <option value="false">Inactiva</option>
        </select>
      </FormField>

      {saveError && <AlertMessage variant="error">{saveError}</AlertMessage>}

      {success && (
        <AlertMessage variant="success">
          Habitación actualizada correctamente.
        </AlertMessage>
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
