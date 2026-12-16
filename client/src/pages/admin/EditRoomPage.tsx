import { useParams } from "react-router";
import EditRoomForm from "../../components/admin/rooms/EditRoomForm";

function EditRoomPage() {
  const { roomId } = useParams();
  const parsedRoomId = Number(roomId);

  if (!roomId || !Number.isInteger(parsedRoomId) || parsedRoomId <= 0) {
    return (
      <>
        <title>ID de habitación inválido | Roomly</title>
        <p className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          ID de habitación inválido.
        </p>
      </>
    );
  }

  return (
    <>
      <title>Editar habitación | Roomly</title>

      <section className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Editar habitación
          </h2>
        </div>

        <EditRoomForm roomId={parsedRoomId} />
      </section>
    </>
  );
}

export default EditRoomPage;
