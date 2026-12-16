import { AlertMessage } from "../../ui/AlertMessage";
import { FormField } from "../../ui/FormField";
import { formControlClassName } from "../../ui/formControlClassName";
import { useCreateRoomForm } from "../../../hooks/rooms/useCreateRoomForm";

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
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
      <FormField id="name" label="Nombre" error={validationErrors.name}>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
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
          value={formData.description}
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
          value={formData.capacity}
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
          value={formData.location}
          onChange={handleChange}
          required
          aria-invalid={Boolean(validationErrors.location)}
          aria-describedby={
            validationErrors.location ? "location-error" : undefined
          }
          className={formControlClassName(Boolean(validationErrors.location))}
        />
      </FormField>

      {error && <AlertMessage variant="error">{error}</AlertMessage>}

      {success && (
        <AlertMessage variant="success">
          Habitación registrada correctamente.
        </AlertMessage>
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
