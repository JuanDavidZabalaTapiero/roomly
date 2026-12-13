import { AlertDialog } from "radix-ui";
import { Link } from "react-router";
import { useDeleteRoom } from "../../hooks/rooms/useDeleteRoom";
import { useRooms } from "../../hooks/rooms/useRooms";
import type { Room } from "../../types/room";

function RoomsTable() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const { rooms, loading, error: loadError, reload } = useRooms();

  const {
    deletingRoomId,
    error: deleteError,
    success: deleteSuccess,
    deleteRoomById,
  } = useDeleteRoom();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function handleDeleteRoom(roomId: number) {
    const wasDeleted = await deleteRoomById(roomId);

    if (wasDeleted) {
      await reload();
    }
  }

  function renderDeleteDialog(roomId: number) {
    const isDeleting = deletingRoomId === roomId;

    return (
      <AlertDialog.Root>
        <AlertDialog.Trigger asChild>
          <button
            type="button"
            disabled={deletingRoomId !== null}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Eliminando..." : "Eliminar"}
          </button>
        </AlertDialog.Trigger>

        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm" />

          <AlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl outline-none">
            <AlertDialog.Title className="text-lg font-semibold text-slate-950">
              ¿Eliminar habitación?
            </AlertDialog.Title>

            <AlertDialog.Description className="mt-2 text-sm leading-6 text-slate-600">
              Esta acción eliminará la habitación de Roomly y no se puede
              deshacer.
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
                  onClick={() => void handleDeleteRoom(roomId)}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
                >
                  Sí, eliminar
                </button>
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    );
  }

  function renderRoomRow(room: Room) {
    return (
      <tr key={room.id} className="transition-colors hover:bg-slate-50">
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">
          {room.id}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
          {room.name}
        </td>
        <td className="px-4 py-3.5 text-slate-600">
          {room.description || "—"}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
          {room.capacity}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
          {room.location}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
              room.is_active
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {room.is_active ? "Activa" : "Inactiva"}
          </span>
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
          {new Date(room.created_at).toLocaleDateString("es-CO")}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <Link
            to={`/dashboard/rooms/${room.id}/edit`}
            className="font-medium text-slate-700 transition hover:text-slate-950"
          >
            Editar
          </Link>
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          {renderDeleteDialog(room.id)}
        </td>
      </tr>
    );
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
        Cargando habitaciones...
      </p>
    );
  }

  if (loadError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-sm text-rose-700">{loadError}</p>
        <button
          type="button"
          onClick={() => void reload()}
          className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
        No hay habitaciones registradas.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {deleteError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {deleteError}
        </p>
      )}

      {deleteSuccess && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Habitación eliminada correctamente.
        </p>
      )}

      <table className="w-full min-w-[1000px] text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            {[
              "ID",
              "Nombre",
              "Descripción",
              "Capacidad",
              "Ubicación",
              "Estado",
              "Fecha de creación",
              "Editar",
              "Eliminar",
            ].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {rooms.map(renderRoomRow)}
        </tbody>
      </table>
    </div>
  );
}

export default RoomsTable;
