import { useEffect, useState } from "react";
import { getUsersPage } from "../../api/user";
import type { UserPage } from "../../types/user";

const PAGE_SIZE = 10;

export function usePaginatedUsers() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [data, setData] = useState<UserPage | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  async function loadUsersFromApi() {
    setLoading(true);
    setError(null);

    try {
      // ACCESS TOKEN
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("No hay una sesión activa");
      }

      const receivedPage = await getUsersPage(accessToken, page, PAGE_SIZE);

      setData(receivedPage);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudieron cargar los usuarios";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  function loadUsersWhenPageChanges() {
    void loadUsersFromApi();
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  useEffect(loadUsersWhenPageChanges, [page]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    users: data?.items ?? [],
    total: data?.total ?? 0,
    page,
    pageSize: data?.page_size ?? PAGE_SIZE,
    totalPages: data?.total_pages ?? 0,
    setPage,
    loading,
    error,
    reload: loadUsersFromApi,
  };
}
