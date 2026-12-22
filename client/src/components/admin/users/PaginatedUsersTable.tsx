import { Link } from "react-router";
import { AlertMessage } from "../../ui/AlertMessage";
import { ConfirmDialog } from "../../ui/ConfirmDialog";
import { usePaginatedUsers } from "../../../hooks/users/usePaginatedUsers";
import { useDeleteUser } from "../../../hooks/users/useDeleteUser";
import type { User } from "../../../types/user";

function PaginatedUsersTable() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const {
    users,
    total,
    page,
    totalPages,
    setPage,
    loading,
    error: loadError,
    reload,
  } = usePaginatedUsers();

  const {
    deletingUserId,
    error: deleteError,
    success: deleteSuccess,
    deleteUserById,
  } = useDeleteUser();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function handleDeleteUser(userId: number) {
    const wasDeleted = await deleteUserById(userId);

    if (!wasDeleted) {
      return;
    }

    if (users.length === 1 && page > 1) {
      setPage(page - 1);
      return;
    }

    await reload();
  }

  function renderDeleteDialog(userId: number) {
    const isDeleting = deletingUserId === userId;

    async function confirmDeleteUser() {
      await handleDeleteUser(userId);
    }

    return (
      <ConfirmDialog
        trigger={
          <button
            type="button"
            disabled={deletingUserId !== null}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Eliminando..." : "Eliminar"}
          </button>
        }
        title="¿Eliminar usuario?"
        description="Esta acción eliminará al usuario de Roomly y no se puede deshacer."
        confirmLabel="Sí, eliminar"
        onConfirm={confirmDeleteUser}
      />
    );
  }

  function renderHeading(heading: string) {
    return (
      <th
        key={heading}
        scope="col"
        className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
      >
        {heading}
      </th>
    );
  }

  function renderUserRow(user: User) {
    return (
      <tr key={user.id} className="transition-colors hover:bg-slate-50">
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">
          {user.id}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
          {user.name}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
          {user.email}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {user.role}
          </span>
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
          {new Date(user.created_at).toLocaleDateString("es-CO")}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <Link
            to={`/dashboard/users/${user.id}/edit`}
            className="font-medium text-slate-700 transition hover:text-slate-950"
          >
            Editar
          </Link>
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          {renderDeleteDialog(user.id)}
        </td>
      </tr>
    );
  }

  function goToPreviousPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  function goToNextPage() {
    if (page < totalPages) {
      setPage(page + 1);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  if (loading) {
    return (
      <p
        role="status"
        className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500"
      >
        Cargando usuarios...
      </p>
    );
  }

  if (loadError) {
    return (
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:flex-1">
          <AlertMessage variant="error">{loadError}</AlertMessage>
        </div>

        <button
          type="button"
          onClick={reload}
          className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
        No hay usuarios registrados.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {deleteError && (
        <AlertMessage variant="error">{deleteError}</AlertMessage>
      )}

      {deleteSuccess && (
        <AlertMessage variant="success">
          Usuario eliminado correctamente.
        </AlertMessage>
      )}

      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            {[
              "ID",
              "Nombre",
              "Email",
              "Rol",
              "Fecha de registro",
              "Editar",
              "Eliminar",
            ].map(renderHeading)}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {users.map(renderUserRow)}
        </tbody>
      </table>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Página {page} de {totalPages} | usuarios registrados: {total}
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={goToPreviousPage}
            disabled={page <= 1}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            onClick={goToNextPage}
            disabled={page >= totalPages}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaginatedUsersTable;
