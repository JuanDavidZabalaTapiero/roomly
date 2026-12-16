import { AlertMessage } from "../../ui/AlertMessage";
import { FormField } from "../../ui/FormField";
import { formControlClassName } from "../../ui/formControlClassName";
import { useUser } from "../../../hooks/users/useUser";
import { useUpdateUserForm } from "../../../hooks/users/useUpdateUserForm";

type EditUserFormProps = {
  userId: number;
};

function EditUserForm({ userId }: EditUserFormProps) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const { user, loading: loadingUser, error: loadError } = useUser(userId);

  const {
    values,
    loading: saving,
    error: saveError,
    success,
    validationErrors,
    handleChange,
    handleSubmit,
  } = useUpdateUserForm(user);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  if (loadingUser) {
    return (
      <p
        role="status"
        className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm"
      >
        Cargando usuario...
      </p>
    );
  }

  if (loadError) {
    return <AlertMessage variant="error">{loadError}</AlertMessage>;
  }

  if (!user) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        No se encontró el usuario.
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
          autoComplete="name"
          required
          aria-invalid={Boolean(validationErrors.name)}
          aria-describedby={validationErrors.name ? "name-error" : undefined}
          className={formControlClassName(Boolean(validationErrors.name))}
        />
      </FormField>

      <FormField id="email" label="Email" error={validationErrors.email}>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          required
          aria-invalid={Boolean(validationErrors.email)}
          aria-describedby={validationErrors.email ? "email-error" : undefined}
          className={formControlClassName(Boolean(validationErrors.email))}
        />
      </FormField>

      <FormField id="role" label="Rol">
        <select
          id="role"
          name="role"
          value={values.role}
          onChange={handleChange}
          className={formControlClassName()}
        >
          <option value="user">Usuario</option>
          <option value="admin">Administrador</option>
        </select>
      </FormField>

      {saveError && <AlertMessage variant="error">{saveError}</AlertMessage>}

      {success && (
        <AlertMessage variant="success">
          Usuario actualizado correctamente.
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

export default EditUserForm;
