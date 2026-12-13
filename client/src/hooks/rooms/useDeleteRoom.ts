import { useState } from "react";
import { deleteRoom } from "../../api/room";

export function useDeleteRoom() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [deletingRoomId, setDeletingRoomId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function deleteRoomById(roomId: number) {
    setDeletingRoomId(roomId);
    setError(null);
    setSuccess(false);

    try {
      // ACCESS TOKEN
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("No hay una sesión activa");
      }

      await deleteRoom(roomId, accessToken);
      setSuccess(true);
      return true;
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudo eliminar la habitación";

      setError(errorMessage);
      return false;
    } finally {
      setDeletingRoomId(null);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    deletingRoomId,
    error,
    success,
    deleteRoomById,
  };
}
