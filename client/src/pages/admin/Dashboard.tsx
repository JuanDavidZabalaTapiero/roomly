import { Link } from "react-router";
import PaginatedUsersTable from "../../components/admin/users/PaginatedUsersTable";
import PaginatedRoomsTable from "../../components/admin/rooms/PaginatedRoomsTable";

function Dashboard() {
  return (
    <>
      <title>Dashboard | Roomly</title>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="px-5 py-5 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Usuarios registrados
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Administra las cuentas de Roomly.
            </p>
          </div>

          <div className="overflow-x-auto border-t border-slate-200 px-4 py-4 sm:px-6">
            <PaginatedUsersTable />
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Habitaciones registradas
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Consulta las habitaciones de Roomly.
              </p>
            </div>

            <Link
              to="/dashboard/rooms/new"
              className="inline-flex w-fit items-center justify-center rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Registrar habitación
            </Link>
          </div>

          <div className="overflow-x-auto border-t border-slate-200 px-4 py-4 sm:px-6">
            <PaginatedRoomsTable />
          </div>
        </section>
      </div>
    </>
  );
}

export default Dashboard;
