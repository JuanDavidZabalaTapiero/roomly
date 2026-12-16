import { useEffect, useState } from "react";
import { getAvailableRooms } from "../../api/room";
import type { Room } from "../../types/room";

export function useAvailableRooms() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function loadAvailableRoomsFromApi() {
    setLoading(true);
    setError(null);

    try {
      const receivedRooms = await getAvailableRooms();
      setRooms(receivedRooms);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudieron cargar las habitaciones disponibles";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  function loadAvailableRoomsWhenHookStarts() {
    void loadAvailableRoomsFromApi();
  }

  useEffect(loadAvailableRoomsWhenHookStarts, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    rooms,
    loading,
    error,
    reload: loadAvailableRoomsFromApi,
  };
}
