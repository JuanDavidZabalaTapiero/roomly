import { useEffect, useState } from "react";
import { getRoom } from "../../api/room";
import type { Room } from "../../types/room";

export function useRoom(id: number) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function loadRoomFromApi() {
    setLoading(true);
    setError(null);

    try {
      const receivedRoom = await getRoom(id);
      setRoom(receivedRoom);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudo cargar la habitación";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  function loadRoomWhenIdChanges() {
    void loadRoomFromApi();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  useEffect(loadRoomWhenIdChanges, [id]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    room,
    loading,
    error,
  };
}
