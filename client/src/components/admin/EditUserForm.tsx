import { useUser } from "../../hooks/users/useUser";
import { useUpdateUserForm } from "../../hooks/users/useUpdateUserForm";

type EditUserFormProps = {
  userId: number;
};

function EditUserForm({ userId }: EditUserFormProps) {
  const { user, loading: loadingUser, error: loadError } = useUser(userId);

  const {
    values,
    loading: saving,
    error: saveError,
    success,
    handleChange,
    handleSubmit,
  } = useUpdateUserForm(user);

  const fieldClassName =
    "mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-4 focus:ring-slate-100";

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
    return (
      <p
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
      >
        {loadError}
      </p>
    );
  }

  if (!user) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        No se encontró el usuario.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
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
          autoComplete="name"
          required
          className={fieldClassName}
        />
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
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          required
          className={fieldClassName}
        />
      </div>

      <div>
        <label
          htmlFor="role"
          className="block text-sm font-medium text-slate-700"
        >
          Rol
        </label>
        <select
          id="role"
          name="role"
          value={values.role}
          onChange={handleChange}
          className={fieldClassName}
        >
          <option value="user">Usuario</option>
          <option value="admin">Administrador</option>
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
          Usuario actualizado correctamente.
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

export default EditUserForm;
