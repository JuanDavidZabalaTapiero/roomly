import CreateRoomForm from "../../components/admin/rooms/CreateRoomForm";

function CreateRoomPage() {
  return (
    <>
      <title>Registrar habitación | Roomly</title>

      <section className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Registrar habitación
          </h2>
        </div>

        <CreateRoomForm />
      </section>
    </>
  );
}

export default CreateRoomPage;
