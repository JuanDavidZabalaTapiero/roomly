import { useNavigate } from "react-router";
import { AlertMessage } from "../ui/AlertMessage";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { useCurrentUser } from "../../hooks/auth/useCurrentUser";
import { useDeleteUser } from "../../hooks/users/useDeleteUser";

function DangerZone() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const navigate = useNavigate();
  const { user, loading: loadingUser } = useCurrentUser();
  const {
    deletingUserId,
    error: deleteError,
    deleteUserById,
  } = useDeleteUser();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function handleDeleteAccount() {
    if (!user) return;

    const wasDeleted = await deleteUserById(user.id);

    if (wasDeleted) {
      sessionStorage.removeItem("access_token");
      navigate("/", { replace: true });
    }
  }

  function renderDeleteDialog() {
    const isDeleting = user !== null && deletingUserId === user.id;

    return (
      <ConfirmDialog
        trigger={
          <button
            type="button"
            disabled={loadingUser || !user || deletingUserId !== null}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Eliminando..." : "Eliminar mi cuenta"}
          </button>
        }
        title="¿Eliminar tu cuenta?"
        description="Esta acción eliminará tu cuenta de Roomly y no se puede deshacer."
        confirmLabel="Sí, eliminar cuenta"
        onConfirm={() => void handleDeleteAccount()}
      />
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return (
    <section className="space-y-5 rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
      {deleteError && (
        <AlertMessage variant="error">{deleteError}</AlertMessage>
      )}

      <div>
        <h1 className="text-xl font-semibold text-rose-800">Danger Zone</h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Eliminar tu cuenta borrará tus datos de Roomly. Esta acción no se
          puede deshacer.
        </p>
      </div>

      <div>{renderDeleteDialog()}</div>
    </section>
  );
}

export default DangerZone;
