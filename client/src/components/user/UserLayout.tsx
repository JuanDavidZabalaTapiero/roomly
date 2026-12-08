import { Outlet, useNavigate } from "react-router";

function UserLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("access_token");
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Navegación de usuario"
          className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        >
          <span className="flex items-center gap-2 font-semibold tracking-tight text-slate-950">
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-sm text-white">
              R
            </span>
            <span className="text-lg">Roomly</span>
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="shrink-0 rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Cerrar sesión
          </button>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;
