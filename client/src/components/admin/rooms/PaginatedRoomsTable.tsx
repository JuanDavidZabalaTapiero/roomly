import { Link } from "react-router";
import { AlertMessage } from "../../ui/AlertMessage";
import { ConfirmDialog } from "../../ui/ConfirmDialog";
import { usePaginatedRooms } from "../../../hooks/rooms/usePaginatedRooms";
import { useDeleteRoom } from "../../../hooks/rooms/useDeleteRoom";
import type { Room } from "../../../types/room";

function PaginatedRoomsTable() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HOOKS Y DATOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const {
    rooms,
    total,
    page,
    totalPages,
    setPage,
    loading,
    error: loadError,
    reload,
  } = usePaginatedRooms();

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

    if (!wasDeleted) {
      return;
    }

    if (rooms.length === 1 && page > 1) {
      setPage(page - 1);
      return;
    }

    await reload();
  }

  function renderDeleteDialog(roomId: number) {
    const isDeleting = deletingRoomId === roomId;

    async function confirmDeleteRoom() {
      await handleDeleteRoom(roomId);
    }

    return (
      <ConfirmDialog
        trigger={
          <button
            type="button"
            disabled={deletingRoomId !== null}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Eliminando..." : "Eliminar"}
          </button>
        }
        title="¿Eliminar habitación?"
        description="Esta acción eliminará la habitación de Roomly y no se puede deshacer."
        confirmLabel="Sí, eliminar"
        onConfirm={confirmDeleteRoom}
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
        Cargando habitaciones...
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
        <AlertMessage variant="error">{deleteError}</AlertMessage>
      )}

      {deleteSuccess && (
        <AlertMessage variant="success">
          Habitación eliminada correctamente.
        </AlertMessage>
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
            ].map(renderHeading)}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {rooms.map(renderRoomRow)}
        </tbody>
      </table>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Página {page} de {totalPages} | habitaciones registradas: {total}
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={goToPreviousPage}
            disabled={page <= 1}
            aria-label="Página anterior"
            className="rounded-lg px-3 py-2 text-slate-700 ring-1 ring-inset ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            onClick={goToNextPage}
            disabled={page >= totalPages}
            aria-label="Página siguiente"
            className="rounded-lg px-3 py-2 text-slate-700 ring-1 ring-inset ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaginatedRoomsTable;
