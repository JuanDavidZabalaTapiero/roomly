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
      <FormField id="name" label="Nombre" errors={validationErrors.name}>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={validationErrors.name.length > 0}
          className={formControlClassName(validationErrors.name.length > 0)}
        />
      </FormField>

      <FormField
        id="description"
        label="Descripción"
        errors={validationErrors.description}
      >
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
        errors={validationErrors.capacity}
      >
        <input
          id="capacity"
          name="capacity"
          type="number"
          min="1"
          max="2147483647"
          step="1"
          value={formData.capacity}
          onChange={handleChange}
          aria-invalid={validationErrors.capacity.length > 0}
          className={formControlClassName(validationErrors.capacity.length > 0)}
        />
      </FormField>

      <FormField
        id="location"
        label="Ubicación"
        errors={validationErrors.location}
      >
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          aria-invalid={validationErrors.location.length > 0}
          className={formControlClassName(validationErrors.location.length > 0)}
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
