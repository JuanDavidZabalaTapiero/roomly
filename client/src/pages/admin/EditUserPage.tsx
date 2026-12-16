import { useParams } from "react-router";
import EditUserForm from "../../components/admin/users/EditUserForm";

function EditUserPage() {
  const { userId } = useParams();
  const parsedUserId = Number(userId);

  if (!userId || !Number.isInteger(parsedUserId) || parsedUserId <= 0) {
    return (
      <>
        <title>ID de usuario inválido | Roomly</title>
        <p className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          ID de usuario inválido.
        </p>
      </>
    );
  }

  return (
    <>
      <title>Editar usuario | Roomly</title>
      <section className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Editar usuario
          </h2>
        </div>

        <EditUserForm userId={parsedUserId} />
      </section>
    </>
  );
}

export default EditUserPage;
