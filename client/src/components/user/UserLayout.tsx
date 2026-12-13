import { useState, useEffect, useRef } from "react";
import { Link, Outlet, useNavigate } from "react-router";

function UserLayout() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS Y EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!userMenuOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [userMenuOpen]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function handleLogout() {
    sessionStorage.removeItem("access_token");
    navigate("/", { replace: true });
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDERIZADO
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Navegación de usuario"
          className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        >
          <Link
            to="/app"
            className="flex items-center gap-2 font-semibold tracking-tight text-slate-950"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-sm text-white">
              R
            </span>
            <span className="text-lg">Roomly</span>
          </Link>

          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              aria-label={
                userMenuOpen
                  ? "Cerrar menú de usuario"
                  : "Abrir menú de usuario"
              }
              aria-expanded={userMenuOpen}
              aria-controls="user-menu"
              onClick={() => setUserMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-xl border border-slate-300 text-lg text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              <i className="bi bi-person" aria-hidden="true"></i>
            </button>

            {userMenuOpen && (
              <div
                id="user-menu"
                className="absolute right-0 z-10 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
              >
                <Link
                  to="/app/config"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
                >
                  <i className="bi bi-gear" aria-hidden="true"></i>
                  Configuración
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
                >
                  <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;
