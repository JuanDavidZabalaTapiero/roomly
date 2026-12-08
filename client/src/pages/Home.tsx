import { Navigate } from "react-router";
import { useCurrentUser } from "../hooks/auth/useCurrentUser";

function Home() {
  const { user, loading } = useCurrentUser();

  if (loading) {
    return (
      <p className="py-16 text-center text-sm text-slate-500">Cargando...</p>
    );
  }

  // Redireccionamiento según rol
  if (user) {
    return (
      <Navigate to={user.role === "admin" ? "/dashboard" : "/app"} replace />
    );
  }

  return (
    <section className="flex min-h-[55vh] items-center justify-center">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Bienvenido a Roomly
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Inicia sesión o crea una cuenta para continuar.
        </p>
      </div>
    </section>
  );
}

export default Home;
