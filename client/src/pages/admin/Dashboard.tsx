import UsersTable from "../../components/admin/UsersTable";

function Dashboard() {
  return (
    <>
      <title>Dashboard | Roomly</title>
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
          <UsersTable />
        </div>
      </section>
    </>
  );
}

export default Dashboard;
