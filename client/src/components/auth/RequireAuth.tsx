import { Navigate, Outlet } from "react-router";
import { useCurrentUser } from "../../hooks/auth/useCurrentUser";
import type { User } from "../../types/user";

type RequireAuthProps = {
  role: User["role"];
};

function RequireAuth({ role }: RequireAuthProps) {
  const { user, loading } = useCurrentUser();

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
        <p
          role="status"
          className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm text-slate-600 shadow-sm"
        >
          Verificando sesión...
        </p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    const destination = user.role === "admin" ? "/dashboard" : "/app";
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}

export default RequireAuth;
