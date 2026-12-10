import { AlertDialog } from "radix-ui";
import { useNavigate } from "react-router";
import { useCurrentUser } from "../../hooks/auth/useCurrentUser";
import { useDeleteUser } from "../../hooks/users/useDeleteUser";

function AccountSettings() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const navigate = useNavigate();
  const { user, loading: loadingUser } = useCurrentUser();
  const {
    deletingUserId,
    error: deleteError,
    deleteUserById,
  } = useDeleteUser();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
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
      <AlertDialog.Root>
        <AlertDialog.Trigger asChild>
          <button
            type="button"
            disabled={loadingUser || !user || deletingUserId !== null}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Eliminando..." : "Eliminar mi cuenta"}
          </button>
        </AlertDialog.Trigger>

        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm" />

          <AlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl outline-none">
            <AlertDialog.Title className="text-lg font-semibold text-slate-950">
              ¿Eliminar tu cuenta?
            </AlertDialog.Title>

            <AlertDialog.Description className="mt-2 text-sm leading-6 text-slate-600">
              Esta acción eliminará tu cuenta de Roomly y no se puede deshacer.
            </AlertDialog.Description>

            <div className="mt-6 flex justify-end gap-3">
              <AlertDialog.Cancel asChild>
                <button
                  type="button"
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancelar
                </button>
              </AlertDialog.Cancel>

              <AlertDialog.Action asChild>
                <button
                  type="button"
                  onClick={() => void handleDeleteAccount()}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
                >
                  Sí, eliminar cuenta
                </button>
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  return (
    <>
      <title>Configuración | Roomly</title>

      <section className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
        {deleteError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 mb-2"
          >
            {deleteError}
          </div>
        )}

        <h1 className="text-xl font-semibold text-rose-800">Danger Zone</h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Eliminar tu cuenta borrará tus datos de Roomly. Esta acción no se
          puede deshacer.
        </p>

        <div className="mt-6 pt-5">{renderDeleteDialog()}</div>
      </section>
    </>
  );
}

export default AccountSettings;
