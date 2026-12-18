import { Link, Outlet } from "react-router";

function NotFoundLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            className="flex w-fit items-center gap-2 font-semibold tracking-tight text-slate-950"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-sm text-white">
              R
            </span>
            <span className="text-lg">Roomly</span>
          </Link>

          <Link
            to="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Inicio
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Outlet />
      </main>
    </div>
  );
}

export default NotFoundLayout;
