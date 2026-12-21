import { useEffect, useState } from "react";
import { getRoomsPage } from "../../api/room";
import type { RoomPage } from "../../types/room";

const PAGE_SIZE = 10;

export function usePaginatedRooms() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [data, setData] = useState<RoomPage | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function loadRoomsFromApi() {
    setLoading(true);
    setError(null);

    try {
      // ACCESS TOKEN
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("No hay una sesión activa");
      }

      const receivedPage = await getRoomsPage(accessToken, page, PAGE_SIZE);

      setData(receivedPage);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudieron cargar las habitaciones";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  function loadRoomsWhenPageChanges() {
    void loadRoomsFromApi();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  useEffect(loadRoomsWhenPageChanges, [page]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    rooms: data?.items ?? [],
    total: data?.total ?? 0,
    page,
    pageSize: data?.page_size ?? PAGE_SIZE,
    totalPages: data?.total_pages ?? 0,
    setPage,
    loading,
    error,
    reload: loadRoomsFromApi,
  };
}
